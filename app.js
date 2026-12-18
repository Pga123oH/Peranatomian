/* Pengendali utama Peranatomian: navigasi antarlayar (Img A–E), tema,
   autentikasi Google, peramban dek Blok -> Sesi -> Organ, dan utilitas oklusi bersama. */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const norm = s => String(s ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const slideTxt = sl => (sl === "—" || !sl ? "" : `Slide ${esc(sl)}`);
  const STATUS = { terlihat: "Terlihat", sulit: "Sulit", tidak: "Tidak terlihat", belum: "Belum jelas" };

  const SESSIONS = (window.SESSIONS || []).slice().sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }));

  const BLOCKS = [
    { id: "1.3", title: "Blok I.3", subtitle: "Sistem pencernaan", year: "2024", sessions: SESSIONS.map(s => s.id) },
    { id: "1.4", title: "Blok I.4", subtitle: "Belum diisi", year: "2024", sessions: [] },
    { id: "1.5", title: "Blok I.5", subtitle: "Belum diisi", year: "2024", sessions: [] }
  ];

  const ICON_CHEVRON = '<svg class="icon chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
  const ICON_ARROW = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>';
  const ICON_EXPAND = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
  const ICON_CLOSE = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>';
  const ICON_GOOGLE = `<svg class="g-icon" viewBox="0 0 24 24" aria-hidden="true">
    <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82Z"/>
    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24Z"/>
    <path fill="#FBBC05" d="M5.27 14.29A7.12 7.12 0 0 1 4.9 12c0-.79.14-1.56.37-2.29V6.62H1.29A11.97 11.97 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.98-3.09Z"/>
    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96Z"/>
  </svg>`;

  const store = {
    get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- utilitas data & oklusi bersama ---------- */
  function getSession(id) {
    return SESSIONS.find(s => s.id === String(id)) || null;
  }

  function getSessionOcclusion(sessionId) {
    return (window.OCCLUSION && window.OCCLUSION[String(sessionId)]) || [];
  }

  function isPermMask(m) {
    return Boolean(m && m.permanent) || String((m && m.label) || "").trim().toLowerCase() === "table";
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

  function slideTopic(session, sl) {
    const num = Number(sl.slide);
    const groups = (session && session.GROUPS) || [];
    if (Number.isFinite(num) && num > 0) {
      let best = null, bestDist = Infinity;
      for (const g of groups) {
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

  function isCardMastered(sessionId, cardId) {
    if (!window.Tracker || !window.SRS) return false;
    return window.SRS.isMastered(window.Tracker.getProgress(String(sessionId), cardId));
  }

  function buildCardsForScope(sessionId, { mode = "auto", topicId = "semua", occAll = false } = {}) {
    const session = getSession(sessionId);
    if (!session) return { cards: [], mode: "teks", hasOcc: false };
    const slides = getSessionOcclusion(sessionId);
    const hasOcc = slides.length > 0;
    const resolvedMode = mode === "auto" ? (hasOcc ? "gambar" : "teks") : (mode === "gambar" && !hasOcc ? "teks" : mode);

    const cards = [];
    if (resolvedMode === "gambar") {
      slides.forEach((sl, sIdx) => {
        const topic = slideTopic(session, sl);
        if (topicId !== "semua" && topic.id !== topicId) return;
        (sl.masks || []).forEach((m, mIdx) => {
          if (isPermMask(m)) return;
          if (!occAll && !m.mentioned) return;
          cards.push({
            id: `occ|${sIdx}|${mIdx}`,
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
      session.GROUPS.forEach(g => {
        if (topicId !== "semua" && g.id !== topicId) return;
        g.items.forEach(item => {
          const [name, status, text, slide, time, extra] = item;
          cards.push({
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
        });
      });
    }
    return { cards, mode: resolvedMode, hasOcc };
  }

  function countAnkiForScope(sessionId, topicId = "semua") {
    const { cards, mode } = buildCardsForScope(sessionId, { mode: "auto", topicId, occAll: false });
    let baru = 0, belajar = 0, ulang = 0;
    const nowMs = Date.now();
    for (const c of cards) {
      const p = window.Tracker && window.SRS
        ? window.SRS.normalize(window.Tracker.getProgress(String(sessionId), c.id))
        : { state: "new" };
      if (p.state === "new") baru++;
      else if (window.SRS.isLearning(p)) {
        const due = window.SRS.dueTimeMs(p);
        if (due <= nowMs + window.SRS.LEARN_AHEAD_MS) belajar++;
      } else {
        if (window.SRS.dueTimeMs(p) <= nowMs) ulang++;
      }
    }
    return { total: cards.length, baru, belajar, ulang, mode };
  }

  function occStageHTML({ image, masks = [], target = 0, revealed = false, alt = "Preparat anatomi", showOthers = true }) {
    const boxes = masks.map((m, idx) => {
      if (isPermMask(m)) return "";
      const b = m.box || m;
      const isTarget = idx === target;
      if (!isTarget && !showOthers) return "";
      const cls = isTarget ? ("occ-mask target" + (revealed ? " revealed" : "")) : "occ-mask other";
      return `<div class="${cls}" data-idx="${idx}" style="left:${b.x}%;top:${b.y}%;width:${b.w}%;height:${b.h}%"></div>`;
    }).join("");
    return `
      <div class="occ-stage">
        <img src="${esc(image || "")}" alt="${esc(alt)}" loading="eager" draggable="false">
        ${boxes}
      </div>`;
  }

  const activeFitters = new Set();
  window.addEventListener("resize", () => activeFitters.forEach(fn => fn()));

  function attachZoomPan(viewport, { maxHeightRatio = null } = {}) {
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
      let maxH;
      if (isLightbox) {
        maxH = Math.max(120, viewport.clientHeight - padY);
      } else if (viewport.clientHeight > 140) {
        maxH = Math.max(140, viewport.clientHeight - padY);
      } else {
        const r = maxHeightRatio || (window.innerWidth <= 600 ? 0.44 : 0.56);
        maxH = Math.round(window.innerHeight * r);
      }
      const ratio = img.naturalWidth / img.naturalHeight;
      let w = maxW;
      let h = w / ratio;
      if (h > maxH) {
        h = maxH;
        w = h * ratio;
      }
      stageEl.style.width = Math.round(w) + "px";
      stageEl.style.height = Math.round(h) + "px";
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
      try { viewport.setPointerCapture(e.pointerId); } catch (_) {}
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

    return fitStage;
  }

  /* ---------- Lightbox bersama ---------- */
  const lb = $("#occ-lightbox");
  let lbOpen = false;
  let lbOnClose = null;

  function openLightbox({ title = "", meta = "", image, masks = [], target = 0, revealed = false, showOthers = true, footHTML = "", onMount = null, onClick = null, onClose = null }) {
    lbOpen = true;
    lbOnClose = onClose;
    lb.hidden = false;
    lb.dataset.state = revealed ? "back" : "front";
    lb.innerHTML = `
      <div class="occ-lb-bar">
        <span class="occ-lb-title">${esc(title)}</span>
        <span class="occ-lb-meta">
          ${meta ? `<span class="meta-caption mono">${esc(meta)}</span>` : ""}
          <button type="button" class="icon-btn" data-lb-close aria-label="Tutup layar penuh">${ICON_CLOSE}</button>
        </span>
      </div>
      <div class="occ-lb-body">${occStageHTML({ image, masks, target, revealed, alt: title, showOthers })}</div>
      ${footHTML ? `<div class="occ-lb-foot">${footHTML}</div>` : ""}`;
    attachZoomPan(lb.querySelector(".occ-lb-body"));
    lb.querySelector("[data-lb-close]")?.addEventListener("click", closeLightbox);
    lb.onclick = e => {
      const body = lb.querySelector(".occ-lb-body");
      if (body && body._justZoomed && Date.now() - body._justZoomed < 320) return;
      if (onClick && onClick(e) === true) return;
      if (e.target === lb || e.target.classList.contains("occ-lb-body")) closeLightbox();
    };
    if (onMount) onMount(lb);
  }

  function closeLightbox() {
    if (!lbOpen) return;
    lbOpen = false;
    lb.hidden = true;
    lb.innerHTML = "";
    lb.onclick = null;
    if (lbOnClose) { const fn = lbOnClose; lbOnClose = null; fn(); }
  }

  /* ---------- Tema ---------- */
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const dark = theme === "dark";
    $("#theme").setAttribute("aria-pressed", dark);
    $("#theme").setAttribute("aria-label", dark ? "Ganti ke mode terang" : "Ganti ke mode gelap");
    $('meta[name="theme-color"]').content = dark ? "#051230" : "#f6f7f9";
    window.AsciiBg?.redraw();
  }
  $("#theme").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    if ((next === "dark") === systemDark.matches) { try { localStorage.removeItem("peranatomian-theme"); } catch (e) {} }
    else store.set("peranatomian-theme", next);
    applyTheme(next);
  });
  systemDark.addEventListener?.("change", e => {
    if (!store.get("peranatomian-theme")) applyTheme(e.matches ? "dark" : "light");
  });
  applyTheme(document.documentElement.getAttribute("data-theme"));

  /* ---------- Auth UI & Account Dropdown ---------- */
  const ICON_STATS = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>';
  const ICON_LOGOUT = '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/></svg>';
  let bannerDismissed = false;
  try { bannerDismissed = sessionStorage.getItem("peranatomian-auth-dismissed") === "1"; } catch (e) {}

  function closeAccountMenu() {
    const menu = $("#account-menu");
    const trigger = $("[data-account-toggle]");
    if (menu) menu.hidden = true;
    if (trigger) trigger.setAttribute("aria-expanded", "false");
  }

  function renderAuthUI(snap) {
    const slot = $("#auth-slot");
    const banner = $("#auth-banner");
    const user = snap && snap.user;
    const wasOpen = Boolean($("#account-menu") && !$("#account-menu").hidden);

    if (user) {
      banner.hidden = true;
      const meta = user.user_metadata || {};
      const name = meta.full_name || meta.name || user.email || "Akun";
      const first = name.split(" ")[0];
      const avatar = meta.avatar_url || meta.picture || "";
      const st = snap.syncStatus || "local";
      const stLabel = st === "synced" ? "Tersinkron ke cloud" : st === "syncing" ? "Menyimpan…" : st === "schema-missing" ? "Setup DB" : "Mode lokal";
      slot.innerHTML = `
        <button type="button" class="account-btn signed-in" data-account-toggle aria-haspopup="menu" aria-expanded="${wasOpen}">
          ${avatar ? `<img class="user-avatar" src="${esc(avatar)}" alt="" referrerpolicy="no-referrer">` : `<span class="user-avatar user-initials">${esc(first.slice(0, 1).toUpperCase())}</span>`}
          <span class="user-name">${esc(first)}</span>
          <span class="sync-dot sync-${esc(st)}" aria-hidden="true"></span>
        </button>
        <div class="account-menu" id="account-menu" role="menu"${wasOpen ? "" : " hidden"}>
          <div class="account-menu-head">
            <span class="am-name">${esc(name)}</span>
            ${user.email ? `<span class="am-email">${esc(user.email)}</span>` : ""}
            <span class="am-sync"><span class="sync-dot sync-${esc(st)}"></span>${esc(snap.syncMessage || stLabel)}</span>
          </div>
          <button type="button" class="am-item" role="menuitem" data-open-stats>
            ${ICON_STATS}
            <span>Statistik</span>
          </button>
          <button type="button" class="am-item is-danger" role="menuitem" data-sign-out>
            ${ICON_LOGOUT}
            <span>Keluar</span>
          </button>
        </div>`;
    } else {
      slot.innerHTML = `
        <button type="button" class="account-btn" data-account-toggle aria-haspopup="menu" aria-expanded="${wasOpen}">
          ${ICON_GOOGLE}
          <span>Account</span>
        </button>
        <div class="account-menu" id="account-menu" role="menu"${wasOpen ? "" : " hidden"}>
          <button type="button" class="am-item" role="menuitem" data-open-stats>
            ${ICON_STATS}
            <span>Statistik</span>
          </button>
          <button type="button" class="am-item" role="menuitem" data-google-login>
            ${ICON_GOOGLE}
            <span>Masuk dengan Google</span>
          </button>
        </div>`;
      banner.hidden = bannerDismissed;
    }
  }

  function updateStatsUI(snap) {
    const st = (snap && snap.stats) || (window.Tracker ? window.Tracker.getStats() : { todayCount: 0, streak: 0, retention: null });
    $("#stat-today").textContent = String(st.todayCount || 0);
    $("#stat-streak").textContent = `${st.streak || 0} hr`;
    $("#stat-retention").textContent = st.retention !== null ? `${st.retention}%` : "—";
  }

  document.addEventListener("click", e => {
    const toggle = e.target.closest("[data-account-toggle]");
    if (toggle) {
      e.stopPropagation();
      const menu = $("#account-menu");
      if (!menu) return;
      const nextOpen = menu.hidden;
      menu.hidden = !nextOpen;
      toggle.setAttribute("aria-expanded", String(nextOpen));
      return;
    }
    if (e.target.closest("[data-open-stats]")) {
      closeAccountMenu();
      window.StatsView?.open();
      return;
    }
    if (e.target.closest("[data-google-login]")) {
      closeAccountMenu();
      window.Tracker?.signInWithGoogle();
      return;
    }
    if (e.target.closest("[data-sign-out]")) {
      closeAccountMenu();
      window.Tracker?.signOut();
      return;
    }
    if (!e.target.closest("#auth-slot")) {
      closeAccountMenu();
    }
  });

  $("#auth-banner-dismiss").addEventListener("click", () => {
    bannerDismissed = true;
    try { sessionStorage.setItem("peranatomian-auth-dismissed", "1"); } catch (e) {}
    $("#auth-banner").hidden = true;
  });

  /* ---------- Navigasi (Img A–E + Statistik + tab kosong) ---------- */
  const shell = $("#app-shell");
  let currentRoute = "home";
  let lastNonStatsRoute = "home";

  function navigate(route) {
    if (currentRoute === "sim-quiz" && route !== "sim-quiz") {
      window.Simulasi?.stopTimer();
    }
    if (route === "stats" && currentRoute !== "stats") {
      lastNonStatsRoute = currentRoute === "sim-quiz" ? "sim-home" : currentRoute;
    }
    closeLightbox();
    closeAccountMenu();
    currentRoute = route;
    shell.dataset.route = route;

    // Views
    $("#view-home").hidden = route !== "home";
    $("#view-study").hidden = route !== "study";
    $("#view-sim-home").hidden = route !== "sim-home";
    $("#view-sim-quiz").hidden = route !== "sim-quiz";
    $("#view-stats").hidden = route !== "stats";
    $("#view-empty").hidden = route !== "yokochi" && route !== "sinyal";

    // Topbar left groups
    $("#tb-search").hidden = route !== "home";
    $("#tb-study").hidden = route !== "study";
    $("#tb-page").hidden = route !== "sim-home" && route !== "yokochi" && route !== "sinyal";
    $("#tb-sim-quiz").hidden = route !== "sim-quiz";
    $("#tb-stats").hidden = route !== "stats";

    // Topbar timer
    $("#sim-timer").hidden = route !== "sim-quiz";

    // Bottom bars
    const isFocused = route === "study" || route === "sim-quiz" || route === "stats";
    $("#bottom-nav").hidden = isFocused;
    $("#study-dock").hidden = route !== "study";

    // ASCII background aktif di layar peramban (Img A, Img C, tab kosong)
    window.AsciiBg?.setActive(!isFocused);

    // Tab aktif
    document.querySelectorAll("#bottom-nav .nav-tab").forEach(btn => {
      if (btn.dataset.tab === route) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });

    if (route === "sim-home") {
      $("#tb-page-title").textContent = "Simulasi";
      document.title = "Simulasi · Peranatomian";
      window.Simulasi?.renderHome();
    } else if (route === "stats") {
      document.title = "Statistik · Peranatomian";
    } else if (route === "yokochi") {
      $("#tb-page-title").textContent = "Yokochi";
      $("#empty-title").textContent = "Yokochi";
      $("#empty-desc").textContent = "Atlas preparat Yokochi masih kosong dan akan ditambahkan berikutnya";
      document.title = "Yokochi · Peranatomian";
    } else if (route === "sinyal") {
      $("#tb-page-title").textContent = "Sinyal";
      $("#empty-title").textContent = "Sinyal tentamen";
      $("#empty-desc").textContent = "Ringkasan sinyal tentamen masih kosong dan akan ditambahkan berikutnya";
      document.title = "Sinyal · Peranatomian";
    } else if (route === "home") {
      document.title = "Peranatomian";
      renderDeckTree();
    }

    $("#main-area").scrollTop = 0;
  }

  $("#bottom-nav").addEventListener("click", e => {
    const btn = e.target.closest(".nav-tab");
    if (!btn) return;
    navigate(btn.dataset.tab);
  });

  $("#study-back").addEventListener("click", () => navigate("home"));
  $("#stats-back").addEventListener("click", () => navigate(lastNonStatsRoute || "home"));

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") {
      if (lbOpen) { e.preventDefault(); closeLightbox(); }
      else closeAccountMenu();
    }
  });

  /* ---------- IMG A: Peramban Dek (Blok -> Sesi -> Organ) ---------- */
  const openBlocks = new Set(["1.3"]);
  const openSessions = new Set(["1"]);
  let selectedYear = "2024";
  let homeQuery = "";

  function countsHTML(c) {
    if (c.total === 0) return `<span class="row-counts mono muted">0</span>`;
    return `<span class="row-counts mono" title="Baru / Belajar / Ulang">
      <span class="c-new">${c.baru}</span>
      <span class="c-learn">${c.belajar}</span>
      <span class="c-rev">${c.ulang}</span>
    </span>`;
  }

  function renderDeckTree() {
    const tree = $("#deck-tree");
    const blocks = BLOCKS;

    tree.innerHTML = blocks.map(blk => {
      const hasData = blk.sessions.length > 0 && selectedYear === "2024";
      const isOpen = hasData && openBlocks.has(blk.id);
      let blkBody = "";

      if (hasData) {
        blkBody = blk.sessions.map(sid => {
          const s = getSession(sid);
          if (!s) return "";
          const sOpen = openSessions.has(s.id);
          const sCounts = countAnkiForScope(s.id, "semua");
          const hasOcc = getSessionOcclusion(s.id).length > 0;
          const organsHTML = s.GROUPS.map(g => {
            const gCounts = countAnkiForScope(s.id, g.id);
            const fallbackCount = gCounts.total > 0 ? gCounts.total : g.items.length;
            const meta = gCounts.total === 0 && hasOcc ? "teks" : `${fallbackCount}`;
            return `
              <button type="button" class="acc-leaf" data-open-deck data-session="${esc(s.id)}" data-topic="${esc(g.id)}" data-force-text="${gCounts.total === 0 && hasOcc ? "1" : ""}">
                <span class="acc-label">${esc(g.t)}</span>
                <span class="acc-right">
                  ${gCounts.total > 0 ? countsHTML(gCounts) : `<span class="row-counts mono muted">${esc(meta)}</span>`}
                  ${ICON_ARROW}
                </span>
              </button>`;
          }).join("");

          return `
            <div class="acc-session${sOpen ? " open" : ""}" data-session-box="${esc(s.id)}">
              <div class="acc-row level-2">
                <button type="button" class="acc-toggle" data-toggle-session="${esc(s.id)}" aria-expanded="${sOpen}">
                  <span class="acc-title-block">
                    <span class="acc-label">${esc(s.tab)}</span>
                    <span class="acc-sub">${esc(s.tabSub)}</span>
                  </span>
                </button>
                <div class="acc-actions">
                  ${countsHTML(sCounts)}
                  <button type="button" class="row-start" data-open-deck data-session="${esc(s.id)}" data-topic="semua">Mulai</button>
                  <button type="button" class="icon-btn xs" data-toggle-session="${esc(s.id)}" aria-label="Buka atau tutup ${esc(s.tab)}" aria-expanded="${sOpen}">${ICON_CHEVRON}</button>
                </div>
              </div>
              <div class="acc-children">${organsHTML}</div>
            </div>`;
        }).join("");
      }

      return `
        <div class="acc-block${isOpen ? " open" : ""}${hasData ? "" : " is-empty"}" data-block-box="${esc(blk.id)}">
          <button type="button" class="acc-row level-1" data-toggle-block="${esc(blk.id)}" aria-expanded="${isOpen}" ${hasData ? "" : "disabled"}>
            <span class="acc-title-block">
              <span class="acc-label">${esc(blk.title)}</span>
              <span class="acc-sub">${esc(selectedYear === "2024" ? blk.subtitle : "Belum ada data untuk " + selectedYear)}</span>
            </span>
            <span class="acc-right">
              ${hasData ? `<span class="row-tag mono">${blk.sessions.length} sesi</span>${ICON_CHEVRON}` : `<span class="row-tag muted">Kosong</span>`}
            </span>
          </button>
          ${hasData ? `<div class="acc-children">${blkBody}</div>` : ""}
        </div>`;
    }).join("");
  }

  function renderSearchResults(qRaw) {
    const q = norm(qRaw.trim());
    const box = $("#search-results");
    const tree = $("#deck-tree");
    if (!q) {
      box.hidden = true;
      tree.hidden = false;
      return;
    }
    const hits = [];
    for (const s of SESSIONS) {
      for (const g of s.GROUPS) {
        if (norm(g.t).includes(q)) {
          hits.push({ kind: "Organ", label: g.t, sub: `${s.tab} · ${s.tabSub}`, sessionId: s.id, topicId: g.id, mode: "auto" });
        }
        for (const item of g.items) {
          if (norm(item[0] + " " + item[2]).includes(q)) {
            hits.push({ kind: "Teks", label: item[0], sub: `${s.tab} · ${g.t}`, sessionId: s.id, topicId: g.id, mode: "teks", cardId: g.id + "|" + item[0] });
          }
        }
      }
      const slides = getSessionOcclusion(s.id);
      slides.forEach((sl, sIdx) => {
        const topic = slideTopic(s, sl);
        (sl.masks || []).forEach((m, mIdx) => {
          if (isPermMask(m)) return;
          if (norm((m.label || "") + " " + (sl.title || "")).includes(q)) {
            hits.push({ kind: "Gambar", label: m.label || sl.title, sub: `${s.tab} · ${topic.label}`, sessionId: s.id, topicId: topic.id, mode: "gambar", cardId: `occ|${sIdx}|${mIdx}`, occAll: !m.mentioned });
          }
        });
      });
    }

    const limited = hits.slice(0, 30);
    tree.hidden = true;
    box.hidden = false;
    if (!limited.length) {
      box.innerHTML = `<p class="empty-note">Tidak ada hasil untuk “${esc(qRaw.trim())}”</p>`;
      return;
    }
    box.innerHTML = limited.map(h => `
      <button type="button" class="search-hit" data-open-deck data-session="${esc(h.sessionId)}" data-topic="${esc(h.topicId)}" data-mode="${esc(h.mode)}" data-card="${esc(h.cardId || "")}" data-occall="${h.occAll ? "1" : ""}">
        <span class="acc-title-block">
          <span class="acc-label">${esc(h.label)}</span>
          <span class="acc-sub">${esc(h.sub)}</span>
        </span>
        <span class="row-tag">${esc(h.kind)}</span>
      </button>`).join("");
  }

  $("#deck-tree").addEventListener("click", e => {
    const deckBtn = e.target.closest("[data-open-deck]");
    if (deckBtn) {
      const mode = deckBtn.dataset.forceText === "1" ? "teks" : "auto";
      window.Study?.open({ sessionId: deckBtn.dataset.session, topicId: deckBtn.dataset.topic || "semua", mode });
      return;
    }
    const sToggle = e.target.closest("[data-toggle-session]");
    if (sToggle) {
      const id = sToggle.dataset.toggleSession;
      openSessions.has(id) ? openSessions.delete(id) : openSessions.add(id);
      renderDeckTree();
      return;
    }
    const bToggle = e.target.closest("[data-toggle-block]");
    if (bToggle && !bToggle.disabled) {
      const id = bToggle.dataset.toggleBlock;
      openBlocks.has(id) ? openBlocks.delete(id) : openBlocks.add(id);
      renderDeckTree();
    }
  });

  $("#search-results").addEventListener("click", e => {
    const btn = e.target.closest("[data-open-deck]");
    if (!btn) return;
    window.Study?.open({
      sessionId: btn.dataset.session,
      topicId: btn.dataset.topic || "semua",
      mode: btn.dataset.mode || "auto",
      focusCardId: btn.dataset.card || null,
      occAll: btn.dataset.occall === "1"
    });
  });

  let searchTimer = 0;
  $("#home-search").addEventListener("input", e => {
    clearTimeout(searchTimer);
    homeQuery = e.target.value;
    searchTimer = setTimeout(() => renderSearchResults(homeQuery), 100);
  });

  $("#year-select").addEventListener("change", e => {
    selectedYear = e.target.value;
    renderDeckTree();
  });

  /* ---------- Ekspor utilitas ---------- */
  window.App = {
    $,
    esc,
    norm,
    slideTxt,
    STATUS,
    SESSIONS,
    BLOCKS,
    ICON_CHEVRON,
    ICON_ARROW,
    ICON_EXPAND,
    ICON_CLOSE,
    getSession,
    getSessionOcclusion,
    isPermMask,
    slideTopic,
    isCardMastered,
    buildCardsForScope,
    countAnkiForScope,
    occStageHTML,
    attachZoomPan,
    openLightbox,
    closeLightbox,
    isLightboxOpen: () => lbOpen,
    navigate,
    getRoute: () => currentRoute,
    renderDeckTree
  };

  /* ---------- Inisialisasi ---------- */
  renderDeckTree();
  updateStatsUI(null);
  renderAuthUI(null);

  if (window.Tracker) {
    window.Tracker.subscribe((snap, reason) => {
      renderAuthUI(snap);
      updateStatsUI(snap);
      if (currentRoute === "home") renderDeckTree();
      if (reason === "sync" && currentRoute === "study") window.Study?.refresh();
      if (currentRoute === "stats" && ["sync", "history", "auth", "review"].includes(reason)) window.StatsView?.refresh();
    });
    window.Tracker.init();
  }
})();
