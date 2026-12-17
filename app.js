/* Logika halaman flashcard: pilih sesi, mode gelap, pencarian, filter, progres.
   Data tiap sesi ada di folder data/ (sesi1.js, sesi2.js, ...). */

const STATUS = { terlihat: "Terlihat", sulit: "Sulit", tidak: "Tidak terlihat", belum: "Belum jelas" };
const SESSIONS = (window.SESSIONS || []).slice().sort((a, b) => a.id.localeCompare(b.id, undefined, { numeric: true }));

/* ---------- helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const slideTxt = sl => (sl === "—" ? "Tanpa slide" : `Slide ${esc(sl)}`);
const meta = (sl, w) => `<div class="meta"><span>${slideTxt(sl)}</span><span class="mono">${esc(w)}</span></div>`;
const tentirOf = (g, n) => (S.TENTIR && S.TENTIR[g.id + "|" + n]) || null;
const norm = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

let S; // current session
let GROUPS, ALL;
let done = new Set();
const save = () => { try { localStorage.setItem(S.storageKey, JSON.stringify([...done])); } catch (e) {} };
const store = {
  get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
};

/* ---------- filter & search (shared with flashcards.js) ---------- */
let filter = "semua";
let query = "";

function matches(g, item) {
  const [n, st, d] = item;
  const id = g.id + "|" + n;
  if (filter === "sisa" && done.has(id)) return false;
  if (!["semua", "sisa"].includes(filter) && st !== filter) return false;
  const q = norm(query);
  return !q || norm(n + " " + d + " " + ((tentirOf(g, n) || [])[1] || "")).includes(q);
}

function updateProgress() {
  const n = ALL.filter(id => done.has(id)).length;
  $("#bar-fill").style.transform = `scaleX(${ALL.length ? n / ALL.length : 0})`;
  $("#progress-text").textContent = `${n}/${ALL.length} dikuasai`;
}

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
  try { done = new Set(JSON.parse(store.get(S.storageKey) || "[]")); } catch (e) { done = new Set(); }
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

{
  const fromUrl = new URLSearchParams(location.search).get("sesi");
  const start = [fromUrl, store.get("peranatomian-last-session")].find(id => id && SESSIONS.some(s => s.id === id));
  setSession(start || SESSIONS[0].id);
}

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
