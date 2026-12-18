/* Simulasi tentamen (Img C, D, E):
   - Img C: Peramban set per blok (Blok I.3 berisi Set 1–4 dari data oklusi nyata; blok lain kosong untuk nanti)
   - Img D: Soal isian singkat dengan pengecekan tidak peka huruf kapital (case-insensitive)
   - Img E: Soal pilihan ganda (4 opsi dari sesi yang sama)
   - Timer 60 detik per soal, penghitung progres 1/N, dan ringkasan hasil akhir. */
(function () {
  const {
    $, esc, norm, ICON_CHEVRON, ICON_ARROW, ICON_EXPAND,
    getSession, getSessionOcclusion, isPermMask,
    occStageHTML, attachZoomPan, openLightbox, navigate, getRoute
  } = window.App;

  const SECONDS_PER_Q = 60;

  const SIM_BLOCKS = [
    {
      id: "1.3",
      title: "Blok I.3",
      subtitle: "Sistem pencernaan",
      sets: [
        { id: "s1", label: "Set 1", sub: "Sesi 1 · Saluran cerna atas", sessions: ["1"], limit: 30 },
        { id: "s2", label: "Set 2", sub: "Sesi 2 · Abdomen & GIT bawah", sessions: ["2"], limit: 30 },
        { id: "s3", label: "Set 3", sub: "Sesi 3 · Organ aksesori", sessions: ["3"], limit: 30 },
        { id: "mix", label: "Set 4", sub: "Campuran seluruh Blok I.3", sessions: ["1", "2", "3"], limit: 60 }
      ]
    },
    { id: "1.4", title: "Blok I.4", subtitle: "Belum diisi", sets: [] },
    { id: "1.5", title: "Blok I.5", subtitle: "Belum diisi", sets: [] },
    { id: "1.6", title: "Blok I.6", subtitle: "Belum diisi", sets: [] }
  ];

  const openSimBlocks = new Set(["1.3"]);
  let simFormat = "mixed"; // "mixed" (D -> E bergantian) | "type" (Img D) | "mcq" (Img E)

  let questions = [];
  let qIndex = 0;
  let answered = false;
  let timeLeft = SECONDS_PER_Q;
  let timerId = 0;
  let startedAt = 0;
  let activeSet = null;
  let results = []; // { q, userAnswer, correct, timedOut }

  const treeEl = $("#sim-tree");
  const counterEl = $("#sim-counter");
  const kindLabelEl = $("#sim-kind-label");
  const timerEl = $("#sim-timer");
  const activeEl = $("#sim-active");
  const resultEl = $("#sim-result");
  const plateEl = $("#sim-plate");
  const promptEl = $("#sim-prompt");
  const typeForm = $("#sim-type-form");
  const inputEl = $("#sim-input");
  const submitBtn = $("#sim-submit");
  const mcqList = $("#sim-mcq-list");
  const feedbackEl = $("#sim-feedback");
  const feedbackText = $("#sim-feedback-text");
  const nextBtn = $("#sim-next");

  function shuffle(list) {
    const arr = list.slice();
    for (let k = arr.length - 1; k > 0; k--) {
      const j = Math.floor(Math.random() * (k + 1));
      [arr[k], arr[j]] = [arr[j], arr[k]];
    }
    return arr;
  }

  /* Normalisasi jawaban agar perbedaan huruf kapital, aksen, spasi ganda,
     atau tanda baca ringan tidak membuat jawaban dianggap salah. */
  function normAnswer(str) {
    return norm(str)
      .replace(/[.,;:!?/\\'"`’“”()[\]]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function acceptedAnswers(label) {
    const set = new Set();
    const full = normAnswer(label);
    if (full) set.add(full);
    // Terima juga bagian utama sebelum tanda kurung () atau []
    const stripped = String(label || "").replace(/\s*[\(\[][^\)\]]*[\)\]]\s*/g, " ").trim();
    const nStripped = normAnswer(stripped);
    if (nStripped) set.add(nStripped);
    // Jika dipisah titik koma (mis. "A; B"), terima salah satunya
    String(label || "").split(";").forEach(part => {
      const np = normAnswer(part);
      if (np.length >= 3) set.add(np);
    });
    return set;
  }

  function isAnswerCorrect(userText, expectedLabel) {
    const u = normAnswer(userText);
    if (!u) return false;
    return acceptedAnswers(expectedLabel).has(u);
  }

  function collectPool(sessionIds) {
    const mentioned = [];
    const extra = [];
    const allLabels = [];
    const seenLabels = new Set();

    sessionIds.forEach(sid => {
      const slides = getSessionOcclusion(sid);
      const session = getSession(sid);
      slides.forEach((sl, sIdx) => {
        (sl.masks || []).forEach((m, mIdx) => {
          if (isPermMask(m)) return;
          const label = String(m.label || "").trim();
          if (!label || label.length < 2) return;
          const key = normAnswer(label);
          if (key && !seenLabels.has(key)) {
            seenLabels.add(key);
            allLabels.push(label);
          }
          const entry = {
            sessionId: sid,
            sessionTab: session ? session.tab : `Sesi ${sid}`,
            slide: sl.slide || String(sIdx + 1),
            title: sl.title || `Slide ${sl.slide || sIdx + 1}`,
            image: sl.image,
            masks: sl.masks,
            target: mIdx,
            label
          };
          if (m.mentioned) mentioned.push(entry);
          else extra.push(entry);
        });
      });
    });

    return { mentioned, extra, allLabels };
  }

  function buildQuestions(setDef, format) {
    const { mentioned, extra, allLabels } = collectPool(setDef.sessions);
    // Prioritaskan struktur yang disebut di praktikum, hindari duplikat label beruntun
    const combined = [...shuffle(mentioned), ...shuffle(extra)];
    const picked = [];
    const usedLabels = new Set();
    for (const item of combined) {
      if (picked.length >= setDef.limit) break;
      const k = normAnswer(item.label);
      if (usedLabels.has(k)) continue;
      usedLabels.add(k);
      picked.push(item);
    }

    return picked.map((item, idx) => {
      const kind = format === "mixed" ? (idx % 2 === 0 ? "type" : "mcq") : format;
      let options = null;
      if (kind === "mcq") {
        const correctKey = normAnswer(item.label);
        const distractors = shuffle(allLabels.filter(l => normAnswer(l) !== correctKey)).slice(0, 3);
        options = shuffle([item.label, ...distractors]);
      }
      return {
        ...item,
        kind,
        prompt: kind === "type" ? "Yang ditunjuk adalah?" : "Struktur yang ditunjuk adalah?",
        options
      };
    });
  }

  /* ---------- IMG C: Peramban set simulasi ---------- */
  function renderHome() {
    document.querySelectorAll("#sim-format button").forEach(b => {
      b.setAttribute("aria-pressed", b.dataset.fmt === simFormat);
    });

    treeEl.innerHTML = SIM_BLOCKS.map(blk => {
      const hasSets = blk.sets.length > 0;
      const isOpen = hasSets && openSimBlocks.has(blk.id);
      const body = hasSets ? blk.sets.map(st => {
        const { mentioned, extra } = collectPool(st.sessions);
        const avail = mentioned.length + extra.length;
        const count = Math.min(st.limit, avail);
        return `
          <button type="button" class="acc-leaf sim-set-row" data-start-set="${esc(st.id)}">
            <span class="acc-title-block">
              <span class="acc-label">${esc(st.label)}</span>
              <span class="acc-sub">${esc(st.sub)}</span>
            </span>
            <span class="acc-right">
              <span class="row-tag mono">${count} soal</span>
              ${ICON_ARROW}
            </span>
          </button>`;
      }).join("") : "";

      return `
        <div class="acc-block${isOpen ? " open" : ""}${hasSets ? "" : " is-empty"}">
          <button type="button" class="acc-row level-1" data-toggle-sim-block="${esc(blk.id)}" aria-expanded="${isOpen}" ${hasSets ? "" : "disabled"}>
            <span class="acc-title-block">
              <span class="acc-label">${esc(blk.title)}</span>
              <span class="acc-sub">${esc(blk.subtitle)}</span>
            </span>
            <span class="acc-right">
              ${hasSets ? `<span class="row-tag mono">${blk.sets.length} set</span>${ICON_CHEVRON}` : `<span class="row-tag muted">Kosong</span>`}
            </span>
          </button>
          ${hasSets ? `<div class="acc-children">${body}</div>` : ""}
        </div>`;
    }).join("");
  }

  /* ---------- Timer ---------- */
  function stopTimer() {
    if (timerId) {
      clearInterval(timerId);
      timerId = 0;
    }
  }

  function updateTimerUI() {
    timerEl.textContent = `${timeLeft} s`;
    timerEl.classList.toggle("warn", timeLeft <= 15 && timeLeft > 5);
    timerEl.classList.toggle("danger", timeLeft <= 5);
  }

  function startTimer() {
    stopTimer();
    timeLeft = SECONDS_PER_Q;
    updateTimerUI();
    timerId = setInterval(() => {
      timeLeft -= 1;
      updateTimerUI();
      if (timeLeft <= 0) {
        stopTimer();
        handleTimeout();
      }
    }, 1000);
  }

  /* ---------- IMG D & E: Render soal ---------- */
  function preloadNext() {
    const nextQ = questions[qIndex + 1];
    if (nextQ && nextQ.image) {
      const pre = new Image();
      pre.src = nextQ.image;
    }
  }

  function renderPlate(q, isRevealed, onReady) {
    plateEl.innerHTML = `
      <div class="occ-viewer sim-viewer is-loading">
        <span class="plate-loading" aria-live="polite">Memuat gambar…</span>
        ${occStageHTML({ image: q.image, masks: q.masks, target: q.target, revealed: isRevealed, alt: q.title })}
        <button type="button" class="icon-btn occ-fs-btn" id="sim-fs-btn" aria-label="Perbesar gambar">${ICON_EXPAND}</button>
      </div>`;
    const viewer = plateEl.querySelector(".occ-viewer");
    const img = viewer && viewer.querySelector("img");
    attachZoomPan(viewer);

    let fired = false;
    const markReady = () => {
      if (fired) return;
      fired = true;
      viewer?.classList.remove("is-loading");
      if (onReady) onReady();
    };
    if (img && img.complete && img.naturalWidth > 0) {
      markReady();
    } else if (img) {
      img.addEventListener("load", markReady, { once: true });
      img.addEventListener("error", markReady, { once: true });
      setTimeout(markReady, 2500);
    } else {
      markReady();
    }

    plateEl.querySelector("#sim-fs-btn")?.addEventListener("click", e => {
      e.stopPropagation();
      openLightbox({
        title: `${q.sessionTab} · ${q.title} · Slide ${q.slide}`,
        meta: `${qIndex + 1}/${questions.length}`,
        image: q.image,
        masks: q.masks,
        target: q.target,
        revealed: answered
      });
    });
  }

  function renderQuestion() {
    const q = questions[qIndex];
    if (!q) { renderResult(); return; }
    answered = false;
    stopTimer();
    timeLeft = SECONDS_PER_Q;
    updateTimerUI();
    activeEl.hidden = false;
    resultEl.hidden = true;
    timerEl.hidden = false;

    counterEl.textContent = `${qIndex + 1}/${questions.length}`;
    kindLabelEl.textContent = q.kind === "type" ? "Isian" : "Pilihan ganda";
    document.title = `Simulasi ${qIndex + 1}/${questions.length} · Peranatomian`;

    const myIndex = qIndex;
    renderPlate(q, false, () => {
      if (!answered && qIndex === myIndex && getRoute() === "sim-quiz") startTimer();
    });
    preloadNext();
    promptEl.textContent = q.prompt;
    feedbackEl.hidden = true;
    feedbackEl.className = "sim-feedback";
    nextBtn.textContent = qIndex === questions.length - 1 ? "Lihat hasil" : "Lanjut";

    if (q.kind === "type") {
      typeForm.hidden = false;
      mcqList.hidden = true;
      inputEl.value = "";
      inputEl.disabled = false;
      inputEl.classList.remove("is-ok", "is-err");
      submitBtn.disabled = false;
      requestAnimationFrame(() => inputEl.focus());
    } else {
      typeForm.hidden = true;
      mcqList.hidden = false;
      mcqList.innerHTML = q.options.map((opt, idx) => `
        <button type="button" class="mcq-opt" data-mcq-idx="${idx}">
          <span class="mcq-num mono">${idx + 1}.</span>
          <span class="mcq-text">${esc(opt)}</span>
          <kbd class="keycap">${idx + 1}</kbd>
        </button>`).join("");
    }
  }

  function revealTargetMask() {
    const m = plateEl.querySelector(".occ-mask.target");
    if (m) m.classList.add("revealed");
  }

  function finishQuestion({ userAnswer, correct, timedOut = false }) {
    if (answered) return;
    answered = true;
    stopTimer();
    const q = questions[qIndex];
    results.push({ q, userAnswer, correct, timedOut });
    revealTargetMask();

    if (q.kind === "type") {
      inputEl.disabled = true;
      submitBtn.disabled = true;
      inputEl.classList.add(correct ? "is-ok" : "is-err");
    } else {
      const correctKey = normAnswer(q.label);
      const userKey = normAnswer(userAnswer);
      mcqList.querySelectorAll(".mcq-opt").forEach(btn => {
        btn.disabled = true;
        const optText = q.options[Number(btn.dataset.mcqIdx)];
        const optKey = normAnswer(optText);
        if (optKey === correctKey) btn.classList.add("is-ok");
        else if (!timedOut && optKey === userKey) btn.classList.add("is-err");
      });
    }

    feedbackEl.hidden = false;
    feedbackEl.classList.add(correct ? "is-ok" : "is-err");
    if (timedOut) {
      feedbackText.innerHTML = `<strong>Waktu habis</strong><span>Jawaban: ${esc(q.label)}</span>`;
    } else if (correct) {
      feedbackText.innerHTML = `<strong>Benar</strong><span>${esc(q.label)}</span>`;
    } else {
      feedbackText.innerHTML = `<strong>Kurang tepat</strong><span>Jawaban: ${esc(q.label)}</span>`;
    }
    requestAnimationFrame(() => nextBtn.focus());
  }

  function handleTimeout() {
    finishQuestion({ userAnswer: "", correct: false, timedOut: true });
  }

  function renderResult() {
    stopTimer();
    activeEl.hidden = true;
    resultEl.hidden = false;
    timerEl.hidden = true;
    kindLabelEl.textContent = "Selesai";

    const total = results.length;
    const ok = results.filter(r => r.correct).length;
    const pct = total ? Math.round((ok / total) * 100) : 0;
    const elapsedSec = Math.max(1, Math.round((Date.now() - startedAt) / 1000));
    const mins = Math.floor(elapsedSec / 60);
    const secs = elapsedSec % 60;
    const timeStr = mins > 0 ? `${mins} mnt ${secs} dtk` : `${secs} dtk`;
    const missed = results.filter(r => !r.correct);

    resultEl.innerHTML = `
      <div class="result-card">
        <div class="result-head">
          <h2>${esc(activeSet ? activeSet.label : "Simulasi")} selesai</h2>
          <p class="result-sub">${esc(activeSet ? activeSet.sub : "")}</p>
        </div>
        <div class="result-stats mono">
          <div><b>${ok}/${total}</b><span>Skor</span></div>
          <div><b>${pct}%</b><span>Akurasi</span></div>
          <div><b>${esc(timeStr)}</b><span>Waktu</span></div>
        </div>
        <div class="result-actions">
          <button type="button" class="btn-submit" id="sim-retry">Ulangi set</button>
          <button type="button" class="btn-sm btn-ghost" id="sim-back-list">Pilih set lain</button>
        </div>
        ${missed.length ? `
          <div class="result-missed">
            <h3>Perlu diulang (${missed.length})</h3>
            <ul class="missed-list">
              ${missed.map(m => `
                <li>
                  <span class="missed-correct">${esc(m.q.label)}</span>
                  <span class="missed-yours">${m.timedOut ? "Waktu habis" : `Jawabanmu: ${esc(m.userAnswer || "—")}`}</span>
                </li>`).join("")}
            </ul>
          </div>` : `<p class="empty-note">Semua jawaban benar</p>`}
      </div>`;

    resultEl.querySelector("#sim-retry")?.addEventListener("click", () => {
      if (activeSet) startSet(activeSet.id);
    });
    resultEl.querySelector("#sim-back-list")?.addEventListener("click", () => navigate("sim-home"));
  }

  function startSet(setId) {
    let found = null;
    for (const blk of SIM_BLOCKS) {
      const s = blk.sets.find(x => x.id === setId);
      if (s) { found = s; break; }
    }
    if (!found) return;
    activeSet = found;
    questions = buildQuestions(found, simFormat);
    qIndex = 0;
    results = [];
    startedAt = Date.now();
    navigate("sim-quiz");
    renderQuestion();
  }

  /* ---------- Event listeners ---------- */
  $("#sim-format").addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b || b.dataset.fmt === simFormat) return;
    simFormat = b.dataset.fmt;
    renderHome();
  });

  treeEl.addEventListener("click", e => {
    const setBtn = e.target.closest("[data-start-set]");
    if (setBtn) { startSet(setBtn.dataset.startSet); return; }
    const blkBtn = e.target.closest("[data-toggle-sim-block]");
    if (blkBtn && !blkBtn.disabled) {
      const id = blkBtn.dataset.toggleSimBlock;
      openSimBlocks.has(id) ? openSimBlocks.delete(id) : openSimBlocks.add(id);
      renderHome();
    }
  });

  typeForm.addEventListener("submit", e => {
    e.preventDefault();
    if (answered) return;
    const val = inputEl.value.trim();
    if (!val) { inputEl.focus(); return; }
    const q = questions[qIndex];
    finishQuestion({ userAnswer: val, correct: isAnswerCorrect(val, q.label) });
  });

  mcqList.addEventListener("click", e => {
    if (answered) return;
    const btn = e.target.closest("[data-mcq-idx]");
    if (!btn) return;
    const q = questions[qIndex];
    const picked = q.options[Number(btn.dataset.mcqIdx)];
    finishQuestion({ userAnswer: picked, correct: normAnswer(picked) === normAnswer(q.label) });
  });

  nextBtn.addEventListener("click", () => {
    qIndex += 1;
    renderQuestion();
  });

  $("#sim-exit").addEventListener("click", () => {
    stopTimer();
    navigate("sim-home");
  });

  document.addEventListener("keydown", e => {
    if (getRoute() !== "sim-quiz") return;
    if (window.App.isLightboxOpen()) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const q = questions[qIndex];
    if (!q || resultEl.hidden === false) return;

    if (!answered && q.kind === "mcq" && ["1", "2", "3", "4"].includes(e.key)) {
      const idx = Number(e.key) - 1;
      if (q.options && q.options[idx] !== undefined) {
        e.preventDefault();
        finishQuestion({ userAnswer: q.options[idx], correct: normAnswer(q.options[idx]) === normAnswer(q.label) });
      }
    } else if (answered && e.key === "Enter" && !e.target.closest("button")) {
      e.preventDefault();
      qIndex += 1;
      renderQuestion();
    }
  });

  window.Simulasi = { renderHome, startSet, stopTimer, normAnswer, isAnswerCorrect };
})();
