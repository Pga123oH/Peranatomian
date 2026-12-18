/* Latar belakang ASCII halus untuk halaman utama dan simulasi.
   Mengikuti panduan performa unslop (references/effects.md):
   - DPR dibatasi maksimal 2
   - Maksimal 6 frame per detik, berhenti saat tersembunyi atau prefers-reduced-motion
   - Hanya mengubah sebagian kecil sel tiap langkah agar tetap ringan dan tenang. */
(function () {
  const canvas = document.getElementById("ascii-bg");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const CHARS = " .·:-+/\\";
  const CELL = 18;
  const FPS = 6;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  let width = 0;
  let height = 0;
  let cols = 0;
  let rows = 0;
  let seeds = [];
  let inkColor = "rgba(5, 18, 48, 0.08)";
  let tealColor = "rgba(0, 151, 141, 0.18)";
  let accentColor = "rgba(235, 83, 36, 0.17)";
  let active = true;
  let rafId = 0;
  let lastDraw = 0;
  let step = 0;

  function readColors() {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    inkColor = dark ? "rgba(241, 243, 247, 0.09)" : "rgba(5, 18, 48, 0.08)";
    tealColor = dark ? "rgba(0, 151, 141, 0.24)" : "rgba(0, 151, 141, 0.18)";
    accentColor = dark ? "rgba(235, 83, 36, 0.22)" : "rgba(235, 83, 36, 0.17)";
  }

  function resize() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    width = canvas.clientWidth || window.innerWidth;
    height = canvas.clientHeight || Math.round(window.innerHeight * 0.45);
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cols = Math.ceil(width / CELL);
    rows = Math.ceil(height / CELL);
    seeds = new Float32Array(cols * rows);
    for (let i = 0; i < seeds.length; i++) seeds[i] = Math.random();
    draw(step);
  }

  // Medan gelombang halus menyerupai kontur atlas anatomi (terpusat lembut di sisi kanan atas).
  function densityAt(x, y, t) {
    const nx = x / Math.max(1, cols);
    const ny = y / Math.max(1, rows);
    const cx = 0.72;
    const cy = 0.36;
    const dx = (nx - cx) * 1.45;
    const dy = (ny - cy) * 1.1;
    const dist = Math.hypot(dx, dy);
    const envelope = Math.max(0, 1 - dist * 1.18);
    if (envelope <= 0.02) return 0;

    // Garis kontur konsentris + lengkung melintang (seperti potongan sagital/toraks samar)
    const ribs = Math.sin(ny * 26 + Math.cos(nx * 9 + t * 0.08) * 1.8) * 0.5 + 0.5;
    const rings = Math.sin(dist * 22 - t * 0.05) * 0.5 + 0.5;
    const raw = (ribs * 0.55 + rings * 0.45) * envelope;
    // Redupkan tepi bawah supaya menyatu mulus ke daftar akordeon
    const fadeBottom = Math.min(1, Math.max(0, (1 - ny) * 2.2));
    return raw * fadeBottom;
  }

  function draw(t) {
    if (!cols || !rows) return;
    ctx.clearRect(0, 0, width, height);
    ctx.font = '400 12px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    for (let y = 0; y < rows; y++) {
      const py = y * CELL + CELL * 0.5;
      for (let x = 0; x < cols; x++) {
        const d = densityAt(x, y, t);
        if (d < 0.14) continue;
        const seed = seeds[y * cols + x];
        const flicker = Math.sin(seed * 412 + t * 0.4) > 0.96 ? 1 : 0;
        const idx = Math.min(CHARS.length - 1, Math.floor(d * CHARS.length) + flicker);
        const ch = CHARS[idx];
        if (!ch || ch === " ") continue;
        if (d > 0.74 && seed > 0.6) ctx.fillStyle = accentColor;
        else if (d > 0.52 && seed > 0.45) ctx.fillStyle = tealColor;
        else ctx.fillStyle = inkColor;
        ctx.fillText(ch, x * CELL + CELL * 0.5, py);
      }
    }
  }

  function loop(now) {
    rafId = requestAnimationFrame(loop);
    if (!active || document.hidden || reduceMotion.matches) return;
    if (now - lastDraw < 1000 / FPS) return;
    lastDraw = now;
    step += 1;
    draw(step);
  }

  function setActive(next) {
    active = Boolean(next);
    canvas.hidden = !active;
    if (active) {
      readColors();
      resize();
    }
  }

  const mo = new MutationObserver(() => {
    readColors();
    if (active) draw(step);
  });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  let resizeTimer = 0;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { if (active) resize(); }, 140);
  });

  readColors();
  resize();
  rafId = requestAnimationFrame(loop);

  window.AsciiBg = { setActive, redraw: () => { readColors(); if (active) draw(step); } };
})();
