/* Mesin Spaced Repetition ala Anki (SM-2 dengan langkah learning & relearning).
   4 pilihan penilaian:
     1 = Lagi  (Again)
     2 = Sulit (Hard)
     3 = Baik  (Good)
     4 = Mudah (Easy) */
(function () {
  const MIN_MS = 60 * 1000;
  const DAY_MS = 24 * 60 * MIN_MS;

  const LEARNING_STEPS = [1, 10];   // menit
  const RELEARNING_STEPS = [10];    // menit
  const GRADUATING_DAYS = 1;
  const EASY_DAYS = 4;
  const DEFAULT_EASE = 2.5;
  const MIN_EASE = 1.3;
  const HARD_FACTOR = 1.2;
  const EASY_BONUS = 1.3;
  const LAPSE_MULT = 0.2;
  const LEARN_AHEAD_MS = 20 * MIN_MS;

  const RATINGS = [
    { value: 1, key: "again", label: "Lagi", shortcut: "1" },
    { value: 2, key: "hard",  label: "Sulit", shortcut: "2" },
    { value: 3, key: "good",  label: "Baik", shortcut: "3" },
    { value: 4, key: "easy",  label: "Mudah", shortcut: "4" }
  ];

  function createEmpty() {
    return {
      state: "new",
      step: 0,
      reps: 0,
      lapses: 0,
      interval_days: 0,
      ease_factor: DEFAULT_EASE,
      due_at: null,
      last_reviewed_at: null
    };
  }

  function normalize(raw) {
    if (!raw || typeof raw !== "object") return createEmpty();
    return {
      state: ["new", "learning", "review", "relearning"].includes(raw.state) ? raw.state : "new",
      step: Number.isFinite(Number(raw.step)) ? Number(raw.step) : 0,
      reps: Number.isFinite(Number(raw.reps)) ? Number(raw.reps) : 0,
      lapses: Number.isFinite(Number(raw.lapses)) ? Number(raw.lapses) : 0,
      interval_days: Number.isFinite(Number(raw.interval_days)) ? Number(raw.interval_days) : 0,
      ease_factor: Number.isFinite(Number(raw.ease_factor)) ? Math.max(MIN_EASE, Number(raw.ease_factor)) : DEFAULT_EASE,
      due_at: raw.due_at || null,
      last_reviewed_at: raw.last_reviewed_at || null
    };
  }

  function review(rawCard, rating, nowMs = Date.now()) {
    const prev = normalize(rawCard);
    const next = { ...prev, last_reviewed_at: new Date(nowMs).toISOString() };
    let delayMs = 0;

    if (prev.state === "new" || prev.state === "learning") {
      if (rating === 1) {
        next.state = "learning";
        next.step = 0;
        delayMs = LEARNING_STEPS[0] * MIN_MS;
        next.interval_days = LEARNING_STEPS[0] / 1440;
      } else if (rating === 2) {
        next.state = "learning";
        const mins = prev.step === 0
          ? Math.round((LEARNING_STEPS[0] + LEARNING_STEPS[1]) / 2)
          : LEARNING_STEPS[Math.min(prev.step, LEARNING_STEPS.length - 1)];
        delayMs = mins * MIN_MS;
        next.interval_days = mins / 1440;
      } else if (rating === 3) {
        const nextStep = prev.state === "new" ? 1 : prev.step + 1;
        if (nextStep < LEARNING_STEPS.length) {
          next.state = "learning";
          next.step = nextStep;
          delayMs = LEARNING_STEPS[nextStep] * MIN_MS;
          next.interval_days = LEARNING_STEPS[nextStep] / 1440;
        } else {
          next.state = "review";
          next.step = 0;
          next.reps = prev.reps + 1;
          next.interval_days = GRADUATING_DAYS;
          delayMs = GRADUATING_DAYS * DAY_MS;
        }
      } else {
        next.state = "review";
        next.step = 0;
        next.reps = prev.reps + 1;
        next.interval_days = EASY_DAYS;
        delayMs = EASY_DAYS * DAY_MS;
      }
    } else if (prev.state === "review") {
      const ivl = Math.max(1, prev.interval_days || 1);
      const ease = prev.ease_factor || DEFAULT_EASE;
      if (rating === 1) {
        next.state = "relearning";
        next.step = 0;
        next.lapses = prev.lapses + 1;
        next.ease_factor = Math.max(MIN_EASE, Number((ease - 0.2).toFixed(2)));
        next.interval_days = Math.max(1, Math.round(ivl * LAPSE_MULT));
        delayMs = RELEARNING_STEPS[0] * MIN_MS;
      } else if (rating === 2) {
        next.state = "review";
        next.reps = prev.reps + 1;
        next.ease_factor = Math.max(MIN_EASE, Number((ease - 0.15).toFixed(2)));
        const hardDays = Math.max(1, Math.round(ivl * HARD_FACTOR));
        next.interval_days = ivl >= 2 ? Math.max(ivl + 1, hardDays) : hardDays;
        delayMs = next.interval_days * DAY_MS;
      } else if (rating === 3) {
        next.state = "review";
        next.reps = prev.reps + 1;
        next.interval_days = Math.max(ivl + 1, Math.round(ivl * ease));
        delayMs = next.interval_days * DAY_MS;
      } else {
        next.state = "review";
        next.reps = prev.reps + 1;
        next.ease_factor = Number((ease + 0.15).toFixed(2));
        const goodDays = Math.max(ivl + 1, Math.round(ivl * ease));
        next.interval_days = Math.max(goodDays + 1, Math.round(ivl * ease * EASY_BONUS));
        delayMs = next.interval_days * DAY_MS;
      }
    } else {
      // relearning
      const baseDays = Math.max(1, Math.round(prev.interval_days || 1));
      if (rating === 1) {
        next.state = "relearning";
        next.step = 0;
        delayMs = RELEARNING_STEPS[0] * MIN_MS;
      } else if (rating === 2) {
        next.state = "relearning";
        delayMs = Math.round(RELEARNING_STEPS[0] * 1.5) * MIN_MS;
      } else if (rating === 3) {
        const nextStep = prev.step + 1;
        if (nextStep < RELEARNING_STEPS.length) {
          next.state = "relearning";
          next.step = nextStep;
          delayMs = RELEARNING_STEPS[nextStep] * MIN_MS;
        } else {
          next.state = "review";
          next.step = 0;
          next.reps = prev.reps + 1;
          next.interval_days = baseDays;
          delayMs = baseDays * DAY_MS;
        }
      } else {
        next.state = "review";
        next.step = 0;
        next.reps = prev.reps + 1;
        next.interval_days = baseDays + 1;
        delayMs = next.interval_days * DAY_MS;
      }
    }

    next.due_at = new Date(nowMs + delayMs).toISOString();
    return { prev, next, delayMs };
  }

  function formatDuration(ms) {
    if (ms < MIN_MS) return "<1 mnt";
    const mins = ms / MIN_MS;
    if (mins < 60) return `${Math.round(mins)} mnt`;
    const hours = mins / 60;
    if (hours < 24) return `${Math.round(hours)} jam`;
    const days = hours / 24;
    if (days < 30) return `${Math.round(days)} hr`;
    if (days < 365) {
      const months = (days / 30).toFixed(1).replace(/\.0$/, "");
      return `${months} bln`;
    }
    const years = (days / 365).toFixed(1).replace(/\.0$/, "");
    return `${years} thn`;
  }

  function previewRatings(rawCard, nowMs = Date.now()) {
    return RATINGS.map(r => {
      const res = review(rawCard, r.value, nowMs);
      return { ...r, delayMs: res.delayMs, hint: formatDuration(res.delayMs) };
    });
  }

  function dueTimeMs(rawCard) {
    if (!rawCard || !rawCard.due_at) return 0;
    const ms = Date.parse(rawCard.due_at);
    return Number.isFinite(ms) ? ms : 0;
  }

  function isMastered(rawCard) {
    if (!rawCard) return false;
    return rawCard.state === "review" && Number(rawCard.interval_days || 0) >= 1;
  }

  function isLearning(rawCard) {
    return Boolean(rawCard && (rawCard.state === "learning" || rawCard.state === "relearning"));
  }

  function isDueNow(rawCard, nowMs = Date.now(), learnAheadMs = 0) {
    if (!rawCard || rawCard.state === "new") return true;
    const due = dueTimeMs(rawCard);
    if (!due) return true;
    const cutoff = isLearning(rawCard) ? nowMs + learnAheadMs : nowMs;
    return due <= cutoff;
  }

  function localDayKey(dateInput) {
    const d = new Date(dateInput);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function computeStats(logs, nowMs = Date.now()) {
    const todayKey = localDayKey(nowMs);
    const daysSet = new Set();
    let todayCount = 0;
    let passed = 0;
    let total = 0;

    for (const log of logs || []) {
      const ts = log.reviewed_at ? Date.parse(log.reviewed_at) : 0;
      if (!Number.isFinite(ts) || !ts) continue;
      const key = localDayKey(ts);
      daysSet.add(key);
      if (key === todayKey) todayCount++;
      total++;
      if (Number(log.rating) >= 2) passed++;
    }

    // Hitung streak hari beruntun (mulai hari ini, atau kemarin jika hari ini belum review)
    let streak = 0;
    const cursor = new Date(nowMs);
    cursor.setHours(12, 0, 0, 0);
    if (!daysSet.has(todayKey)) {
      cursor.setDate(cursor.getDate() - 1);
    }
    while (daysSet.has(localDayKey(cursor))) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    }

    const retention = total > 0 ? Math.round((passed / total) * 100) : null;
    return { todayCount, streak, retention, totalReviews: total };
  }

  window.SRS = {
    RATINGS,
    LEARN_AHEAD_MS,
    createEmpty,
    normalize,
    review,
    previewRatings,
    formatDuration,
    dueTimeMs,
    isMastered,
    isLearning,
    isDueNow,
    computeStats
  };
})();
