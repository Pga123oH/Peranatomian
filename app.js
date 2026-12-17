/* Logika halaman flashcard: pilih sesi, mode gelap, pencarian, filter, autentikasi Google & statistik tracking. */

const STATUS = { terlihat: "Terlihat", sulit: "Sulit", tidak: "Tidak terlihat", belum: "Belum jelas" };
const SESSIONS = (window.SESSIONS || []).slice().sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }));

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const slideTxt = sl => (sl === "—" ? "Tanpa slide" : `Slide ${esc(sl)}`);
const meta = (sl, w) => `<div class="meta"><span>${slideTxt(sl)}</span><span class="mono">${esc(w)}</span></div>`;
const tentirOf = (g, n) => (S.TENTIR && S.TENTIR[g.id + "|" + n]) || null;
const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

const GOOGLE_ICON = `<svg class="g-icon" viewBox="0 0 24 24" aria-hidden="true">
  <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82Z"/>
  <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24Z"/>
  <path fill="#FBBC05" d="M5.27 14.29A7.12 7.12 0 0 1 4.9 12c0-.79.14-1.56.37-2.29V6.62H1.29A11.97 11.97 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.98-3.09Z"/>
  <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96Z"/>
</svg>`;

let S; // current session
let GROUPS, ALL;
const store = {
  get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
};

function isCardMastered(cardId) {
  if (!S || !window.Tracker || !window.SRS) return false;
  return window.SRS.isMastered(window.Tracker.getProgress(S.id, cardId));
}

/* ---------- filter & search (shared with flashcards.js) ---------- */
let filter = "semua";
let query = "";

function matches(g, item) {
  const [n, st, d] = item;
  const id = g.id + "|" + n;
  if (filter === "sisa" && isCardMastered(id)) return false;
  if (!["semua", "sisa"].includes(filter) && st !== filter) return false;
  const q = norm(query);
  return !q || norm(n + " " + d + " " + ((tentirOf(g, n) || [])[1] || "")).includes(q);
}

function updateProgress() {
  if (!ALL) return;
  const n = ALL.filter(id => isCardMastered(id)).length;
  const total = ALL.length;
  $("#bar-fill").style.transform = `scaleX(${total ? n / total : 0})`;
  $("#progress-text").textContent = `${n}/${total} struktur dikuasai`;
  $("#stat-mastered").textContent = `${n}/${total}`;
}

function updateStatsUI(snap) {
  const st = (snap && snap.stats) || (window.Tracker ? window.Tracker.getStats() : { todayCount: 0, streak: 0, retention: null });
  $("#stat-today").textContent = String(st.todayCount || 0);
  $("#stat-streak").textContent = `${st.streak || 0} hr`;
  $("#stat-retention").textContent = st.retention !== null ? `${st.retention}%` : "—";
  updateProgress();
}

/* ---------- Auth UI ---------- */
let bannerDismissed = false;
try { bannerDismissed = sessionStorage.getItem("peranatomian-auth-dismissed") === "1"; } catch (e) {}

function renderAuthUI(snap) {
  const slot = $("#auth-slot");
  const banner = $("#auth-banner");
  const user = snap && snap.user;

  if (user) {
    banner.hidden = true;
    const meta = user.user_metadata || {};
    const name = meta.full_name || meta.name || user.email || "Akun";
    const first = name.split(" ")[0];
    const avatar = meta.avatar_url || meta.picture || "";
    const statusCls = snap.syncStatus || "local";
    const statusTitle = snap.syncMessage || (statusCls === "synced" ? "Tersinkron ke cloud" : "Mode lokal");
    slot.innerHTML = `
      <div class="user-pill" title="${esc(user.email || name)} · ${esc(statusTitle)}">
        ${avatar ? `<img class="user-avatar" src="${esc(avatar)}" alt="" referrerpolicy="no-referrer">` : `<span class="user-avatar user-initials">${esc(first.slice(0, 1).toUpperCase())}</span>`}
        <span class="user-meta">
          <span class="user-name">${esc(first)}</span>
          <span class="sync-badge sync-${esc(statusCls)}">${esc(statusCls === "synced" ? "Cloud" : statusCls === "syncing" ? "Simpan…" : statusCls === "schema-missing" ? "Setup DB" : statusCls === "error" ? "Lokal" : "Lokal")}</span>
        </span>
        <button type="button" class="user-out" data-sign-out aria-label="Keluar">Keluar</button>
      </div>`;
  } else {
    slot.innerHTML = `
      <button type="button" class="btn-google compact" data-google-login>
        ${GOOGLE_ICON}
        <span class="g-label">Masuk</span>
      </button>`;
    banner.hidden = bannerDismissed;
  }
}

document.addEventListener("click", e => {
  if (e.target.closest("[data-google-login]")) {
    window.Tracker?.signInWithGoogle();
  } else if (e.target.closest("[data-sign-out]")) {
    window.Tracker?.signOut();
  }
});

$("#auth-banner-dismiss").addEventListener("click", () => {
  bannerDismissed = true;
  try { sessionStorage.setItem("peranatomian-auth-dismissed", "1"); } catch (e) {}
  $("#auth-banner").hidden = true;
});

function refreshDeck() {
  updateProgress();
  window.Flash?.update();
}

$("#chips").addEventListener("click", e => {
  const b = e.target.closest(".chip");
  if (!b) return;
  filter = b.dataset.f;
  $("#chips").querySelectorAll(".chip").forEach(c => c.classList.toggle("on", c === b));
  b.scrollIntoView({ block: "nearest", inline: "center" });
  refreshDeck();
});

let t;
$("#q").addEventListener("input", e => {
  clearTimeout(t);
  t = setTimeout(() => { query = e.target.value.trim(); refreshDeck(); }, 120);
});

// Enter on the search box closes the phone keyboard so results are visible.
$("#q").addEventListener("keydown", e => { if (e.key === "Enter") e.target.blur(); });

/* ---------- session switching ---------- */
function setSession(id, { scroll } = {}) {
  S = SESSIONS.find(s => s.id === id) || SESSIONS[0];
  ({ GROUPS } = S);
  ALL = GROUPS.flatMap(g => g.items.map(i => g.id + "|" + i[0]));
  filter = "semua";
  query = "";
  $("#q").value = "";
  $("#chips").querySelectorAll(".chip").forEach(c => c.classList.toggle("on", c.dataset.f === "semua"));

  $("#kicker").textContent = S.kicker;
  $("#title").textContent = S.title;
  $("#lede").textContent = S.lede;
  document.title = `${S.tab} · ${S.title} · Peranatomian`;
  document.querySelectorAll("#sessions button").forEach(b => {
    const on = b.dataset.s === S.id;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on);
  });

  refreshDeck();

  const url = new URL(location.href);
  url.searchParams.set("sesi", S.id);
  history.replaceState(null, "", url);
  store.set("peranatomian-last-session", S.id);
  if (scroll) window.scrollTo(0, 0);
}

$("#sessions").innerHTML = SESSIONS.map(s => `
  <button type="button" data-s="${esc(s.id)}" aria-pressed="false">
    <b>${esc(s.tab)}</b><span>${esc(s.tabSub)}</span>
  </button>`).join("");
$("#sessions").addEventListener("click", e => {
  const b = e.target.closest("button");
  if (b && b.dataset.s !== S.id) setSession(b.dataset.s, { scroll: true });
});

/* ---------- dark mode ---------- */
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const dark = theme === "dark";
  $("#theme").setAttribute("aria-pressed", dark);
  $(".theme-label").textContent = dark ? "Terang" : "Gelap";
  $("#theme").setAttribute("aria-label", dark ? "Ganti ke mode terang" : "Ganti ke mode gelap");
  $('meta[name="theme-color"]').content = dark ? "#161513" : "#f7f4ee";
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

/* ---------- back to top ---------- */
const topBtn = $("#to-top");
let ticking = false;
window.addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    topBtn.classList.toggle("show", window.scrollY > 900);
    ticking = false;
  });
}, { passive: true });
topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ---------- init session & Supabase tracker ---------- */
{
  const fromUrl = new URLSearchParams(location.search).get("sesi");
  const start = [fromUrl, store.get("peranatomian-last-session")].find(id => id && SESSIONS.some(s => s.id === id));
  setSession(start || SESSIONS[0].id);
}

if (window.Tracker) {
  window.Tracker.subscribe((snap, reason) => {
    renderAuthUI(snap);
    updateStatsUI(snap);
    if (reason === "sync") {
      window.Flash?.update();
    }
  });
  window.Tracker.init();
}
