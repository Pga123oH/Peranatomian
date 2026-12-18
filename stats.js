/* Halaman Statistik ala AnkiDroid (zero-dependency inline SVG).
   Memakai data nyata dari window.Tracker (card_progress & review_logs Supabase + cache lokal)
   dengan palet Sanzo Wada Combination #155 (Jasper Red, Benzol Green, Deep Indigo). */
(function () {
  const { $, esc, SESSIONS, buildCardsForScope, navigate, getRoute } = window.App;

  const DAY_MS = 24 * 60 * 60 * 1000;
  const MATURE_DAYS = 21;
  const MONTHS_ID = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];
  const DAYS_ID = ["M", "S", "S", "R", "K", "J", "S"];

  const state = {
    scope: "all",          // "all" | sessionId
    history: "1y",         // "1y" | "all"
    futureBacklog: true,
    futureRange: "1m",     // "1m" | "3m" | "1y" | "all"
    calYear: new Date().getFullYear(),
    reviewsTime: false,
    reviewsRange: "1m",    // "1m" | "3m" | "1y"
    ivlRange: "95",        // "1m" | "50" | "95" | "all"
    retFilter: "all",      // "young" | "mature" | "all"
    hourlyRange: "1y",     // "1m" | "3m" | "1y"
    btnRange: "1y",        // "1m" | "3m" | "1y"
    addedRange: "1m"       // "1m" | "3m" | "1y" | "all"
  };

  const controlsEl = $("#stats-controls");
  const rootEl = $("#stats-root");
  const loadingEl = $("#stats-loading");

  /* ---------- utilitas tanggal & angka ---------- */
  function startOfLocalDay(ms) {
    const d = new Date(ms);
    d.setHours(0, 0, 0, 0);
    return d.getTime();
  }

  function dayKey(ms) {
    const d = new Date(ms);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  }

  function fmtDateShort(ms) {
    const d = new Date(ms);
    return `${d.getDate()} ${MONTHS_ID[d.getMonth()]} ${d.getFullYear()}`;
  }

  function fmtNum(n) {
    return Number(n || 0).toLocaleString("id-ID");
  }

  function fmtPct(num, den, digits = 1) {
    if (!den) return "—";
    const v = (num / den) * 100;
    return `${v % 1 === 0 ? v.toFixed(0) : v.toFixed(digits)}%`;
  }

  function fmtDurationHuman(ms) {
    const totalSec = Math.round(ms / 1000);
    if (totalSec < 60) return `${totalSec} detik`;
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    if (mins < 60) return secs ? `${mins} menit ${secs} detik` : `${mins} menit`;
    const hrs = Math.floor(mins / 60);
    const rem = mins % 60;
    return rem ? `${hrs} jam ${rem} menit` : `${hrs} jam`;
  }

  function median(arr) {
    if (!arr.length) return null;
    const s = arr.slice().sort((a, b) => a - b);
    const mid = Math.floor(s.length / 2);
    return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
  }

  function rangeToDays(r) {
    if (r === "1m") return 30;
    if (r === "3m") return 90;
    if (r === "1y") return 365;
    return Infinity;
  }

  function niceMax(v) {
    if (v <= 0) return 4;
    const mag = Math.pow(10, Math.floor(Math.log10(v)));
    const norm = v / mag;
    if (norm <= 1) return mag;
    if (norm <= 2) return 2 * mag;
    if (norm <= 5) return 5 * mag;
    return 10 * mag;
  }

  function logCategory(log) {
    const sb = log.state_before;
    const ivl = Number(log.interval_before || 0);
    if (sb === "review" && ivl >= MATURE_DAYS) return "mature";
    if (sb === "review" && ivl >= 1) return "young";
    return "learning";
  }

  /* ---------- kumpulkan data tersaring ---------- */
  function gatherData() {
    const allProg = window.Tracker ? window.Tracker.getAllProgress() : [];
    const allLogs = window.Tracker ? window.Tracker.getAllLogs() : [];
    const nowMs = Date.now();
    const historyCutoff = state.history === "1y" ? nowMs - 366 * DAY_MS : 0;

    const targetSessions = state.scope === "all" ? SESSIONS : SESSIONS.filter(s => s.id === state.scope);

    // Kumpulkan seluruh kartu unik (default mode per sesi: gambar jika ada oklusi, else teks)
    const progMap = new Map();
    allProg.forEach(p => {
      progMap.set(`${p.session_id}::${p.card_id}`, p);
    });

    const knownKeys = new Set();
    const cards = [];
    targetSessions.forEach(s => {
      const { cards: list } = buildCardsForScope(s.id, { mode: "auto", topicId: "semua", occAll: false });
      list.forEach(c => {
        const k = `${s.id}::${c.id}`;
        knownKeys.add(k);
        const p = progMap.get(k);
        cards.push(p || { session_id: s.id, card_id: c.id, state: "new", interval_days: 0, ease_factor: 2.5, due_at: null });
      });
    });
    // Sertakan juga kartu yang pernah dipelajari pada sesi ini (mis. mode teks di sesi bergambar)
    allProg.forEach(p => {
      if (state.scope !== "all" && String(p.session_id) !== state.scope) return;
      const k = `${p.session_id}::${p.card_id}`;
      if (!knownKeys.has(k) && p.last_reviewed_at) {
        cards.push(p);
      }
    });

    const logs = allLogs.filter(l => {
      if (state.scope !== "all" && String(l.session_id) !== state.scope) return false;
      const ts = l.reviewed_at ? Date.parse(l.reviewed_at) : 0;
      return Number.isFinite(ts) && ts >= historyCutoff;
    }).map(l => ({ ...l, _ts: Date.parse(l.reviewed_at) }));

    return { cards, logs, allLogsScoped: allLogs.filter(l => state.scope === "all" || String(l.session_id) === state.scope), nowMs };
  }

  /* ---------- komponen kontrol kecil ---------- */
  function radioGroupHTML(name, options, current) {
    return `<div class="st-radios" role="group">${options.map(([val, label]) => `
      <button type="button" class="st-opt" data-st-set="${name}" data-st-val="${val}" aria-pressed="${current === val}">${esc(label)}</button>`).join("")}</div>`;
  }

  function checkboxHTML(name, label, checked) {
    return `<button type="button" class="st-check" data-st-toggle="${name}" aria-pressed="${checked}">
      <span class="st-box" aria-hidden="true"></span><span>${esc(label)}</span>
    </button>`;
  }

  /* ---------- 1. Hari ini ---------- */
  function renderToday(logs, nowMs) {
    const todayStart = startOfLocalDay(nowMs);
    const today = logs.filter(l => l._ts >= todayStart);
    if (!today.length) {
      return `
        <article class="st-card">
          <div class="st-head"><h2>Hari ini</h2></div>
          <p class="st-empty">Belum ada kartu yang dipelajari hari ini</p>
        </article>`;
    }
    const totalMs = today.reduce((n, l) => n + Math.max(0, Number(l.duration_ms || 0)), 0);
    const avgSec = totalMs > 0 ? (totalMs / today.length / 1000).toFixed(1) : "—";
    const again = today.filter(l => Number(l.rating) === 1).length;
    const passed = today.length - again;
    const graduated = today.filter(l => l.state_before !== "review" && l.state_after === "review").length;
    const uniqueCards = new Set(today.map(l => `${l.session_id}::${l.card_id}`)).size;

    const summary = totalMs > 0
      ? `Kamu mempelajari ${fmtNum(uniqueCards)} kartu (${fmtNum(today.length)} review) dalam ${fmtDurationHuman(totalMs)} (${avgSec} dtk/kartu)`
      : `Kamu menyelesaikan ${fmtNum(today.length)} review dari ${fmtNum(uniqueCards)} kartu hari ini`;

    return `
      <article class="st-card">
        <div class="st-head">
          <h2>Hari ini</h2>
          <p class="st-desc">${esc(summary)}</p>
        </div>
        <div class="st-kpi-row mono">
          <div class="st-kpi"><b>${fmtNum(today.length)}</b><span>Review</span></div>
          <div class="st-kpi is-rev"><b>${fmtPct(passed, today.length)}</b><span>Berhasil</span></div>
          <div class="st-kpi is-learn"><b>${fmtNum(again)}</b><span>Lagi</span></div>
          <div class="st-kpi is-new"><b>${fmtNum(graduated)}</b><span>Lulus belajar</span></div>
        </div>
      </article>`;
  }

  /* ---------- 2. Jadwal mendatang (Future Due) ---------- */
  function renderFutureDue(cards, nowMs) {
    const todayStart = startOfLocalDay(nowMs);
    const reviewCards = cards.filter(c => c.state === "review" && c.due_at);
    const maxFuture = state.futureRange === "1m" ? 30 : state.futureRange === "3m" ? 90 : state.futureRange === "1y" ? 365 : null;

    const offsets = new Map();
    let minOff = 0;
    let maxOff = maxFuture !== null ? maxFuture : 30;
    let tomorrowCount = 0;
    let dailyLoad = 0;

    reviewCards.forEach(c => {
      const ivl = Math.max(1, Number(c.interval_days || 1));
      dailyLoad += 1 / ivl;
      const dueDay = startOfLocalDay(Date.parse(c.due_at));
      const diff = Math.round((dueDay - todayStart) / DAY_MS);
      if (diff === 1) tomorrowCount++;
      if (diff < 0 && !state.futureBacklog) return;
      if (maxFuture !== null && diff > maxFuture) return;
      offsets.set(diff, (offsets.get(diff) || 0) + 1);
      if (diff < minOff) minOff = diff;
      if (diff > maxOff) maxOff = diff;
    });

    const span = maxOff - minOff + 1;
    const totalInWindow = Array.from(offsets.values()).reduce((a, b) => a + b, 0);
    const avgPerDay = maxFuture !== null ? (totalInWindow / Math.max(1, maxFuture)).toFixed(1) : (totalInWindow / Math.max(1, span)).toFixed(1);

    // Bin jika rentang > 60 hari agar batang tetap terbaca rapi
    const binSize = span > 180 ? 7 : span > 65 ? 3 : 1;
    const bins = [];
    for (let d = minOff; d <= maxOff; d += binSize) {
      let due = 0, back = 0;
      for (let k = d; k < d + binSize && k <= maxOff; k++) {
        const v = offsets.get(k) || 0;
        if (k < 0) back += v;
        else due += v;
      }
      bins.push({ start: d, end: Math.min(maxOff, d + binSize - 1), due, back, total: due + back });
    }

    let chartHTML = `<p class="st-empty">Belum ada kartu review yang terjadwal</p>`;
    if (totalInWindow > 0) {
      const W = 680, H = 210, pl = 38, pr = 40, pt = 14, pb = 28;
      const cw = W - pl - pr, ch = H - pt - pb;
      const yMax = niceMax(Math.max(...bins.map(b => b.total)));
      const cumMax = niceMax(totalInWindow);
      const bw = cw / bins.length;

      let cum = 0;
      const pts = [];
      const bars = bins.map((b, idx) => {
        cum += b.total;
        const x = pl + idx * bw;
        const cx = x + bw / 2;
        const cy = pt + ch - (cum / cumMax) * ch;
        pts.push(`${cx.toFixed(1)},${cy.toFixed(1)}`);
        if (!b.total) return "";
        const w = Math.max(2, bw - (bw > 6 ? 2 : 0.6));
        const bx = x + (bw - w) / 2;
        const hBack = (b.back / yMax) * ch;
        const hDue = (b.due / yMax) * ch;
        const label = b.start === b.end ? (b.start === 0 ? "Hari ini" : b.start < 0 ? `${b.start} hr (terlambat)` : `+${b.start} hr`) : `${b.start}..${b.end} hr`;
        let out = "";
        if (b.back) out += `<rect x="${bx.toFixed(1)}" y="${(pt + ch - hBack).toFixed(1)}" width="${w.toFixed(1)}" height="${hBack.toFixed(1)}" rx="1" fill="var(--c-learn)"><title>${esc(label)}: ${b.back} terlambat</title></rect>`;
        if (b.due) out += `<rect x="${bx.toFixed(1)}" y="${(pt + ch - hBack - hDue).toFixed(1)}" width="${w.toFixed(1)}" height="${hDue.toFixed(1)}" rx="1" fill="var(--teal)"><title>${esc(label)}: ${b.due} jatuh tempo</title></rect>`;
        return out;
      }).join("");

      const areaD = `M ${pl},${pt + ch} L ${pts.join(" L ")} L ${(pl + cw).toFixed(1)},${pt + ch} Z`;
      const lineD = `M ${pts.join(" L ")}`;
      const yTicks = [0, 0.25, 0.5, 0.75, 1].map(f => {
        const y = pt + ch - f * ch;
        return `<line x1="${pl}" y1="${y.toFixed(1)}" x2="${W - pr}" y2="${y.toFixed(1)}" class="svg-grid"/>
                <text x="${pl - 6}" y="${(y + 3).toFixed(1)}" text-anchor="end" class="svg-axis">${Math.round(f * yMax)}</text>
                <text x="${W - pr + 6}" y="${(y + 3).toFixed(1)}" text-anchor="start" class="svg-axis">${Math.round(f * cumMax)}</text>`;
      }).join("");

      const xStep = Math.max(1, Math.ceil(bins.length / 6));
      const xTicks = bins.map((b, idx) => {
        if (idx % xStep !== 0 && idx !== bins.length - 1) return "";
        const cx = pl + idx * bw + bw / 2;
        const txt = b.start === 0 ? "0" : b.start > 0 ? `+${b.start}` : `${b.start}`;
        return `<text x="${cx.toFixed(1)}" y="${H - 8}" text-anchor="middle" class="svg-axis">${txt}</text>`;
      }).join("");

      chartHTML = `<svg viewBox="0 0 ${W} ${H}" class="st-svg" role="img" aria-label="Grafik jadwal review mendatang">
        ${yTicks}
        <path d="${areaD}" class="svg-area"/>
        <path d="${lineD}" class="svg-cum"/>
        ${bars}
        ${xTicks}
      </svg>`;
    }

    return `
      <article class="st-card">
        <div class="st-head">
          <h2>Jadwal mendatang</h2>
          <p class="st-desc">Jumlah kartu review yang jatuh tempo</p>
        </div>
        <div class="st-toolbar">
          ${checkboxHTML("futureBacklog", "Backlog", state.futureBacklog)}
          ${radioGroupHTML("futureRange", [["1m", "1 bln"], ["3m", "3 bln"], ["1y", "1 thn"], ["all", "Semua"]], state.futureRange)}
        </div>
        ${chartHTML}
        <div class="st-foot-meta mono">
          <span>Total: <b>${fmtNum(totalInWindow)}</b></span>
          <span>Rata-rata: <b>${avgPerDay}/hr</b></span>
          <span>Besok: <b>${fmtNum(tomorrowCount)}</b></span>
          <span>Beban harian: <b>${Math.round(dailyLoad)}/hr</b></span>
        </div>
      </article>`;
  }

  /* ---------- 3. Kalender Heatmap ---------- */
  function renderCalendar(allLogsScoped) {
    const year = state.calYear;
    const counts = new Map();
    let maxCount = 0;
    allLogsScoped.forEach(l => {
      const ts = l.reviewed_at ? Date.parse(l.reviewed_at) : 0;
      if (!ts) return;
      const d = new Date(ts);
      if (d.getFullYear() !== year) return;
      const k = dayKey(ts);
      const v = (counts.get(k) || 0) + 1;
      counts.set(k, v);
      if (v > maxCount) maxCount = v;
    });

    const jan1 = new Date(year, 0, 1);
    const dec31 = new Date(year, 11, 31);
    const startOffset = jan1.getDay(); // 0=Minggu
    const cell = 11, gap = 3, step = cell + gap;
    const pl = 20, pt = 18;
    const totalDays = Math.round((dec31 - jan1) / DAY_MS) + 1;
    const weeks = Math.ceil((startOffset + totalDays) / 7);
    const W = pl + weeks * step + 4;
    const H = pt + 7 * step + 4;

    const cells = [];
    const monthLabels = [];
    let lastMonth = -1;

    for (let d = 0; d < totalDays; d++) {
      const dt = new Date(year, 0, 1 + d);
      const col = Math.floor((startOffset + d) / 7);
      const row = dt.getDay();
      const x = pl + col * step;
      const y = pt + row * step;
      const k = dayKey(dt.getTime());
      const c = counts.get(k) || 0;
      let lvl = 0;
      if (c > 0) {
        const ratio = c / Math.max(4, maxCount);
        lvl = ratio <= 0.25 ? 1 : ratio <= 0.5 ? 2 : ratio <= 0.75 ? 3 : 4;
      }
      if (dt.getMonth() !== lastMonth && row <= 3) {
        lastMonth = dt.getMonth();
        monthLabels.push(`<text x="${x}" y="12" class="svg-axis">${MONTHS_ID[lastMonth]}</text>`);
      }
      cells.push(`<rect x="${x}" y="${y}" width="${cell}" height="${cell}" rx="2" class="cal-cell lv-${lvl}"><title>${fmtDateShort(dt.getTime())}: ${c} review</title></rect>`);
    }

    const dayLabels = DAYS_ID.map((ch, idx) =>
      `<text x="12" y="${pt + idx * step + 9}" text-anchor="end" class="svg-axis">${ch}</text>`
    ).join("");

    const activeDays = counts.size;
    const yearTotal = Array.from(counts.values()).reduce((a, b) => a + b, 0);

    return `
      <article class="st-card">
        <div class="st-head-row">
          <div>
            <h2>Kalender</h2>
            <p class="st-desc">${fmtNum(yearTotal)} review pada ${fmtNum(activeDays)} hari aktif</p>
          </div>
          <div class="cal-pager">
            <button type="button" class="icon-btn sm" data-cal-dir="-1" aria-label="Tahun sebelumnya">
              <svg class="icon" viewBox="0 0 24 24"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <span class="cal-year mono">${year}</span>
            <button type="button" class="icon-btn sm" data-cal-dir="1" aria-label="Tahun berikutnya">
              <svg class="icon" viewBox="0 0 24 24"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          </div>
        </div>
        <div class="cal-scroll">
          <svg viewBox="0 0 ${W} ${H}" class="cal-svg" role="img" aria-label="Kalender aktivitas ${year}">
            ${monthLabels.join("")}
            ${dayLabels}
            ${cells.join("")}
          </svg>
        </div>
      </article>`;
  }

  /* ---------- 4. Review (Stacked Bar) ---------- */
  function renderReviews(logs, nowMs) {
    const days = rangeToDays(state.reviewsRange);
    const todayStart = startOfLocalDay(nowMs);
    const cutoff = todayStart - (days - 1) * DAY_MS;
    const scoped = logs.filter(l => l._ts >= cutoff);

    let chartHTML = `<p class="st-empty">Belum ada data review pada rentang ini</p>`;
    if (scoped.length > 0) {
      const binSize = days > 180 ? 7 : days > 45 ? 3 : 1;
      const numBins = Math.ceil(days / binSize);
      const bins = Array.from({ length: numBins }, (_, idx) => ({
        start: cutoff + idx * binSize * DAY_MS,
        learning: 0, young: 0, mature: 0
      }));
      scoped.forEach(l => {
        const idx = Math.min(numBins - 1, Math.max(0, Math.floor((startOfLocalDay(l._ts) - cutoff) / (binSize * DAY_MS))));
        const cat = logCategory(l);
        const val = state.reviewsTime ? Math.max(0, Number(l.duration_ms || 0)) / 60000 : 1;
        bins[idx][cat] += val;
      });

      const W = 680, H = 200, pl = 38, pr = 16, pt = 14, pb = 28;
      const cw = W - pl - pr, ch = H - pt - pb;
      const yMax = niceMax(Math.max(...bins.map(b => b.learning + b.young + b.mature)));
      const bw = cw / numBins;
      const unit = state.reviewsTime ? "mnt" : "review";

      const bars = bins.map((b, idx) => {
        const tot = b.learning + b.young + b.mature;
        if (tot <= 0) return "";
        const w = Math.max(2, bw - (bw > 6 ? 2 : 0.6));
        const x = pl + idx * bw + (bw - w) / 2;
        const hL = (b.learning / yMax) * ch;
        const hY = (b.young / yMax) * ch;
        const hM = (b.mature / yMax) * ch;
        const lbl = fmtDateShort(b.start);
        const fmtV = v => state.reviewsTime ? v.toFixed(1) : Math.round(v);
        let out = "";
        if (b.learning) out += `<rect x="${x.toFixed(1)}" y="${(pt + ch - hL).toFixed(1)}" width="${w.toFixed(1)}" height="${hL.toFixed(1)}" fill="var(--c-learn)"><title>${lbl} · Belajar: ${fmtV(b.learning)} ${unit}</title></rect>`;
        if (b.young) out += `<rect x="${x.toFixed(1)}" y="${(pt + ch - hL - hY).toFixed(1)}" width="${w.toFixed(1)}" height="${hY.toFixed(1)}" fill="var(--teal)"><title>${lbl} · Muda: ${fmtV(b.young)} ${unit}</title></rect>`;
        if (b.mature) out += `<rect x="${x.toFixed(1)}" y="${(pt + ch - hL - hY - hM).toFixed(1)}" width="${w.toFixed(1)}" height="${hM.toFixed(1)}" fill="var(--c-new)"><title>${lbl} · Matang: ${fmtV(b.mature)} ${unit}</title></rect>`;
        return out;
      }).join("");

      const yTicks = [0, 0.25, 0.5, 0.75, 1].map(f => {
        const y = pt + ch - f * ch;
        const v = f * yMax;
        return `<line x1="${pl}" y1="${y.toFixed(1)}" x2="${W - pr}" y2="${y.toFixed(1)}" class="svg-grid"/>
                <text x="${pl - 6}" y="${(y + 3).toFixed(1)}" text-anchor="end" class="svg-axis">${state.reviewsTime && yMax < 10 ? v.toFixed(1) : Math.round(v)}</text>`;
      }).join("");

      const xStep = Math.max(1, Math.ceil(numBins / 5));
      const xTicks = bins.map((b, idx) => {
        if (idx % xStep !== 0 && idx !== numBins - 1) return "";
        const d = new Date(b.start);
        return `<text x="${(pl + idx * bw + bw / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle" class="svg-axis">${d.getDate()} ${MONTHS_ID[d.getMonth()]}</text>`;
      }).join("");

      chartHTML = `<svg viewBox="0 0 ${W} ${H}" class="st-svg" role="img" aria-label="Grafik jumlah review">${yTicks}${bars}${xTicks}</svg>`;
    }

    const totalVal = state.reviewsTime
      ? `${(scoped.reduce((n, l) => n + Number(l.duration_ms || 0), 0) / 60000).toFixed(1)} menit`
      : `${fmtNum(scoped.length)} review`;

    return `
      <article class="st-card">
        <div class="st-head">
          <h2>Review</h2>
          <p class="st-desc">Total: ${esc(totalVal)} dalam ${days} hari terakhir</p>
        </div>
        <div class="st-toolbar">
          ${checkboxHTML("reviewsTime", "Waktu (menit)", state.reviewsTime)}
          ${radioGroupHTML("reviewsRange", [["1m", "1 bln"], ["3m", "3 bln"], ["1y", "1 thn"]], state.reviewsRange)}
        </div>
        ${chartHTML}
        <div class="st-legend">
          <span><i class="sw" style="background:var(--c-learn)"></i>Belajar</span>
          <span><i class="sw" style="background:var(--teal)"></i>Muda</span>
          <span><i class="sw" style="background:var(--c-new)"></i>Matang</span>
        </div>
      </article>`;
  }

  /* ---------- 5. Jumlah kartu (Card Counts Donut) ---------- */
  function renderCardCounts(cards) {
    const counts = { new: 0, learning: 0, relearning: 0, young: 0, mature: 0 };
    cards.forEach(c => {
      if (c.state === "learning") counts.learning++;
      else if (c.state === "relearning") counts.relearning++;
      else if (c.state === "review") {
        if (Number(c.interval_days || 0) >= MATURE_DAYS) counts.mature++;
        else counts.young++;
      } else counts.new++;
    });
    const total = cards.length;
    const slices = [
      { label: "Baru", count: counts.new, color: "var(--raised)", stroke: "var(--rule-strong)" },
      { label: "Belajar", count: counts.learning, color: "var(--accent)" },
      { label: "Ulangi", count: counts.relearning, color: "var(--c-hard)" },
      { label: "Muda (<21 hr)", count: counts.young, color: "var(--teal)" },
      { label: "Matang (≥21 hr)", count: counts.mature, color: "var(--c-new)" }
    ];

    const R = 70, cx = 84, cy = 84, circ = 2 * Math.PI * R;
    let offset = 0;
    const arcs = slices.map(s => {
      if (!s.count || !total) return "";
      const len = (s.count / total) * circ;
      const el = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${s.color}" stroke-width="24"
        stroke-dasharray="${len.toFixed(2)} ${(circ - len).toFixed(2)}" stroke-dashoffset="${(-offset).toFixed(2)}"
        transform="rotate(-90 ${cx} ${cy})"><title>${s.label}: ${s.count} (${fmtPct(s.count, total)})</title></circle>`;
      offset += len;
      return el;
    }).join("");

    const rows = slices.map(s => `
      <tr>
        <td><i class="sw" style="background:${s.color}${s.stroke ? `;border:1px solid ${s.stroke}` : ""}"></i>${esc(s.label)}</td>
        <td class="mono num">${fmtNum(s.count)}</td>
        <td class="mono num muted">${fmtPct(s.count, total, 2)}</td>
      </tr>`).join("");

    return `
      <article class="st-card">
        <div class="st-head">
          <h2>Jumlah kartu</h2>
          <p class="st-desc">Distribusi status seluruh kartu pada cakupan terpilih</p>
        </div>
        <div class="counts-wrap">
          <svg viewBox="0 0 168 168" class="donut-svg" role="img" aria-label="Diagram jumlah kartu">
            <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--raised)" stroke-width="24"/>
            ${arcs}
            <text x="${cx}" y="${cy - 2}" text-anchor="middle" class="donut-val mono">${fmtNum(total)}</text>
            <text x="${cx}" y="${cy + 14}" text-anchor="middle" class="donut-lbl">Total</text>
          </svg>
          <table class="st-table">
            <tbody>
              ${rows}
              <tr class="st-total-row">
                <td>Total</td>
                <td class="mono num">${fmtNum(total)}</td>
                <td class="mono num muted">100%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </article>`;
  }

  /* ---------- 6. Interval review ---------- */
  function renderIntervals(cards) {
    const ivls = cards
      .filter(c => c.state === "review" && Number(c.interval_days || 0) >= 1)
      .map(c => Math.round(Number(c.interval_days)))
      .sort((a, b) => a - b);

    let chartHTML = `<p class="st-empty">Belum ada kartu review</p>`;
    const med = median(ivls);

    if (ivls.length > 0) {
      let maxVal = ivls[ivls.length - 1];
      if (state.ivlRange === "1m") maxVal = Math.min(maxVal, 30);
      else if (state.ivlRange === "50") maxVal = ivls[Math.floor((ivls.length - 1) * 0.5)];
      else if (state.ivlRange === "95") maxVal = ivls[Math.floor((ivls.length - 1) * 0.95)];
      maxVal = Math.max(1, maxVal);

      const binSize = maxVal > 180 ? 7 : maxVal > 60 ? 3 : 1;
      const numBins = Math.ceil(maxVal / binSize);
      const bins = Array.from({ length: numBins }, (_, i) => ({ start: 1 + i * binSize, count: 0 }));
      ivls.forEach(v => {
        if (v > maxVal) return;
        const idx = Math.min(numBins - 1, Math.floor((v - 1) / binSize));
        bins[idx].count++;
      });

      const W = 680, H = 190, pl = 38, pr = 40, pt = 14, pb = 28;
      const cw = W - pl - pr, ch = H - pt - pb;
      const yMax = niceMax(Math.max(...bins.map(b => b.count)));
      const bw = cw / numBins;
      const inWindow = bins.reduce((a, b) => a + b.count, 0) || 1;
      let cum = 0;
      const pts = [];

      const bars = bins.map((b, idx) => {
        cum += b.count;
        const x = pl + idx * bw;
        pts.push(`${(x + bw / 2).toFixed(1)},${(pt + ch - (cum / inWindow) * ch).toFixed(1)}`);
        if (!b.count) return "";
        const w = Math.max(2, bw - (bw > 6 ? 2 : 0.5));
        const h = (b.count / yMax) * ch;
        const lbl = binSize === 1 ? `${b.start} hr` : `${b.start}–${b.start + binSize - 1} hr`;
        return `<rect x="${(x + (bw - w) / 2).toFixed(1)}" y="${(pt + ch - h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="1" fill="var(--c-new)"><title>${lbl}: ${b.count} kartu</title></rect>`;
      }).join("");

      const yTicks = [0, 0.5, 1].map(f => {
        const y = pt + ch - f * ch;
        return `<line x1="${pl}" y1="${y.toFixed(1)}" x2="${W - pr}" y2="${y.toFixed(1)}" class="svg-grid"/>
                <text x="${pl - 6}" y="${(y + 3).toFixed(1)}" text-anchor="end" class="svg-axis">${Math.round(f * yMax)}</text>
                <text x="${W - pr + 6}" y="${(y + 3).toFixed(1)}" text-anchor="start" class="svg-axis">${Math.round(f * 100)}%</text>`;
      }).join("");

      const xStep = Math.max(1, Math.ceil(numBins / 6));
      const xTicks = bins.map((b, idx) => {
        if (idx % xStep !== 0 && idx !== numBins - 1) return "";
        return `<text x="${(pl + idx * bw + bw / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle" class="svg-axis">${b.start}</text>`;
      }).join("");

      chartHTML = `<svg viewBox="0 0 ${W} ${H}" class="st-svg" role="img" aria-label="Histogram interval review">
        ${yTicks}
        <path d="M ${pl},${pt + ch} L ${pts.join(" L ")} L ${(pl + cw).toFixed(1)},${pt + ch} Z" class="svg-area"/>
        <path d="M ${pts.join(" L ")}" class="svg-cum"/>
        ${bars}
        ${xTicks}
      </svg>`;
    }

    return `
      <article class="st-card">
        <div class="st-head">
          <h2>Interval review</h2>
          <p class="st-desc">Jeda hari sebelum kartu review muncul kembali</p>
        </div>
        <div class="st-toolbar">
          ${radioGroupHTML("ivlRange", [["1m", "1 bln"], ["50", "50%"], ["95", "95%"], ["all", "Semua"]], state.ivlRange)}
        </div>
        ${chartHTML}
        <p class="st-foot-single mono">Median interval: <b>${med !== null ? `${Math.round(med)} hr` : "—"}</b></p>
      </article>`;
  }

  /* ---------- 7. Ease kartu ---------- */
  function renderEase(cards) {
    const eases = cards
      .filter(c => c.state === "review" || c.state === "relearning")
      .map(c => Math.round(Number(c.ease_factor || 2.5) * 100));

    let chartHTML = `<p class="st-empty">Belum ada kartu dengan ease factor</p>`;
    const med = median(eases);

    if (eases.length > 0) {
      const minBin = 130;
      const maxBin = Math.max(260, Math.ceil(Math.max(...eases) / 10) * 10);
      const bins = [];
      for (let e = minBin; e <= maxBin; e += 10) bins.push({ ease: e, count: 0 });
      eases.forEach(v => {
        const clamped = Math.max(minBin, Math.min(maxBin, Math.round(v / 10) * 10));
        const idx = (clamped - minBin) / 10;
        if (bins[idx]) bins[idx].count++;
      });

      const W = 680, H = 180, pl = 38, pr = 16, pt = 14, pb = 28;
      const cw = W - pl - pr, ch = H - pt - pb;
      const yMax = niceMax(Math.max(...bins.map(b => b.count)));
      const bw = cw / bins.length;

      const bars = bins.map((b, idx) => {
        if (!b.count) return "";
        const w = Math.max(3, bw - 3);
        const h = (b.count / yMax) * ch;
        const x = pl + idx * bw + (bw - w) / 2;
        return `<rect x="${x.toFixed(1)}" y="${(pt + ch - h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="1" fill="var(--teal)"><title>${b.ease}%: ${b.count} kartu</title></rect>`;
      }).join("");

      const yTicks = [0, 0.5, 1].map(f => {
        const y = pt + ch - f * ch;
        return `<line x1="${pl}" y1="${y.toFixed(1)}" x2="${W - pr}" y2="${y.toFixed(1)}" class="svg-grid"/>
                <text x="${pl - 6}" y="${(y + 3).toFixed(1)}" text-anchor="end" class="svg-axis">${Math.round(f * yMax)}</text>`;
      }).join("");

      const xTicks = bins.map((b, idx) => {
        if (b.ease % 20 !== 0) return "";
        return `<text x="${(pl + idx * bw + bw / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle" class="svg-axis">${b.ease}%</text>`;
      }).join("");

      chartHTML = `<svg viewBox="0 0 ${W} ${H}" class="st-svg" role="img" aria-label="Histogram ease kartu">${yTicks}${bars}${xTicks}</svg>`;
    }

    return `
      <article class="st-card">
        <div class="st-head">
          <h2>Ease kartu</h2>
          <p class="st-desc">Semakin rendah ease, semakin sering kartu muncul kembali</p>
        </div>
        ${chartHTML}
        <p class="st-foot-single mono">Median ease: <b>${med !== null ? `${Math.round(med)}%` : "—"}</b></p>
      </article>`;
  }

  /* ---------- 8. Retensi ---------- */
  function renderRetention(logs, nowMs) {
    const todayStart = startOfLocalDay(nowMs);
    const periods = [
      ["Hari ini", todayStart, nowMs + DAY_MS],
      ["Kemarin", todayStart - DAY_MS, todayStart],
      ["Minggu lalu", todayStart - 7 * DAY_MS, nowMs + DAY_MS],
      ["Bulan lalu", todayStart - 30 * DAY_MS, nowMs + DAY_MS],
      ["Tahun lalu", todayStart - 365 * DAY_MS, nowMs + DAY_MS]
    ];

    const revLogs = logs.filter(l => l.state_before === "review" && Number(l.interval_before || 0) >= 1);

    const rows = periods.map(([label, a, b]) => {
      const slice = revLogs.filter(l => l._ts >= a && l._ts < b);
      const y = slice.filter(l => Number(l.interval_before || 0) < MATURE_DAYS);
      const m = slice.filter(l => Number(l.interval_before || 0) >= MATURE_DAYS);
      const yOk = y.filter(l => Number(l.rating) >= 2).length;
      const mOk = m.filter(l => Number(l.rating) >= 2).length;
      const tOk = yOk + mOk;
      return `
        <tr>
          <td>${esc(label)}</td>
          ${state.retFilter === "mature" ? "" : `<td class="mono num ${y.length ? "c-rev" : "muted"}">${fmtPct(yOk, y.length)}</td>`}
          ${state.retFilter === "young" ? "" : `<td class="mono num ${m.length ? "c-rev" : "muted"}">${fmtPct(mOk, m.length)}</td>`}
          <td class="mono num">${fmtPct(tOk, slice.length)}</td>
          <td class="mono num muted">${fmtNum(state.retFilter === "young" ? y.length : state.retFilter === "mature" ? m.length : slice.length)}</td>
        </tr>`;
    }).join("");

    return `
      <article class="st-card">
        <div class="st-head">
          <h2>Retensi</h2>
          <p class="st-desc">Tingkat keberhasilan kartu dengan interval ≥ 1 hari</p>
        </div>
        <div class="st-toolbar">
          ${radioGroupHTML("retFilter", [["young", "Muda"], ["mature", "Matang"], ["all", "Semua"]], state.retFilter)}
        </div>
        <table class="st-table st-ret-table">
          <thead>
            <tr>
              <th>Periode</th>
              ${state.retFilter === "mature" ? "" : `<th class="num">Muda</th>`}
              ${state.retFilter === "young" ? "" : `<th class="num">Matang</th>`}
              <th class="num">Total</th>
              <th class="num">Jumlah</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </article>`;
  }

  /* ---------- 9. Per jam (Hourly Breakdown) ---------- */
  function renderHourly(logs, nowMs) {
    const days = rangeToDays(state.hourlyRange);
    const cutoff = startOfLocalDay(nowMs) - (days - 1) * DAY_MS;
    const scoped = logs.filter(l => l._ts >= cutoff);

    let chartHTML = `<p class="st-empty">Belum ada data review pada rentang ini</p>`;
    if (scoped.length > 0) {
      const hours = Array.from({ length: 24 }, (_, h) => ({ h, total: 0, passed: 0 }));
      scoped.forEach(l => {
        const h = new Date(l._ts).getHours();
        hours[h].total++;
        if (Number(l.rating) >= 2) hours[h].passed++;
      });

      const W = 680, H = 190, pl = 38, pr = 40, pt = 14, pb = 28;
      const cw = W - pl - pr, ch = H - pt - pb;
      const yMax = niceMax(Math.max(...hours.map(x => x.total)));
      const bw = cw / 24;

      const pts = [];
      const bars = hours.map((x, idx) => {
        const bx = pl + idx * bw;
        if (x.total > 0) {
          const pct = x.passed / x.total;
          pts.push(`${(bx + bw / 2).toFixed(1)},${(pt + ch - pct * ch).toFixed(1)}`);
          const w = Math.max(4, bw - 4);
          const h = (x.total / yMax) * ch;
          return `<rect x="${(bx + (bw - w) / 2).toFixed(1)}" y="${(pt + ch - h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="1" fill="var(--c-new)" opacity="0.82"><title>Jam ${String(x.h).padStart(2, "0")}:00 — ${x.total} review (${Math.round(pct * 100)}% berhasil)</title></rect>`;
        }
        return "";
      }).join("");

      const line = pts.length > 1 ? `<path d="M ${pts.join(" L ")}" fill="none" stroke="var(--accent)" stroke-width="1.75"/>` : "";
      const yTicks = [0, 0.25, 0.5, 0.75, 1].map(f => {
        const y = pt + ch - f * ch;
        return `<line x1="${pl}" y1="${y.toFixed(1)}" x2="${W - pr}" y2="${y.toFixed(1)}" class="svg-grid"/>
                <text x="${pl - 6}" y="${(y + 3).toFixed(1)}" text-anchor="end" class="svg-axis">${Math.round(f * yMax)}</text>
                <text x="${W - pr + 6}" y="${(y + 3).toFixed(1)}" text-anchor="start" class="svg-axis">${Math.round(f * 100)}%</text>`;
      }).join("");

      const xTicks = hours.map((x, idx) => {
        if (idx % 2 !== 0) return "";
        return `<text x="${(pl + idx * bw + bw / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle" class="svg-axis">${x.h}</text>`;
      }).join("");

      chartHTML = `<svg viewBox="0 0 ${W} ${H}" class="st-svg" role="img" aria-label="Grafik review per jam">${yTicks}${bars}${line}${xTicks}</svg>`;
    }

    return `
      <article class="st-card">
        <div class="st-head">
          <h2>Per jam</h2>
          <p class="st-desc">Jumlah review dan tingkat keberhasilan per jam</p>
        </div>
        <div class="st-toolbar">
          ${radioGroupHTML("hourlyRange", [["1m", "1 bln"], ["3m", "3 bln"], ["1y", "1 thn"]], state.hourlyRange)}
        </div>
        ${chartHTML}
        <div class="st-legend">
          <span><i class="sw" style="background:var(--c-new)"></i>Jumlah review</span>
          <span><i class="sw" style="background:var(--accent)"></i>% Berhasil</span>
        </div>
      </article>`;
  }

  /* ---------- 10. Tombol jawaban (Answer Buttons) ---------- */
  function renderAnswerButtons(logs, nowMs) {
    const days = rangeToDays(state.btnRange);
    const cutoff = startOfLocalDay(nowMs) - (days - 1) * DAY_MS;
    const scoped = logs.filter(l => l._ts >= cutoff);

    let chartHTML = `<p class="st-empty">Belum ada data review pada rentang ini</p>`;
    if (scoped.length > 0) {
      const groups = [
        { key: "learning", label: "Belajar", c: [0, 0, 0, 0] },
        { key: "young", label: "Muda", c: [0, 0, 0, 0] },
        { key: "mature", label: "Matang", c: [0, 0, 0, 0] }
      ];
      scoped.forEach(l => {
        const g = groups.find(x => x.key === logCategory(l));
        const r = Math.min(4, Math.max(1, Number(l.rating || 3))) - 1;
        if (g) g.c[r]++;
      });

      const colors = ["var(--accent)", "var(--c-hard)", "var(--teal)", "var(--c-new)"];
      const names = ["Lagi", "Sulit", "Baik", "Mudah"];
      const W = 680, H = 190, pl = 38, pr = 16, pt = 14, pb = 40;
      const cw = W - pl - pr, ch = H - pt - pb;
      const yMax = niceMax(Math.max(...groups.flatMap(g => g.c)));
      const gw = cw / 3;
      const barW = Math.min(34, (gw - 40) / 4);

      const bars = groups.map((g, gi) => {
        const startX = pl + gi * gw + (gw - barW * 4 - 12) / 2;
        const tot = g.c.reduce((a, b) => a + b, 0);
        const passed = tot - g.c[0];
        const sub = tot ? `${fmtPct(passed, tot)} benar (${tot})` : "0";
        const rects = g.c.map((v, ri) => {
          if (!v) return "";
          const h = (v / yMax) * ch;
          const x = startX + ri * (barW + 4);
          return `<rect x="${x.toFixed(1)}" y="${(pt + ch - h).toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="2" fill="${colors[ri]}"><title>${g.label} · ${names[ri]}: ${v}</title></rect>`;
        }).join("");
        const cx = pl + gi * gw + gw / 2;
        return `${rects}
          <text x="${cx.toFixed(1)}" y="${H - 20}" text-anchor="middle" class="svg-axis">${g.label}</text>
          <text x="${cx.toFixed(1)}" y="${H - 6}" text-anchor="middle" class="svg-axis">${sub}</text>`;
      }).join("");

      const yTicks = [0, 0.5, 1].map(f => {
        const y = pt + ch - f * ch;
        return `<line x1="${pl}" y1="${y.toFixed(1)}" x2="${W - pr}" y2="${y.toFixed(1)}" class="svg-grid"/>
                <text x="${pl - 6}" y="${(y + 3).toFixed(1)}" text-anchor="end" class="svg-axis">${Math.round(f * yMax)}</text>`;
      }).join("");

      chartHTML = `<svg viewBox="0 0 ${W} ${H}" class="st-svg" role="img" aria-label="Grafik tombol jawaban">${yTicks}${bars}</svg>`;
    }

    return `
      <article class="st-card">
        <div class="st-head">
          <h2>Tombol jawaban</h2>
          <p class="st-desc">Frekuensi tiap pilihan penilaian</p>
        </div>
        <div class="st-toolbar">
          ${radioGroupHTML("btnRange", [["1m", "1 bln"], ["3m", "3 bln"], ["1y", "1 thn"]], state.btnRange)}
        </div>
        ${chartHTML}
        <div class="st-legend">
          <span><i class="sw" style="background:var(--accent)"></i>Lagi</span>
          <span><i class="sw" style="background:var(--c-hard)"></i>Sulit</span>
          <span><i class="sw" style="background:var(--teal)"></i>Baik</span>
          <span><i class="sw" style="background:var(--c-new)"></i>Mudah</span>
        </div>
      </article>`;
  }

  /* ---------- 11. Baru dipelajari (Added / First Studied) ---------- */
  function renderAdded(allLogsScoped, nowMs) {
    const firstSeen = new Map();
    allLogsScoped.forEach(l => {
      const ts = l.reviewed_at ? Date.parse(l.reviewed_at) : 0;
      if (!ts) return;
      const k = `${l.session_id}::${l.card_id}`;
      const prev = firstSeen.get(k);
      if (!prev || ts < prev) firstSeen.set(k, ts);
    });

    const todayStart = startOfLocalDay(nowMs);
    const reqDays = rangeToDays(state.addedRange);
    let timestamps = Array.from(firstSeen.values());
    if (Number.isFinite(reqDays)) {
      const cutoff = todayStart - (reqDays - 1) * DAY_MS;
      timestamps = timestamps.filter(ts => ts >= cutoff);
    }

    let chartHTML = `<p class="st-empty">Belum ada kartu baru yang dipelajari pada rentang ini</p>`;
    if (timestamps.length > 0) {
      const minTs = Math.min(...timestamps);
      const startDay = Number.isFinite(reqDays) ? todayStart - (reqDays - 1) * DAY_MS : startOfLocalDay(minTs);
      const totalDays = Math.max(1, Math.round((todayStart - startDay) / DAY_MS) + 1);
      const binSize = totalDays > 180 ? 7 : totalDays > 45 ? 3 : 1;
      const numBins = Math.ceil(totalDays / binSize);
      const bins = Array.from({ length: numBins }, (_, i) => ({ start: startDay + i * binSize * DAY_MS, count: 0 }));
      timestamps.forEach(ts => {
        const idx = Math.min(numBins - 1, Math.max(0, Math.floor((startOfLocalDay(ts) - startDay) / (binSize * DAY_MS))));
        bins[idx].count++;
      });

      const W = 680, H = 170, pl = 38, pr = 16, pt = 14, pb = 28;
      const cw = W - pl - pr, ch = H - pt - pb;
      const yMax = niceMax(Math.max(...bins.map(b => b.count)));
      const bw = cw / numBins;

      const bars = bins.map((b, idx) => {
        if (!b.count) return "";
        const w = Math.max(2, bw - (bw > 6 ? 2 : 0.6));
        const h = (b.count / yMax) * ch;
        const x = pl + idx * bw + (bw - w) / 2;
        return `<rect x="${x.toFixed(1)}" y="${(pt + ch - h).toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="1" fill="var(--c-new)"><title>${fmtDateShort(b.start)}: ${b.count} kartu baru</title></rect>`;
      }).join("");

      const yTicks = [0, 0.5, 1].map(f => {
        const y = pt + ch - f * ch;
        return `<line x1="${pl}" y1="${y.toFixed(1)}" x2="${W - pr}" y2="${y.toFixed(1)}" class="svg-grid"/>
                <text x="${pl - 6}" y="${(y + 3).toFixed(1)}" text-anchor="end" class="svg-axis">${Math.round(f * yMax)}</text>`;
      }).join("");

      const xStep = Math.max(1, Math.ceil(numBins / 5));
      const xTicks = bins.map((b, idx) => {
        if (idx % xStep !== 0 && idx !== numBins - 1) return "";
        const d = new Date(b.start);
        return `<text x="${(pl + idx * bw + bw / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle" class="svg-axis">${d.getDate()} ${MONTHS_ID[d.getMonth()]}</text>`;
      }).join("");

      chartHTML = `<svg viewBox="0 0 ${W} ${H}" class="st-svg" role="img" aria-label="Grafik kartu baru dipelajari">${yTicks}${bars}${xTicks}</svg>`;
    }

    return `
      <article class="st-card">
        <div class="st-head">
          <h2>Baru dipelajari</h2>
          <p class="st-desc">Jumlah kartu yang pertama kali dipelajari (${fmtNum(timestamps.length)} kartu)</p>
        </div>
        <div class="st-toolbar">
          ${radioGroupHTML("addedRange", [["1m", "1 bln"], ["3m", "3 bln"], ["1y", "1 thn"], ["all", "Semua"]], state.addedRange)}
        </div>
        ${chartHTML}
      </article>`;
  }

  /* ---------- render utama ---------- */
  function renderControls() {
    controlsEl.innerHTML = `
      <label class="select-wrap">
        <span class="sr">Pilih cakupan dek</span>
        <select id="st-scope" class="year-select st-scope-select">
          <option value="all"${state.scope === "all" ? " selected" : ""}>Semua dek</option>
          ${SESSIONS.map(s => `<option value="${esc(s.id)}"${state.scope === s.id ? " selected" : ""}>${esc(s.tab)} · ${esc(s.tabSub)}</option>`).join("")}
        </select>
        <svg class="icon select-caret" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
      </label>
      <div class="seg" role="group" aria-label="Rentang riwayat">
        <button type="button" data-st-history="1y" aria-pressed="${state.history === "1y"}">12 bulan</button>
        <button type="button" data-st-history="all" aria-pressed="${state.history === "all"}">Semua riwayat</button>
      </div>`;
  }

  function render() {
    renderControls();
    const { cards, logs, allLogsScoped, nowMs } = gatherData();
    rootEl.innerHTML = [
      renderToday(logs, nowMs),
      renderFutureDue(cards, nowMs),
      renderCalendar(allLogsScoped),
      renderReviews(logs, nowMs),
      renderCardCounts(cards),
      renderIntervals(cards),
      renderEase(cards),
      renderRetention(logs, nowMs),
      renderHourly(logs, nowMs),
      renderAnswerButtons(logs, nowMs),
      renderAdded(allLogsScoped, nowMs)
    ].join("");
  }

  async function ensureHistory() {
    if (!window.Tracker || !window.Tracker.loadHistoryForStats) return;
    const snap = window.Tracker.getSnapshot();
    if (!snap || !snap.user) return;
    if (loadingEl) loadingEl.hidden = false;
    try {
      await window.Tracker.loadHistoryForStats(state.history);
    } finally {
      if (loadingEl) loadingEl.hidden = true;
    }
    if (getRoute() === "stats") render();
  }

  function open() {
    navigate("stats");
    render();
    ensureHistory();
  }

  function refresh() {
    if (getRoute() === "stats") render();
  }

  /* ---------- event listeners ---------- */
  controlsEl.addEventListener("change", e => {
    if (e.target.id === "st-scope") {
      state.scope = e.target.value;
      render();
    }
  });

  controlsEl.addEventListener("click", e => {
    const hBtn = e.target.closest("[data-st-history]");
    if (!hBtn || hBtn.dataset.stHistory === state.history) return;
    state.history = hBtn.dataset.stHistory;
    render();
    ensureHistory();
  });

  rootEl.addEventListener("click", e => {
    const setBtn = e.target.closest("[data-st-set]");
    if (setBtn) {
      state[setBtn.dataset.stSet] = setBtn.dataset.stVal;
      render();
      return;
    }
    const togBtn = e.target.closest("[data-st-toggle]");
    if (togBtn) {
      const k = togBtn.dataset.stToggle;
      state[k] = !state[k];
      render();
      return;
    }
    const calBtn = e.target.closest("[data-cal-dir]");
    if (calBtn) {
      state.calYear += Number(calBtn.dataset.calDir);
      render();
    }
  });

  window.StatsView = { open, refresh };
})();
