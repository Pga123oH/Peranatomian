/* Img B: Layar belajar flashcard dengan antrean Anki SM-2,
   4 tombol penilaian di dock bawah (Lagi / Sulit / Baik / Mudah),
   dan panggung gambar oklusi atau teks yang lega. */
(function () {
  const {
    $, esc, slideTxt, STATUS, ICON_EXPAND,
    getSession, buildCardsForScope, occStageHTML, attachZoomPan,
    openLightbox, closeLightbox, isLightboxOpen, navigate, getRoute
  } = window.App;

  const titleEl = $("#study-title");
  const subEl = $("#study-sub");
  const stage = $("#card-stage");
  const cardEl = $("#fcard");
  const actions = $("#deck-actions");
  const ankiCountsEl = $("#anki-counts");
  const prevBtn = $("#deck-prev");
  const nextBtn = $("#deck-next");
  const shuffleBtn = $("#deck-shuffle");
  const emptyEl = $("#deck-empty");
  const modeSwitch = $("#deck-mode");
  const studySwitch = $("#study-mode");
  const scopeBtn = $("#deck-occ-scope");

  let sessionId = "1";
  let topicId = "semua";
  let deckMode = "gambar";    // "gambar" | "teks"
  let studyMode = "anki";     // "anki" | "cram"
  let occAll = false;
  let hasOcc = false;

  let pool = [];
  let deck = [];
  let i = 0;
  let historyStack = [];
  let currentCard = null;
  let cardShownAt = Date.now();
  let revealed = false;
  let shuffled = false;
  let run = { total: 0, again: 0, hard: 0, good: 0, easy: 0 };
  let lastAnkiMeta = { counts: { baru: 0, belajar: 0, ulang: 0 }, nextDueMs: null };

  const CARD_TYPES = {
    basic: {
      front: c => `<div class="fcard-text-front"><h2 class="fcard-q">${esc(c.name)}</h2></div>`,
      back: c => `<p class="fcard-text">${esc(c.text)}</p>`
    },
    occlusion: {
      front(c) {
        const ex = c.extra || {};
        return `
          <div class="occ-viewer">
            ${occStageHTML({ image: ex.image, masks: ex.masks, target: ex.target, revealed, alt: c.group || c.name })}
            <button type="button" class="icon-btn occ-fs-btn" data-occ-fs aria-label="Perbesar gambar">${ICON_EXPAND}</button>
          </div>`;
      },
      back(c) {
        const ex = c.extra || {};
        const masks = ex.masks || [];
        const targetIdx = typeof ex.target === "number" ? ex.target : 0;
        const hasOthers = masks.some((m, idx) => idx !== targetIdx && !window.App.isPermMask(m));
        return `
          <div class="fcard-back-row">
            <p class="fcard-text">${esc(c.text || c.name)}</p>
            ${hasOthers ? `<button type="button" class="btn-sm btn-ghost" data-occ-toggle aria-pressed="false">Buka penutup lain</button>` : ""}
          </div>`;
      },
      mount(root, c, isRevealed) {
        attachZoomPan(root.querySelector(".occ-viewer"));
        const fsBtn = root.querySelector("[data-occ-fs]");
        if (fsBtn) {
          fsBtn.addEventListener("click", e => {
            e.stopPropagation();
            showStudyLightbox();
          });
        }
        const toggleBtn = root.querySelector("[data-occ-toggle]");
        const others = root.querySelectorAll(".occ-mask.other");
        let othersOpen = false;
        const setOthers = open => {
          othersOpen = open;
          others.forEach(el => el.classList.toggle("peek", open));
          if (toggleBtn) {
            toggleBtn.setAttribute("aria-pressed", open);
            toggleBtn.textContent = open ? "Tutup penutup lain" : "Buka penutup lain";
          }
          if (isLightboxOpen()) {
            const lb = $("#occ-lightbox");
            lb.querySelectorAll(".occ-mask.other").forEach(el => el.classList.toggle("peek", open));
            const lbToggle = lb.querySelector("[data-occ-toggle]");
            if (lbToggle) {
              lbToggle.setAttribute("aria-pressed", open);
              lbToggle.textContent = open ? "Tutup penutup lain" : "Buka penutup lain";
            }
          }
        };
        if (toggleBtn) {
          toggleBtn.addEventListener("click", e => {
            e.stopPropagation();
            setOthers(!othersOpen);
          });
        }
        if (isRevealed) {
          others.forEach(el => {
            el.addEventListener("click", e => {
              e.stopPropagation();
              el.classList.toggle("peek");
            });
          });
        }
        root._toggleOthers = () => { if (isRevealed && others.length) setOthers(!othersOpen); };
      }
    }
  };

  function getCardProgress(c) {
    if (!c || !window.Tracker || !window.SRS) return window.SRS.createEmpty();
    return window.SRS.normalize(window.Tracker.getProgress(String(sessionId), c.id));
  }

  function shuffle(list) {
    for (let k = list.length - 1; k > 0; k--) {
      const j = Math.floor(Math.random() * (k + 1));
      [list[k], list[j]] = [list[j], list[k]];
    }
    return list;
  }

  function buildAnkiQueue(list, nowMs = Date.now()) {
    const learnDue = [];
    const learnSoon = [];
    const revDue = [];
    const newCards = [];
    let nextDueMs = Infinity;

    for (const c of list) {
      const p = getCardProgress(c);
      if (p.state === "new") {
        newCards.push(c);
      } else if (window.SRS.isLearning(p)) {
        const due = window.SRS.dueTimeMs(p);
        if (due <= nowMs) learnDue.push({ c, due });
        else if (due <= nowMs + window.SRS.LEARN_AHEAD_MS) learnSoon.push({ c, due });
        if (due > nowMs && due < nextDueMs) nextDueMs = due;
      } else {
        const due = window.SRS.dueTimeMs(p);
        if (due <= nowMs) revDue.push({ c, due });
        else if (due < nextDueMs) nextDueMs = due;
      }
    }

    learnDue.sort((a, b) => a.due - b.due);
    learnSoon.sort((a, b) => a.due - b.due);
    revDue.sort((a, b) => a.due - b.due);

    const orderedRev = shuffled ? shuffle(revDue.map(x => x.c)) : revDue.map(x => x.c);
    const orderedNew = shuffled ? shuffle(newCards.slice()) : newCards.slice();

    return {
      queue: [
        ...learnDue.map(x => x.c),
        ...orderedRev,
        ...orderedNew,
        ...learnSoon.map(x => x.c)
      ],
      counts: {
        baru: newCards.length,
        belajar: learnDue.length + learnSoon.length,
        ulang: revDue.length
      },
      nextDueMs: Number.isFinite(nextDueMs) ? nextDueMs : null
    };
  }

  function syncToolbar() {
    modeSwitch.hidden = !hasOcc;
    modeSwitch.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.mode === deckMode));
    studySwitch.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.study === studyMode));
    scopeBtn.hidden = !hasOcc || deckMode !== "gambar";
    scopeBtn.setAttribute("aria-pressed", occAll);
    shuffleBtn.setAttribute("aria-pressed", shuffled);
  }

  function updateHeaderTitle() {
    const s = getSession(sessionId);
    if (!s) return;
    const g = topicId === "semua" ? null : s.GROUPS.find(x => x.id === topicId);
    titleEl.textContent = g ? g.t : `${s.tab} · ${s.tabSub}`;
    document.title = `${titleEl.textContent} · Peranatomian`;
  }

  function rebuildQueue({ resetRun = false, keepCurrent = false, focusCardId = null, enter = false } = {}) {
    if (resetRun) {
      run = { total: 0, again: 0, hard: 0, good: 0, easy: 0 };
      historyStack = [];
    }
    const targetId = focusCardId || (keepCurrent && currentCard ? currentCard.id : null);
    lastAnkiMeta = buildAnkiQueue(pool);

    if (studyMode === "anki") {
      deck = lastAnkiMeta.queue;
    } else {
      deck = shuffled ? shuffle(pool.slice()) : pool.slice();
    }

    if (targetId) {
      const idx = deck.findIndex(c => c.id === targetId);
      if (idx >= 0) {
        if (studyMode === "anki") {
          const picked = deck.splice(idx, 1)[0];
          deck.unshift(picked);
          i = 0;
        } else {
          i = idx;
        }
      } else if (focusCardId) {
        // Jika kartu dari pencarian belum jatuh tempo, tampilkan di mode Semua.
        studyMode = "cram";
        syncToolbar();
        deck = pool.slice();
        i = Math.max(0, deck.findIndex(c => c.id === focusCardId));
      } else {
        i = 0;
      }
    } else {
      i = 0;
    }

    currentCard = deck[i] || null;
    revealed = false;
    cardShownAt = Date.now();
    paint({ enter });
  }

  function srsBadgeHTML(c) {
    const p = getCardProgress(c);
    if (p.state === "new") return `<span class="srs-tag is-new">Baru</span>`;
    if (p.state === "learning") return `<span class="srs-tag is-learn">Belajar</span>`;
    if (p.state === "relearning") return `<span class="srs-tag is-learn">Ulangi</span>`;
    const ivl = window.SRS.formatDuration(Math.max(1, p.interval_days) * 24 * 60 * 60 * 1000);
    return `<span class="srs-tag is-rev">Ulang · ${esc(ivl)}</span>`;
  }

  function ratingButtonsHTML(c) {
    const p = getCardProgress(c);
    return window.SRS.previewRatings(p).map(o => `
      <button type="button" class="rate-btn rate-${o.key}" data-rate="${o.value}">
        <span class="rate-top"><kbd class="keycap">${o.shortcut}</kbd><span class="rate-label">${o.label}</span></span>
        <span class="rate-hint mono">${esc(o.hint)}</span>
      </button>`).join("");
  }

  function cardHTML(c) {
    const T = CARD_TYPES[c.type] || CARD_TYPES.basic;
    const statusTxt = c.type === "occlusion"
      ? (c.status === "terlihat" ? "Disebut" : "Tambahan")
      : STATUS[c.status];
    const sl = slideTxt(c.slide);
    return `
      <div class="fcard-head">
        <span class="fcard-group">${esc(c.group)}${sl ? ` · ${sl}` : ""}</span>
        <span class="fcard-meta">${srsBadgeHTML(c)}<span class="meta-dot">·</span><span class="muted">${esc(statusTxt)}</span></span>
      </div>
      <div class="fcard-body">${T.front(c)}</div>
      <div class="fcard-answer"${revealed ? "" : " hidden"}>
        ${T.back(c)}
        ${c.time ? `<span class="meta-caption mono">${esc(c.time)}</span>` : ""}
      </div>`;
  }

  function doneHTML() {
    const isAnkiDone = studyMode === "anki" && pool.length > 0;
    let subtitle = "Semua kartu dalam dek ini selesai dipelajari";
    if (isAnkiDone && lastAnkiMeta.nextDueMs) {
      const waitMs = Math.max(0, lastAnkiMeta.nextDueMs - Date.now());
      subtitle = `Kartu berikutnya siap dalam ${window.SRS.formatDuration(waitMs)}`;
    }
    return `
      <div class="done-panel">
        <h2>${isAnkiDone ? "Jadwal selesai" : "Dek selesai"}</h2>
        <p>${esc(subtitle)}</p>
        <div class="done-grid mono">
          <div class="done-cell is-again"><b>${run.again}</b><span>Lagi</span></div>
          <div class="done-cell is-hard"><b>${run.hard}</b><span>Sulit</span></div>
          <div class="done-cell is-good"><b>${run.good}</b><span>Baik</span></div>
          <div class="done-cell is-easy"><b>${run.easy}</b><span>Mudah</span></div>
        </div>
      </div>`;
  }

  function actionsHTML(finished, c) {
    if (pool.length === 0) return "";
    if (finished) {
      if (studyMode === "anki") {
        return `<button type="button" class="dock-primary" data-act="cram">Latihan bebas (${pool.length} kartu)</button>`;
      }
      return `<button type="button" class="dock-primary" data-act="again">Ulangi dari awal</button>` +
        `<button type="button" class="dock-secondary" data-act="to-anki">Kembali ke Anki</button>`;
    }
    if (!revealed) {
      return `<button type="button" class="dock-primary" data-act="show">Tampilkan jawaban <kbd class="keycap inv">Spasi</kbd></button>`;
    }
    return ratingButtonsHTML(c);
  }

  function fadeTargetMask(root) {
    const m = root && root.querySelector(".occ-mask.target.revealed");
    if (!m || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    m.classList.remove("revealed");
    void m.offsetWidth;
    m.classList.add("revealed");
  }

  function paint({ enter = false, reveal = false } = {}) {
    const noMatches = pool.length === 0;
    const n = deck.length;
    const finished = !noMatches && (n === 0 || i >= n);
    const c = !finished && !noMatches ? deck[i] : null;
    currentCard = c;

    emptyEl.hidden = !noMatches;
    stage.hidden = noMatches;
    $("#study-dock").hidden = getRoute() !== "study" || noMatches;

    const { baru, belajar, ulang } = lastAnkiMeta.counts;
    ankiCountsEl.innerHTML = `<span class="c-new" title="Baru">${baru}</span><span class="c-learn" title="Belajar">${belajar}</span><span class="c-rev" title="Ulang">${ulang}</span>`;

    if (noMatches) {
      subEl.textContent = "0 kartu";
      return;
    }

    if (studyMode === "anki") {
      const rem = Math.max(0, n - i);
      subEl.textContent = finished ? "Selesai" : `${rem} tersisa`;
      prevBtn.disabled = historyStack.length === 0;
      nextBtn.disabled = finished || n <= 1;
    } else {
      subEl.textContent = `${Math.min(i + 1, n)}/${n}`;
      prevBtn.disabled = i === 0;
      nextBtn.disabled = finished;
    }

    cardEl.dataset.state = finished ? "done" : revealed ? "back" : "front";
    cardEl.dataset.type = finished ? "done" : c.type;

    if (finished) {
      cardEl.innerHTML = doneHTML();
    } else {
      cardEl.innerHTML = cardHTML(c);
      const T = CARD_TYPES[c.type] || CARD_TYPES.basic;
      if (T.mount) T.mount(cardEl, c, revealed);
      if (reveal) fadeTargetMask(cardEl);
    }

    if (enter) {
      cardEl.classList.remove("enter");
      void cardEl.offsetWidth;
      cardEl.classList.add("enter");
    }

    const html = actionsHTML(finished, c);
    actions.innerHTML = html;
    actions.dataset.n = actions.children.length;

    if (isLightboxOpen()) {
      if (finished || !c || c.type !== "occlusion") closeLightbox();
      else {
        showStudyLightbox();
        if (reveal) fadeTargetMask($("#occ-lightbox"));
      }
    }
  }

  function showStudyLightbox() {
    const c = currentCard;
    if (!c || c.type !== "occlusion") return;
    const ex = c.extra || {};
    const masks = ex.masks || [];
    const targetIdx = typeof ex.target === "number" ? ex.target : 0;
    const hasOthers = masks.some((m, idx) => idx !== targetIdx && !window.App.isPermMask(m));
    const footHTML = revealed
      ? `<div class="fcard-back-row"><p class="fcard-text">${esc(c.text || c.name)}</p>${hasOthers ? `<button type="button" class="btn-sm btn-ghost" data-occ-toggle aria-pressed="false">Buka penutup lain</button>` : ""}</div><div class="deck-actions" data-n="4">${ratingButtonsHTML(c)}</div>`
      : `<div class="deck-actions" data-n="1"><button type="button" class="dock-primary" data-act="show">Tampilkan jawaban</button></div>`;
    openLightbox({
      title: c.group + (c.slide && c.slide !== "—" ? ` · Slide ${c.slide}` : ""),
      meta: subEl.textContent,
      image: ex.image,
      masks,
      target: targetIdx,
      revealed,
      footHTML,
      onMount(lb) {
        lb.querySelector("[data-occ-toggle]")?.addEventListener("click", e => {
          e.stopPropagation();
          if (cardEl._toggleOthers) cardEl._toggleOthers();
        });
        if (revealed) {
          lb.querySelectorAll(".occ-mask.other").forEach(el => {
            el.addEventListener("click", e => {
              e.stopPropagation();
              el.classList.toggle("peek");
            });
          });
        }
      },
      onClick(e) {
        const rateBtn = e.target.closest("[data-rate]");
        if (rateBtn) { rate(Number(rateBtn.dataset.rate)); return true; }
        if (e.target.closest("[data-act='show']")) { doReveal(); return true; }
        if (!revealed && e.target.closest(".occ-stage")) { doReveal(); return true; }
        return false;
      }
    });
  }

  function doReveal() {
    if (revealed || !currentCard) return;
    revealed = true;
    paint({ reveal: true });
  }

  function rate(ratingVal) {
    const c = currentCard;
    if (!c) return;
    const nowMs = Date.now();
    const durationMs = nowMs - cardShownAt;
    const rawPrev = getCardProgress(c);
    const { prev, next } = window.SRS.review(rawPrev, ratingVal, nowMs);

    run.total++;
    if (ratingVal === 1) run.again++;
    else if (ratingVal === 2) run.hard++;
    else if (ratingVal === 3) run.good++;
    else run.easy++;

    window.Tracker.recordReview({
      sessionId: String(sessionId),
      cardId: c.id,
      cardType: c.type,
      rating: ratingVal,
      prev,
      next,
      durationMs
    });

    if (studyMode === "anki") {
      historyStack.push(c);
      if (historyStack.length > 30) historyStack.shift();
      const res = buildAnkiQueue(pool, nowMs);
      lastAnkiMeta = res;
      let nextQueue = res.queue;
      if (nextQueue.length > 1 && nextQueue[0].id === c.id) {
        nextQueue = [...nextQueue.slice(1), nextQueue[0]];
      }
      deck = nextQueue;
      i = 0;
    } else {
      lastAnkiMeta = buildAnkiQueue(pool, nowMs);
      i++;
    }
    revealed = false;
    cardShownAt = Date.now();
    paint({ enter: true });
  }

  function go(step) {
    if (studyMode === "anki") {
      if (step < 0 && historyStack.length) {
        const prevCard = historyStack.pop();
        deck = [prevCard, ...deck.filter(c => c.id !== prevCard.id)];
        i = 0;
      } else if (step > 0 && deck.length > 1) {
        deck.push(deck.shift());
        i = 0;
      } else return;
    } else {
      const next = i + step;
      if (next < 0 || next > deck.length) return;
      i = next;
    }
    revealed = false;
    cardShownAt = Date.now();
    paint({ enter: true });
  }

  function loadScope({ focusCardId = null, resetRun = true, keepCurrent = false } = {}) {
    const res = buildCardsForScope(sessionId, { mode: deckMode, topicId, occAll });
    hasOcc = res.hasOcc;
    deckMode = res.mode;
    pool = res.cards;
    // Jika mode gambar pada organ ini kosong, otomatis alihkan ke teks.
    if (pool.length === 0 && deckMode === "gambar") {
      const textRes = buildCardsForScope(sessionId, { mode: "teks", topicId });
      if (textRes.cards.length > 0) {
        deckMode = "teks";
        pool = textRes.cards;
      }
    }
    syncToolbar();
    updateHeaderTitle();
    rebuildQueue({ resetRun, keepCurrent, focusCardId, enter: resetRun });
  }

  function open({ sessionId: sid, topicId: tid = "semua", mode = "auto", focusCardId = null, occAll: all = false }) {
    sessionId = String(sid);
    topicId = tid;
    deckMode = mode;
    occAll = Boolean(all);
    studyMode = "anki";
    navigate("study");
    loadScope({ focusCardId, resetRun: true });
  }

  function refresh() {
    if (getRoute() !== "study") return;
    loadScope({ resetRun: false, keepCurrent: true });
  }

  /* ---------- Event listeners ---------- */
  actions.addEventListener("click", e => {
    const rateBtn = e.target.closest("[data-rate]");
    if (rateBtn) { rate(Number(rateBtn.dataset.rate)); return; }
    const act = e.target.closest("[data-act]")?.dataset.act;
    if (act === "show") doReveal();
    else if (act === "again") rebuildQueue({ resetRun: true, enter: true });
    else if (act === "cram") { studyMode = "cram"; syncToolbar(); rebuildQueue({ resetRun: true, enter: true }); }
    else if (act === "to-anki") { studyMode = "anki"; syncToolbar(); rebuildQueue({ resetRun: true, enter: true }); }
  });

  cardEl.addEventListener("click", e => {
    if (e.target.closest("button")) return;
    const viewer = cardEl.querySelector(".occ-viewer");
    if (viewer && viewer._justZoomed && Date.now() - viewer._justZoomed < 320) return;
    if (window.getSelection && String(window.getSelection())) return;
    doReveal();
  });

  modeSwitch.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b || b.dataset.mode === deckMode) return;
    deckMode = b.dataset.mode;
    loadScope({ resetRun: true });
  });

  studySwitch.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b || b.dataset.study === studyMode) return;
    studyMode = b.dataset.study;
    syncToolbar();
    rebuildQueue({ resetRun: true, enter: true });
  });

  scopeBtn.addEventListener("click", () => {
    occAll = !occAll;
    loadScope({ resetRun: true });
  });

  prevBtn.addEventListener("click", () => go(-1));
  nextBtn.addEventListener("click", () => go(1));
  shuffleBtn.addEventListener("click", () => {
    shuffled = !shuffled;
    syncToolbar();
    rebuildQueue({ resetRun: false, enter: true });
  });

  document.addEventListener("keydown", e => {
    if (getRoute() !== "study" || pool.length === 0) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest?.("input, textarea, select, button, a, summary, [contenteditable]")) return;
    const finished = !currentCard;
    if ((e.key === " " || e.key === "Enter") && !revealed && !finished) { e.preventDefault(); doReveal(); }
    else if (e.key === "ArrowRight") go(1);
    else if (e.key === "ArrowLeft") go(-1);
    else if (revealed && !finished && ["1", "2", "3", "4"].includes(e.key)) rate(Number(e.key));
    else if (revealed && (e.key === "g" || e.key === "G") && cardEl._toggleOthers) cardEl._toggleOthers();
    else if ((e.key === "f" || e.key === "F") && !finished) {
      if (isLightboxOpen()) closeLightbox();
      else showStudyLightbox();
    }
  });

  window.Study = { open, refresh };
})();
