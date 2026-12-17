/* Mode kartu Anki dengan 4 pilihan (Lagi / Sulit / Baik / Mudah),
   antrean spaced repetition, serta dukungan kartu teks dan oklusi gambar. */
(function () {
  const section = $("#struktur");
  const stage = $("#card-stage");
  const cardEl = $("#fcard");
  const actions = $("#deck-actions");
  const countEl = $("#deck-count");
  const ankiCountsEl = $("#anki-counts");
  const bar = $(".deck-bar");
  const prevBtn = $("#deck-prev");
  const nextBtn = $("#deck-next");
  const shuffleBtn = $("#deck-shuffle");
  const emptyEl = $("#deck-empty");
  const modeSwitch = $("#deck-mode");
  const studySwitch = $("#study-mode");
  const scopeBtn = $("#deck-occ-scope");
  const topicsEl = $("#deck-topics");

  const ICON_EXPAND = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
  const ICON_CLOSE = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';

  function occStageHTML(c, isRevealed) {
    const ex = c.extra || {};
    const masks = ex.masks || [];
    const targetIdx = typeof ex.target === "number" ? ex.target : 0;
    const boxes = masks.map((m, idx) => {
      const isPerm = Boolean(m.permanent) || String(m.label || "").trim().toLowerCase() === "table";
      if (isPerm) return "";
      const b = m.box || m;
      const isTarget = idx === targetIdx;
      const cls = isTarget ? ("occ-mask target" + (isRevealed ? " revealed" : "")) : "occ-mask other";
      return `<div class="${cls}" data-idx="${idx}" style="left:${b.x}%;top:${b.y}%;width:${b.w}%;height:${b.h}%"></div>`;
    }).join("");
    return `
      <div class="occ-stage">
        <img src="${esc(ex.image || "")}" alt="${esc(c.group || c.name)}" loading="eager" draggable="false">
        ${boxes}
      </div>`;
  }

  /* Fit .occ-stage to the exact rendered pixel aspect ratio of the image so % masks
     stay pixel-locked on every mobile/desktop screen and never crop horizontally. */
  const activeFitters = new Set();
  window.addEventListener("resize", () => activeFitters.forEach(fn => fn()));

  /* Pinch-to-zoom, drag-pan, wheel-zoom, and double-tap zoom isolated to the image stage
     so the card/fullscreen buttons stay fixed on screen. */
  function attachZoomPan(viewport) {
    if (!viewport) return;
    const stageEl = viewport.querySelector(".occ-stage");
    const img = stageEl && stageEl.querySelector("img");
    if (!stageEl || !img) return;
    const isLightbox = viewport.classList.contains("occ-lb-body");
    let scale = 1, tx = 0, ty = 0;
    const ptrs = new Map();
    let pinchStartDist = 0, pinchStartScale = 1;
    let panStartX = 0, panStartY = 0, panOrigX = 0, panOrigY = 0;
    let moved = false;
    let lastTap = 0;

    function fitStage() {
      if (!viewport.isConnected) { activeFitters.delete(fitStage); return; }
      if (!img.naturalWidth || !img.naturalHeight) return;
      const cs = getComputedStyle(viewport);
      const padX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
      const padY = (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0);
      const maxW = Math.max(120, viewport.clientWidth - padX);
      const maxH = isLightbox
        ? Math.max(120, viewport.clientHeight - padY)
        : Math.round(window.innerHeight * (window.innerWidth <= 600 ? 0.42 : 0.48));
      const ratio = img.naturalWidth / img.naturalHeight;
      let w = maxW;
      let h = w / ratio;
      if (h > maxH) {
        h = maxH;
        w = h * ratio;
      }
      stageEl.style.width = w + "px";
      stageEl.style.height = h + "px";
    }

    activeFitters.add(fitStage);
    if (img.complete && img.naturalWidth) fitStage();
    img.addEventListener("load", fitStage);
    requestAnimationFrame(fitStage);

    function clamp() {
      if (scale <= 1) { scale = 1; tx = 0; ty = 0; return; }
      const r = viewport.getBoundingClientRect();
      const maxX = (r.width * (scale - 1)) / 2 + 40;
      const maxY = (r.height * (scale - 1)) / 2 + 40;
      tx = Math.max(-maxX, Math.min(maxX, tx));
      ty = Math.max(-maxY, Math.min(maxY, ty));
    }

    function apply() {
      clamp();
      stageEl.style.transform = scale === 1 ? "" : `translate(${tx}px, ${ty}px) scale(${scale})`;
      viewport.classList.toggle("zoomed", scale > 1);
    }

    viewport.addEventListener("pointerdown", e => {
      if (e.target.closest("button")) return;
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      viewport.setPointerCapture(e.pointerId);
      moved = false;
      if (ptrs.size === 2) {
        const [a, b] = [...ptrs.values()];
        pinchStartDist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
        pinchStartScale = scale;
      } else if (ptrs.size === 1) {
        panStartX = e.clientX; panStartY = e.clientY;
        panOrigX = tx; panOrigY = ty;
      }
    });

    viewport.addEventListener("pointermove", e => {
      if (!ptrs.has(e.pointerId)) return;
      ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (ptrs.size === 2) {
        const [a, b] = [...ptrs.values()];
        const dist = Math.hypot(a.x - b.x, a.y - b.y);
        scale = Math.max(1, Math.min(4, pinchStartScale * (dist / pinchStartDist)));
        moved = true;
        apply();
      } else if (ptrs.size === 1 && scale > 1) {
        const dx = e.clientX - panStartX;
        const dy = e.clientY - panStartY;
        if (Math.hypot(dx, dy) > 4) moved = true;
        tx = panOrigX + dx;
        ty = panOrigY + dy;
        apply();
      }
    });

    function onPointerEnd(e) {
      if (!ptrs.has(e.pointerId)) return;
      ptrs.delete(e.pointerId);
      if (ptrs.size === 1) {
        const [rem] = [...ptrs.values()];
        panStartX = rem.x; panStartY = rem.y;
        panOrigX = tx; panOrigY = ty;
      }
      if (e.type === "pointerup" && !moved && ptrs.size === 0) {
        const now = Date.now();
        if (now - lastTap < 280) {
          e.stopPropagation();
          scale = scale > 1 ? 1 : 2.2;
          tx = 0; ty = 0;
          apply();
          viewport._justZoomed = Date.now();
          lastTap = 0;
        } else {
          lastTap = now;
        }
      } else if (moved) {
        viewport._justZoomed = Date.now();
      }
    }

    viewport.addEventListener("pointerup", onPointerEnd);
    viewport.addEventListener("pointercancel", onPointerEnd);

    viewport.addEventListener("wheel", e => {
      if (!e.ctrlKey && scale === 1) return;
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.15 : 1 / 1.15;
      scale = Math.max(1, Math.min(4, scale * factor));
      apply();
    }, { passive: false });
  }

  /* ---------- tipe kartu ---------- */
  const CARD_TYPES = {
    basic: {
      front: c => `<h3 class="fcard-q">${esc(c.name)}</h3>`,
      back: c => `<p class="fcard-text">${esc(c.text)}</p>`
    },
    occlusion: {
      front(c) {
        return `
          <div class="occ-viewer">
            ${occStageHTML(c, revealed)}
            <button type="button" class="icon-btn occ-fs-btn" data-occ-fs aria-label="Perbesar gambar">${ICON_EXPAND}</button>
          </div>`;
      },
      back(c) {
        const ex = c.extra || {};
        const masks = ex.masks || [];
        const targetIdx = typeof ex.target === "number" ? ex.target : 0;
        const hasOthers = masks.some((m, idx) => idx !== targetIdx && !m.permanent && String(m.label || "").trim().toLowerCase() !== "table");
        return `
          <div class="fcard-back-row">
            <p class="fcard-text">${esc(c.text || c.name)}</p>
            ${hasOthers ? `<button type="button" class="text-btn" data-occ-toggle aria-pressed="false">Buka penutup lain</button>` : ""}
          </div>`;
      },
      mount(root, c, isRevealed) {
        attachZoomPan(root.querySelector(".occ-viewer"));
        const fsBtn = root.querySelector("[data-occ-fs]");
        if (fsBtn) {
          fsBtn.addEventListener("click", e => {
            e.stopPropagation();
            openLightbox();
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
          if (lbOpen) {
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

  /* ---------- keadaan ---------- */
  let deckMode = "teks";      // "teks" | "gambar"
  let studyMode = "anki";     // "anki" | "cram"
  let occAll = false;         // false = hanya mentioned: true; true = semua label (kecuali table)
  let topicFilter = "semua";
  let lastSessionId = null;

  let pool = [];              // semua kartu yang cocok filter
  let deck = [];              // urutan aktif (untuk mode cram, atau antrean Anki yang sedang jatuh tempo)
  let i = 0;                  // indeks saat ini di deck
  let historyStack = [];      // kartu sebelumnya di mode Anki (agar tombol Mundur tetap berfungsi)
  let currentCard = null;
  let cardShownAt = Date.now();
  let revealed = false;
  let shuffled = false;
  let run = { total: 0, again: 0, hard: 0, good: 0, easy: 0 };

  function getCardProgress(c) {
    if (!c || !S || !window.Tracker) return window.SRS.createEmpty();
    return window.SRS.normalize(window.Tracker.getProgress(S.id, c.id));
  }

  function sessionOcclusion() {
    return (window.OCCLUSION && S && window.OCCLUSION[S.id]) || [];
  }

  function parseSlideRanges(slStr) {
    const out = [];
    const re = /(\d+)\s*[–-]\s*(\d+)|(\d+)/g;
    let m;
    while ((m = re.exec(String(slStr || "")))) {
      if (m[1]) out.push([Number(m[1]), Number(m[2])]);
      else { const v = Number(m[3]); out.push([v, v]); }
    }
    return out;
  }

  function slideTopic(sl) {
    const num = Number(sl.slide);
    if (Number.isFinite(num) && num > 0) {
      let best = null, bestDist = Infinity;
      for (const g of GROUPS) {
        for (const [a, b] of parseSlideRanges(g.sl)) {
          if (num >= a && num <= b) return { id: g.id, label: g.t };
          const d = num < a ? a - num : num - b;
          if (d < bestDist) { bestDist = d; best = g; }
        }
      }
      if (best && bestDist <= 3) return { id: best.id, label: best.t };
    }
    if (/lymph/i.test(sl.title || "")) return { id: "limfatik", label: "Limfatik" };
    return { id: "lainnya", label: "Lainnya" };
  }

  function syncSourceUI() {
    if (S && S.id !== lastSessionId) {
      lastSessionId = S.id;
      topicFilter = "semua";
    }
    const hasOcc = sessionOcclusion().length > 0;
    modeSwitch.hidden = !hasOcc;
    if (!hasOcc && deckMode === "gambar") deckMode = "teks";
    modeSwitch.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.mode === deckMode));
    studySwitch.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.study === studyMode));
    scopeBtn.hidden = !hasOcc || deckMode !== "gambar";
    scopeBtn.setAttribute("aria-pressed", occAll);
  }

  function renderTopics(allCards) {
    const counts = new Map();
    const labels = new Map();
    GROUPS.forEach(g => labels.set(g.id, g.t));
    allCards.forEach(c => {
      counts.set(c.topicId, (counts.get(c.topicId) || 0) + 1);
      if (!labels.has(c.topicId)) labels.set(c.topicId, c.topicLabel);
    });
    const order = [
      ...GROUPS.map(g => g.id).filter(id => counts.has(id)),
      ...[...counts.keys()].filter(id => !GROUPS.some(g => g.id === id))
    ];
    if (order.length <= 1) {
      topicsEl.hidden = true;
      topicFilter = "semua";
      return;
    }
    if (topicFilter !== "semua" && !counts.has(topicFilter)) topicFilter = "semua";
    topicsEl.hidden = false;
    topicsEl.innerHTML =
      `<button type="button" class="chip${topicFilter === "semua" ? " on" : ""}" data-topic="semua" aria-pressed="${topicFilter === "semua"}">Semua <span class="chip-n">${allCards.length}</span></button>` +
      order.map(id => {
        const on = topicFilter === id;
        return `<button type="button" class="chip${on ? " on" : ""}" data-topic="${esc(id)}" aria-pressed="${on}">${esc(labels.get(id))} <span class="chip-n">${counts.get(id)}</span></button>`;
      }).join("");
  }

  function buildPool() {
    syncSourceUI();
    let allCards;
    if (deckMode === "gambar") {
      const slides = sessionOcclusion();
      const q = norm(query);
      allCards = [];
      slides.forEach((sl, sIdx) => {
        const topic = slideTopic(sl);
        (sl.masks || []).forEach((m, mIdx) => {
          const isPerm = Boolean(m.permanent) || String(m.label || "").trim().toLowerCase() === "table";
          if (isPerm) return;
          if (!occAll && !m.mentioned) return;
          const id = `occ|${sIdx}|${mIdx}`;
          if (filter === "sisa" && isCardMastered(id)) return;
          if (q && !norm((m.label || "") + " " + (sl.title || "") + " " + topic.label).includes(q)) return;
          allCards.push({
            id,
            type: "occlusion",
            topicId: topic.id,
            topicLabel: topic.label,
            group: sl.title || `Slide ${sl.slide || sIdx + 1}`,
            name: m.label || "Struktur",
            status: m.mentioned ? "terlihat" : "tidak",
            text: m.label || "",
            slide: sl.slide || "",
            time: "",
            extra: { type: "occlusion", image: sl.image, masks: sl.masks, target: mIdx }
          });
        });
      });
    } else {
      allCards = [];
      GROUPS.forEach(g => g.items.forEach(item => {
        if (!matches(g, item)) return;
        const [name, status, text, slide, time, extra] = item;
        allCards.push({
          id: g.id + "|" + name,
          type: (extra && extra.type) || "basic",
          topicId: g.id,
          topicLabel: g.t,
          group: g.t,
          name,
          status,
          text,
          slide,
          time,
          extra: extra || null
        });
      }));
    }
    renderTopics(allCards);
    return topicFilter === "semua" ? allCards : allCards.filter(c => c.topicId === topicFilter);
  }

  function shuffle(list) {
    for (let k = list.length - 1; k > 0; k--) {
      const j = Math.floor(Math.random() * (k + 1));
      [list[k], list[j]] = [list[j], list[k]];
    }
    return list;
  }

  /* ---------- antrean Anki ---------- */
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

    let orderedRev = revDue.map(x => x.c);
    let orderedNew = newCards.slice();
    if (shuffled) {
      orderedRev = shuffle(orderedRev);
      orderedNew = shuffle(orderedNew);
    }

    const queue = [
      ...learnDue.map(x => x.c),
      ...orderedRev,
      ...orderedNew,
      ...learnSoon.map(x => x.c)
    ];

    return {
      queue,
      counts: {
        baru: newCards.length,
        belajar: learnDue.length + learnSoon.length,
        ulang: revDue.length
      },
      nextDueMs: Number.isFinite(nextDueMs) ? nextDueMs : null
    };
  }

  let lastAnkiMeta = { counts: { baru: 0, belajar: 0, ulang: 0 }, nextDueMs: null };

  function rebuildQueue({ resetRun = false, keepCurrent = false, dir = 0, exit = "left", enter = false } = {}) {
    if (resetRun) {
      run = { total: 0, again: 0, hard: 0, good: 0, easy: 0 };
      historyStack = [];
    }
    const prevCardId = keepCurrent && currentCard ? currentCard.id : null;

    if (studyMode === "anki") {
      const res = buildAnkiQueue(pool);
      lastAnkiMeta = res;
      deck = res.queue;
      if (prevCardId) {
        const idx = deck.findIndex(c => c.id === prevCardId);
        i = idx >= 0 ? idx : 0;
      } else {
        i = 0;
      }
      currentCard = deck[i] || null;
    } else {
      lastAnkiMeta = buildAnkiQueue(pool);
      deck = shuffled ? shuffle(pool.slice()) : pool.slice();
      if (prevCardId) {
        const idx = deck.findIndex(c => c.id === prevCardId);
        i = idx >= 0 ? idx : 0;
      } else {
        i = 0;
      }
      currentCard = deck[i] || null;
    }

    revealed = false;
    cardShownAt = Date.now();
    paint({ enter, dir, exit });
  }

  function start(list) {
    pool = list;
    rebuildQueue({ resetRun: true, enter: true });
  }

  /* ---------- menggambar ---------- */
  function cardMeta(c) {
    if (!c.slide && !c.time) return "";
    if (!c.time) return `<div class="meta"><span>${slideTxt(c.slide)}</span></div>`;
    return meta(c.slide, c.time);
  }

  function srsBadgeHTML(c) {
    const p = getCardProgress(c);
    if (p.state === "new") return `<span class="srs-pill srs-new">Baru</span>`;
    if (p.state === "learning") return `<span class="srs-pill srs-learn">Belajar</span>`;
    if (p.state === "relearning") return `<span class="srs-pill srs-relearn">Ulangi</span>`;
    const ivl = window.SRS.formatDuration(Math.max(1, p.interval_days) * 24 * 60 * 60 * 1000);
    return `<span class="srs-pill srs-review">Ulang · ${esc(ivl)}</span>`;
  }

  function cardHTML(c) {
    const T = CARD_TYPES[c.type] || CARD_TYPES.basic;
    const pillLabel = c.type === "occlusion"
      ? (c.status === "terlihat" ? "Disebut" : "Tambahan")
      : STATUS[c.status];
    return `
      <div class="fcard-top">
        <span class="fcard-group">${esc(c.group)}</span>
        <span class="fcard-flags">
          ${srsBadgeHTML(c)}
          <span class="pill ${c.status}">${pillLabel}</span>
        </span>
      </div>
      <div class="fcard-front">${T.front(c)}</div>
      <div class="fcard-back"${revealed ? "" : " hidden"}>${T.back(c)}${cardMeta(c)}</div>`;
  }

  function ratingButtonsHTML(c) {
    const p = getCardProgress(c);
    const opts = window.SRS.previewRatings(p);
    return opts.map(o => `
      <button type="button" class="btn rate rate-${o.key}" data-rate="${o.value}">
        <span class="rate-top"><span class="rate-key">${o.shortcut}</span><b>${o.label}</b></span>
        <span class="rate-hint">${esc(o.hint)}</span>
      </button>`).join("");
  }

  function doneHTML() {
    const isAnkiDone = studyMode === "anki" && pool.length > 0;
    let subtitle = "Semua kartu dalam daftar ini selesai dipelajari.";
    if (isAnkiDone) {
      if (lastAnkiMeta.nextDueMs) {
        const waitMs = Math.max(0, lastAnkiMeta.nextDueMs - Date.now());
        subtitle = `Semua kartu jatuh tempo sudah selesai. Kartu berikutnya siap dalam ${window.SRS.formatDuration(waitMs)}.`;
      } else {
        subtitle = "Semua kartu jatuh tempo untuk sesi ini sudah selesai.";
      }
    }
    return `
      <div class="deck-done">
        <h3>${isAnkiDone ? "Jadwal hari ini selesai" : "Dek selesai"}</h3>
        <p>${esc(subtitle)}</p>
        <div class="figures figures-4">
          <div class="figure is-again"><b>${run.again}</b><span>Lagi</span></div>
          <div class="figure is-hard"><b>${run.hard}</b><span>Sulit</span></div>
          <div class="figure is-good"><b>${run.good}</b><span>Baik</span></div>
          <div class="figure is-easy"><b>${run.easy}</b><span>Mudah</span></div>
        </div>
      </div>`;
  }

  function actionsHTML(finished, c) {
    if (finished) {
      if (studyMode === "anki") {
        return `<button type="button" class="btn primary" data-act="cram">Latihan bebas (semua ${pool.length} kartu)</button>`;
      }
      return `<button type="button" class="btn primary" data-act="again">Ulangi dari awal</button>` +
        `<button type="button" class="btn" data-act="to-anki">Kembali ke jadwal Anki</button>`;
    }
    return revealed
      ? ratingButtonsHTML(c)
      : `<button type="button" class="btn primary" data-act="show">Tampilkan jawaban</button>`;
  }

  /* ---------- gerak antarkartu ---------- */
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const EASE = "cubic-bezier(.22, 1, .36, 1)";
  const EASE_IN_OUT = "cubic-bezier(.45, 0, .2, 1)";
  const SINK = "translateY(12px) scale(.97)";
  const SLIDE = { left: "translateX(-56px)", right: "translateX(56px)" };
  let ghost = null;

  function leave(dir, exit = "left") {
    if (ghost) { ghost.remove(); ghost = null; }
    if (reduceMotion.matches || stage.hidden || !cardEl.firstElementChild) return;
    const g = cardEl.cloneNode(true);
    g.removeAttribute("id");
    g.classList.remove("enter");
    g.classList.add("fcard-ghost");
    if (dir < 0) g.classList.add("under");
    g.setAttribute("aria-hidden", "true");
    g.inert = true;
    g.style.cssText = `top:${cardEl.offsetTop}px;left:${cardEl.offsetLeft}px;width:${cardEl.offsetWidth}px;height:${cardEl.offsetHeight}px`;
    stage.appendChild(g);
    ghost = g;
    const anim = g.animate(
      [{ transform: "none", opacity: 1 }, { transform: dir > 0 ? SLIDE[exit] : SINK, opacity: 0 }],
      { duration: dir > 0 ? 260 : 220, easing: EASE_IN_OUT, fill: "forwards" }
    );
    anim.onfinish = anim.oncancel = () => { g.remove(); if (ghost === g) ghost = null; };
  }

  function arrive(dir) {
    cardEl.getAnimations().forEach(a => a.cancel());
    if (reduceMotion.matches) return;
    cardEl.animate(
      [{ transform: dir > 0 ? SINK : SLIDE.left, opacity: 0 }, { transform: "none", opacity: 1 }],
      { duration: 320, delay: dir > 0 ? 60 : 0, easing: EASE_IN_OUT, fill: "backwards" }
    );
  }

  function fadeTargetMask(root) {
    const m = root && root.querySelector(".occ-mask.target.revealed");
    if (!m || reduceMotion.matches) return;
    m.classList.remove("revealed");
    void m.offsetWidth;
    m.classList.add("revealed");
  }

  function renderAnkiCounters() {
    const { baru, belajar, ulang } = lastAnkiMeta.counts;
    ankiCountsEl.innerHTML = `
      <span class="ac is-new" title="Kartu baru"><b>${baru}</b> baru</span>
      <span class="ac is-learn" title="Sedang dipelajari"><b>${belajar}</b> belajar</span>
      <span class="ac is-rev" title="Siap diulang"><b>${ulang}</b> ulang</span>`;
  }

  function paint({ enter = false, reveal = false, dir = 0, exit = "left" } = {}) {
    const noMatches = pool.length === 0;
    const n = deck.length;
    const finished = !noMatches && (n === 0 || i >= n);
    const c = !finished && !noMatches ? deck[i] : null;
    currentCard = c;

    emptyEl.hidden = !noMatches;
    bar.hidden = noMatches;
    stage.hidden = noMatches;
    actions.hidden = noMatches;
    if (noMatches) return;
    if (dir) leave(dir, exit);

    renderAnkiCounters();

    const hadFocus = actions.contains(document.activeElement);
    if (studyMode === "anki") {
      const rem = Math.max(0, n - i);
      countEl.textContent = finished ? "Selesai" : `${rem} tersisa`;
      prevBtn.disabled = historyStack.length === 0;
      nextBtn.disabled = finished || n <= 1;
    } else {
      countEl.textContent = `${Math.min(i + 1, n)}/${n}`;
      prevBtn.disabled = i === 0;
      nextBtn.disabled = finished;
    }

    stage.dataset.left = finished ? 0 : Math.min(2, n - i - 1);
    cardEl.dataset.state = finished ? "done" : revealed ? "back" : "front";

    if (finished) {
      cardEl.dataset.type = "done";
      cardEl.innerHTML = doneHTML();
    } else {
      cardEl.dataset.type = c.type;
      cardEl.innerHTML = cardHTML(c);
      const T = CARD_TYPES[c.type] || CARD_TYPES.basic;
      if (T.mount) T.mount(cardEl, c, revealed);
      if (reveal) {
        $(".fcard-back", cardEl).classList.add("reveal");
        fadeTargetMask(cardEl);
      }
    }

    if (dir) {
      cardEl.classList.remove("enter");
      arrive(dir);
    } else if (enter) {
      cardEl.classList.remove("enter");
      void cardEl.offsetWidth;
      cardEl.classList.add("enter");
    }

    const html = actionsHTML(finished, c);
    if (html !== actions._html) {
      actions._html = html;
      actions.innerHTML = html;
      actions.dataset.n = actions.children.length;
      if (!reduceMotion.matches) {
        [...actions.children].forEach(b => b.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, easing: EASE }));
      }
      if (hadFocus) actions.querySelector("button")?.focus();
    }
    if (lbOpen) {
      renderLightbox();
      if (reveal) fadeTargetMask(lb);
    }
  }

  /* ---------- layar penuh gambar oklusi ---------- */
  const lb = document.createElement("div");
  lb.className = "occ-lightbox";
  lb.hidden = true;
  lb.setAttribute("role", "dialog");
  lb.setAttribute("aria-modal", "true");
  lb.setAttribute("aria-label", "Gambar layar penuh");
  document.body.appendChild(lb);
  let lbOpen = false;

  function openLightbox() {
    const c = currentCard;
    if (!c || c.type !== "occlusion") return;
    lbOpen = true;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    renderLightbox();
    lb.querySelector("[data-lb-close]")?.focus();
  }

  function closeLightbox() {
    if (!lbOpen) return;
    lbOpen = false;
    lb.hidden = true;
    document.body.style.overflow = "";
    cardEl.querySelector("[data-occ-fs]")?.focus();
  }

  function renderLightbox() {
    const c = currentCard;
    if (!c || c.type !== "occlusion" || section.hidden) {
      closeLightbox();
      return;
    }
    const ex = c.extra || {};
    const masks = ex.masks || [];
    const targetIdx = typeof ex.target === "number" ? ex.target : 0;
    const hasOthers = masks.some((m, idx) => idx !== targetIdx && !m.permanent && String(m.label || "").trim().toLowerCase() !== "table");
    lb.dataset.state = revealed ? "back" : "front";
    lb.innerHTML = `
      <div class="occ-lb-bar">
        <span class="fcard-group">${esc(c.group)}${c.slide && c.slide !== "—" ? ` · Slide ${esc(c.slide)}` : ""}</span>
        <span class="occ-lb-meta">
          <span class="deck-count">${studyMode === "anki" ? `${Math.max(0, deck.length - i)} tersisa` : `${i + 1}/${deck.length}`}</span>
          <button type="button" class="icon-btn" data-lb-close aria-label="Tutup layar penuh">${ICON_CLOSE}</button>
        </span>
      </div>
      <div class="occ-lb-body">${occStageHTML(c, revealed)}</div>
      <div class="occ-lb-foot">
        ${revealed ? `
          <div class="fcard-back-row">
            <p class="fcard-text">${esc(c.text || c.name)}</p>
            ${hasOthers ? `<button type="button" class="text-btn" data-occ-toggle aria-pressed="false">Buka penutup lain</button>` : ""}
          </div>
          <div class="deck-actions" data-n="4">${ratingButtonsHTML(c)}</div>`
          : `<div class="deck-actions" data-n="1"><button type="button" class="btn primary" data-act="show">Tampilkan jawaban</button></div>`}
      </div>`;
    attachZoomPan(lb.querySelector(".occ-lb-body"));
    lb.querySelector("[data-lb-close]")?.addEventListener("click", closeLightbox);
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
  }

  lb.addEventListener("click", e => {
    const body = lb.querySelector(".occ-lb-body");
    if (body && body._justZoomed && Date.now() - body._justZoomed < 320) return;
    const rateBtn = e.target.closest("[data-rate]");
    if (rateBtn) { rate(Number(rateBtn.dataset.rate)); return; }
    const act = e.target.closest("[data-act]")?.dataset.act;
    if (act === "show") { reveal(); return; }
    if (e.target === lb || e.target.classList.contains("occ-lb-body")) { closeLightbox(); return; }
    if (!revealed && e.target.closest(".occ-stage")) reveal();
  });

  /* ---------- aksi ---------- */
  function reveal() {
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
      sessionId: S.id,
      cardId: c.id,
      cardType: c.type,
      rating: ratingVal,
      prev,
      next,
      durationMs
    });

    const exitDir = ratingVal >= 3 ? "right" : "left";

    if (studyMode === "anki") {
      historyStack.push(c);
      if (historyStack.length > 30) historyStack.shift();
      // Bangun ulang antrean Anki; hindari menampilkan kartu yang baru saja dijawab langsung berturut-turut jika ada kartu lain.
      const res = buildAnkiQueue(pool, nowMs);
      lastAnkiMeta = res;
      let nextQueue = res.queue;
      if (nextQueue.length > 1 && nextQueue[0].id === c.id) {
        nextQueue = [...nextQueue.slice(1), nextQueue[0]];
      }
      deck = nextQueue;
      i = 0;
      revealed = false;
      cardShownAt = Date.now();
      paint({ dir: 1, exit: exitDir });
    } else {
      lastAnkiMeta = buildAnkiQueue(pool, nowMs);
      i++;
      revealed = false;
      cardShownAt = Date.now();
      paint({ dir: 1, exit: exitDir });
    }
  }

  function go(step) {
    if (studyMode === "anki") {
      if (step < 0) {
        if (!historyStack.length) return;
        const prevCard = historyStack.pop();
        deck = [prevCard, ...deck.filter(c => c.id !== prevCard.id)];
        i = 0;
        revealed = false;
        cardShownAt = Date.now();
        paint({ dir: -1 });
      } else if (step > 0 && deck.length > 1) {
        const skipped = deck.shift();
        deck.push(skipped);
        i = 0;
        revealed = false;
        cardShownAt = Date.now();
        paint({ dir: 1, exit: "left" });
      }
      return;
    }
    const next = i + step;
    if (next < 0 || next > deck.length) return;
    i = next;
    revealed = false;
    cardShownAt = Date.now();
    paint({ dir: step });
  }

  actions.addEventListener("click", e => {
    const rateBtn = e.target.closest("[data-rate]");
    if (rateBtn) { rate(Number(rateBtn.dataset.rate)); return; }
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const a = b.dataset.act;
    if (a === "show") reveal();
    else if (a === "again") rebuildQueue({ resetRun: true, enter: true });
    else if (a === "cram") {
      studyMode = "cram";
      syncSourceUI();
      rebuildQueue({ resetRun: true, enter: true });
    } else if (a === "to-anki") {
      studyMode = "anki";
      syncSourceUI();
      rebuildQueue({ resetRun: true, enter: true });
    }
  });

  // Tap the card itself to reveal the answer.
  cardEl.addEventListener("click", e => {
    if (e.target.closest("button")) return;
    const viewer = cardEl.querySelector(".occ-viewer");
    if (viewer && viewer._justZoomed && Date.now() - viewer._justZoomed < 320) return;
    if (window.getSelection && String(window.getSelection())) return;
    reveal();
  });

  modeSwitch.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b || b.dataset.mode === deckMode) return;
    deckMode = b.dataset.mode;
    start(buildPool());
  });

  studySwitch.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b || b.dataset.study === studyMode) return;
    studyMode = b.dataset.study;
    syncSourceUI();
    rebuildQueue({ resetRun: true, enter: true });
  });

  scopeBtn.addEventListener("click", () => {
    occAll = !occAll;
    start(buildPool());
  });

  topicsEl.addEventListener("click", e => {
    const b = e.target.closest("[data-topic]");
    if (!b || b.dataset.topic === topicFilter) return;
    topicFilter = b.dataset.topic;
    start(buildPool());
    const active = topicsEl.querySelector(`[data-topic="${CSS.escape(topicFilter)}"]`);
    if (active) active.scrollIntoView({ block: "nearest", inline: "center" });
  });

  prevBtn.addEventListener("click", () => go(-1));
  nextBtn.addEventListener("click", () => go(1));
  shuffleBtn.addEventListener("click", () => {
    shuffled = !shuffled;
    shuffleBtn.setAttribute("aria-pressed", shuffled);
    rebuildQueue({ resetRun: false, enter: true });
  });

  document.addEventListener("keydown", e => {
    if (lbOpen && e.key === "Escape") { e.preventDefault(); closeLightbox(); return; }
    if (section.hidden || pool.length === 0) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest?.("input, textarea, select, button, a, summary, [contenteditable]")) return;
    const finished = !currentCard;
    if ((e.key === " " || e.key === "Enter") && !revealed && !finished) { e.preventDefault(); reveal(); }
    else if (e.key === "ArrowRight") go(1);
    else if (e.key === "ArrowLeft") go(-1);
    else if (revealed && !finished && ["1", "2", "3", "4"].includes(e.key)) rate(Number(e.key));
    else if (revealed && (e.key === "g" || e.key === "G") && cardEl._toggleOthers) cardEl._toggleOthers();
    else if ((e.key === "f" || e.key === "F") && !finished) {
      if (lbOpen) closeLightbox();
      else openLightbox();
    }
  });

  window.Flash = {
    update() {
      pool = buildPool();
      rebuildQueue({ resetRun: false, keepCurrent: true });
    }
  };

  start(buildPool());
})();
