/* Autentikasi Google via Supabase + sinkronisasi progres SRS & log tracking. */
(function () {
  const SUPABASE_URL = "https://oxacxvsuqwvnxuyztyuw.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_bLMft0LdasmGDbj9kgwA7g_LBbEBsaK";

  const LOCAL_PROGRESS_KEY = "peranatomian-srs-progress-v1";
  const LOCAL_LOGS_KEY = "peranatomian-srs-logs-v1";
  const MAX_LOCAL_LOGS = 2000;

  let client = null;
  let currentUser = null;
  let syncStatus = "local"; // "local" | "syncing" | "synced" | "schema-missing" | "error"
  let syncMessage = "";

  // Map: `${sessionId}::${cardId}` -> normalized SRS card object (+ session_id, card_id, card_type)
  let progressMap = new Map();
  // Array of review log objects
  let reviewLogs = [];

  const listeners = new Set();
  function emit(reason) {
    const snap = getSnapshot();
    listeners.forEach(fn => {
      try { fn(snap, reason); } catch (e) { console.error(e); }
    });
  }

  function keyOf(sessionId, cardId) {
    return `${sessionId}::${cardId}`;
  }

  function loadLocal() {
    progressMap = new Map();
    reviewLogs = [];
    try {
      const raw = JSON.parse(localStorage.getItem(LOCAL_PROGRESS_KEY) || "{}");
      if (raw && typeof raw === "object") {
        Object.entries(raw).forEach(([k, v]) => {
          if (!v || typeof v !== "object") return;
          const norm = window.SRS.normalize(v);
          progressMap.set(k, {
            ...norm,
            session_id: v.session_id || k.split("::")[0] || "",
            card_id: v.card_id || k.slice((v.session_id || k.split("::")[0] || "").length + 2),
            card_type: v.card_type || "basic"
          });
        });
      }
    } catch (e) {}
    try {
      const rawLogs = JSON.parse(localStorage.getItem(LOCAL_LOGS_KEY) || "[]");
      if (Array.isArray(rawLogs)) reviewLogs = rawLogs;
    } catch (e) {}
  }

  function saveLocal() {
    try {
      const obj = {};
      progressMap.forEach((v, k) => { obj[k] = v; });
      localStorage.setItem(LOCAL_PROGRESS_KEY, JSON.stringify(obj));
    } catch (e) {}
    try {
      const trimmed = reviewLogs.length > MAX_LOCAL_LOGS
        ? reviewLogs.slice(reviewLogs.length - MAX_LOCAL_LOGS)
        : reviewLogs;
      localStorage.setItem(LOCAL_LOGS_KEY, JSON.stringify(trimmed));
    } catch (e) {}
  }

  function getProgress(sessionId, cardId) {
    return progressMap.get(keyOf(sessionId, cardId)) || null;
  }

  function isSchemaMissingError(err) {
    if (!err) return false;
    const msg = String(err.message || err.details || "").toLowerCase();
    return err.code === "42P01" || err.code === "PGRST205" || msg.includes("does not exist") || msg.includes("could not find the table");
  }

  function setStatus(status, message = "") {
    syncStatus = status;
    syncMessage = message;
    emit("status");
  }

  async function upsertProfile(user) {
    if (!client || !user) return;
    const meta = user.user_metadata || {};
    const { error } = await client.from("profiles").upsert({
      id: user.id,
      email: user.email || null,
      full_name: meta.full_name || meta.name || null,
      avatar_url: meta.avatar_url || meta.picture || null,
      last_seen_at: new Date().toISOString()
    }, { onConflict: "id" });
    if (error && !isSchemaMissingError(error)) {
      console.warn("Gagal memperbarui profil:", error.message);
    }
  }

  let syncInFlight = null;

  async function syncFromCloud(user) {
    if (!client || !user) return;
    if (syncInFlight) return syncInFlight;
    setStatus("syncing", "Menyinkronkan progres…");

    syncInFlight = (async () => {
    try {
      await upsertProfile(user);

      // 1. Ambil seluruh card_progress milik user
      const { data: remoteCards, error: cardErr } = await client
        .from("card_progress")
        .select("session_id, card_id, card_type, state, step, reps, lapses, interval_days, ease_factor, due_at, last_reviewed_at");

      if (cardErr) {
        if (isSchemaMissingError(cardErr)) {
          setStatus("schema-missing", "Tabel Supabase belum dibuat (jalani supabase/schema.sql)");
          return;
        }
        throw cardErr;
      }

      const toPush = [];
      const remoteKeys = new Set();

      (remoteCards || []).forEach(row => {
        const k = keyOf(row.session_id, row.card_id);
        remoteKeys.add(k);
        const local = progressMap.get(k);
        const remoteNorm = {
          ...window.SRS.normalize(row),
          session_id: row.session_id,
          card_id: row.card_id,
          card_type: row.card_type || "basic"
        };
        const localTs = local && local.last_reviewed_at ? Date.parse(local.last_reviewed_at) : 0;
        const remoteTs = remoteNorm.last_reviewed_at ? Date.parse(remoteNorm.last_reviewed_at) : 0;
        if (!local || remoteTs >= localTs) {
          progressMap.set(k, remoteNorm);
        } else {
          toPush.push(local);
        }
      });

      // Push kartu lokal yang belum ada di cloud
      progressMap.forEach((local, k) => {
        if (!remoteKeys.has(k) && local.last_reviewed_at) {
          toPush.push(local);
        }
      });

      if (toPush.length > 0) {
        const payload = toPush.map(item => ({
          user_id: user.id,
          session_id: item.session_id,
          card_id: item.card_id,
          card_type: item.card_type || "basic",
          state: item.state,
          step: item.step,
          reps: item.reps,
          lapses: item.lapses,
          interval_days: item.interval_days,
          ease_factor: item.ease_factor,
          due_at: item.due_at,
          last_reviewed_at: item.last_reviewed_at,
          updated_at: new Date().toISOString()
        }));
        const { error: pushErr } = await client
          .from("card_progress")
          .upsert(payload, { onConflict: "user_id,session_id,card_id" });
        if (pushErr) console.warn("Gagal push progres lokal:", pushErr.message);
      }

      // 2. Ambil log review 60 hari terakhir untuk tracking streak & retensi
      const since = new Date(Date.now() - 60 * 24 * 60 * 60 * 1000).toISOString();
      const { data: remoteLogs, error: logErr } = await client
        .from("review_logs")
        .select("session_id, card_id, card_type, rating, state_before, state_after, interval_before, interval_after, ease_after, duration_ms, reviewed_at")
        .gte("reviewed_at", since)
        .order("reviewed_at", { ascending: true })
        .limit(2000);

      if (!logErr && Array.isArray(remoteLogs)) {
        const seen = new Set(remoteLogs.map(l => `${l.reviewed_at}|${l.session_id}|${l.card_id}`));
        const merged = remoteLogs.slice();
        reviewLogs.forEach(l => {
          const sig = `${l.reviewed_at}|${l.session_id}|${l.card_id}`;
          if (!seen.has(sig)) merged.push(l);
        });
        merged.sort((a, b) => Date.parse(a.reviewed_at || 0) - Date.parse(b.reviewed_at || 0));
        reviewLogs = merged;
      }

      saveLocal();
      setStatus("synced", "Tersinkron ke cloud");
      emit("sync");
    } catch (err) {
      console.error("Supabase sync error:", err);
      setStatus("error", "Gagal sinkron (disimpan lokal)");
    } finally {
      syncInFlight = null;
    }
    })();
    return syncInFlight;
  }

  async function recordReview({ sessionId, cardId, cardType = "basic", rating, prev, next, durationMs = null }) {
    const k = keyOf(sessionId, cardId);
    const record = {
      ...next,
      session_id: sessionId,
      card_id: cardId,
      card_type: cardType
    };
    progressMap.set(k, record);

    const logEntry = {
      session_id: sessionId,
      card_id: cardId,
      card_type: cardType,
      rating,
      state_before: prev.state,
      state_after: next.state,
      interval_before: prev.interval_days,
      interval_after: next.interval_days,
      ease_after: next.ease_factor,
      duration_ms: Number.isFinite(durationMs) ? Math.min(600000, Math.max(0, Math.round(durationMs))) : null,
      reviewed_at: next.last_reviewed_at
    };
    reviewLogs.push(logEntry);
    saveLocal();
    emit("review");

    if (!client || !currentUser) return;

    setStatus("syncing", "Menyimpan…");
    try {
      const { error: upErr } = await client.from("card_progress").upsert({
        user_id: currentUser.id,
        session_id: sessionId,
        card_id: cardId,
        card_type: cardType,
        state: next.state,
        step: next.step,
        reps: next.reps,
        lapses: next.lapses,
        interval_days: next.interval_days,
        ease_factor: next.ease_factor,
        due_at: next.due_at,
        last_reviewed_at: next.last_reviewed_at,
        updated_at: new Date().toISOString()
      }, { onConflict: "user_id,session_id,card_id" });

      if (upErr) {
        if (isSchemaMissingError(upErr)) {
          setStatus("schema-missing", "Tabel Supabase belum dibuat");
          return;
        }
        throw upErr;
      }

      const { error: logErr } = await client.from("review_logs").insert({
        user_id: currentUser.id,
        ...logEntry
      });
      if (logErr && !isSchemaMissingError(logErr)) {
        console.warn("Gagal menyimpan log review:", logErr.message);
      }

      setStatus("synced", "Tersinkron");
    } catch (err) {
      console.warn("Gagal simpan ke Supabase:", err);
      setStatus("error", "Offline (tersimpan lokal)");
    }
  }

  async function signInWithGoogle() {
    if (!client) {
      alert("Supabase SDK belum termuat. Periksa koneksi internetmu lalu muat ulang halaman.");
      return;
    }
    const redirectTo = window.location.origin + window.location.pathname;
    const { error } = await client.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo,
        queryParams: { prompt: "select_account" }
      }
    });
    if (error) {
      console.error("Google sign-in error:", error);
      alert("Gagal masuk dengan Google: " + error.message);
    }
  }

  let historyLoadedScope = "60d"; // "60d" | "1y" | "all"
  let historyInFlight = null;

  async function loadHistoryForStats(scope = "1y") {
    if (!client || !currentUser) return reviewLogs.slice();
    const wantAll = scope === "all";
    if (historyLoadedScope === "all" || (!wantAll && historyLoadedScope === "1y")) {
      return reviewLogs.slice();
    }
    if (historyInFlight) return historyInFlight;

    historyInFlight = (async () => {
      try {
        const pageSize = 1000;
        const maxRows = 10000;
        const since = wantAll ? null : new Date(Date.now() - 366 * 24 * 60 * 60 * 1000).toISOString();
        const fetched = [];
        for (let offset = 0; offset < maxRows; offset += pageSize) {
          let q = client
            .from("review_logs")
            .select("session_id, card_id, card_type, rating, state_before, state_after, interval_before, interval_after, ease_after, duration_ms, reviewed_at")
            .order("reviewed_at", { ascending: false })
            .range(offset, offset + pageSize - 1);
          if (since) q = q.gte("reviewed_at", since);
          const { data, error } = await q;
          if (error) {
            if (!isSchemaMissingError(error)) console.warn("Gagal memuat riwayat statistik:", error.message);
            break;
          }
          if (!Array.isArray(data) || data.length === 0) break;
          fetched.push(...data);
          if (data.length < pageSize) break;
        }
        if (fetched.length > 0) {
          const seen = new Set(fetched.map(l => `${l.reviewed_at}|${l.session_id}|${l.card_id}`));
          const merged = fetched.slice();
          reviewLogs.forEach(l => {
            const sig = `${l.reviewed_at}|${l.session_id}|${l.card_id}`;
            if (!seen.has(sig)) merged.push(l);
          });
          merged.sort((a, b) => Date.parse(a.reviewed_at || 0) - Date.parse(b.reviewed_at || 0));
          reviewLogs = merged;
          historyLoadedScope = wantAll ? "all" : "1y";
          emit("history");
        } else {
          historyLoadedScope = wantAll ? "all" : "1y";
        }
      } catch (err) {
        console.warn("Error memuat riwayat statistik:", err);
      } finally {
        historyInFlight = null;
      }
      return reviewLogs.slice();
    })();
    return historyInFlight;
  }

  function getAllProgress() {
    return Array.from(progressMap.values());
  }

  function getAllLogs() {
    return reviewLogs.slice();
  }

  async function signOut() {
    if (!client) return;
    await client.auth.signOut();
    currentUser = null;
    historyLoadedScope = "60d";
    setStatus("local", "Mode lokal");
    emit("auth");
  }

  function getStats() {
    return window.SRS.computeStats(reviewLogs);
  }

  function getSnapshot() {
    return {
      user: currentUser,
      syncStatus,
      syncMessage,
      stats: getStats()
    };
  }

  function subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  }

  async function init() {
    loadLocal();
    if (!window.supabase || typeof window.supabase.createClient !== "function") {
      setStatus("local", "Mode lokal");
      emit("init");
      return;
    }

    client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    });

    client.auth.onAuthStateChange((event, session) => {
      const nextUser = session && session.user ? session.user : null;
      const changed = (nextUser && nextUser.id) !== (currentUser && currentUser.id);
      currentUser = nextUser;
      if (nextUser) {
        if (changed) historyLoadedScope = "60d";
        if (changed || event === "SIGNED_IN" || event === "INITIAL_SESSION") {
          syncFromCloud(nextUser);
        }
      } else {
        historyLoadedScope = "60d";
        setStatus("local", "Mode lokal");
      }
      emit("auth");
    });

    const { data } = await client.auth.getSession();
    if (data && data.session && data.session.user) {
      currentUser = data.session.user;
      await syncFromCloud(currentUser);
    } else {
      setStatus("local", "Mode lokal");
    }
    emit("init");
  }

  window.Tracker = {
    init,
    subscribe,
    getSnapshot,
    getProgress,
    getAllProgress,
    getAllLogs,
    loadHistoryForStats,
    getStats,
    recordReview,
    signInWithGoogle,
    signOut
  };
})();
