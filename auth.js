/* ============================================================
   NIHONGO PATH — authentication (client-side simulation)
   NOTE: This demo stores accounts in the browser's localStorage
   so the whole site works fully offline / without a server.
   Swap `NPAuth` internals for real API calls to add a backend.

   Two defensive layers, both important for real-world reliability:
   1. Every localStorage call is wrapped in try/catch. If storage is
      blocked or unavailable (private browsing, sandboxed preview,
      strict browser settings), the site degrades to "no user"
      instead of throwing and blanking the whole page.
   2. Any progress object loaded from storage is passed through
      migrateProgress(), which fills in any fields missing from an
      older version of this app's schema. This means a returning
      user's saved account from a previous version of the site
      never crashes newer code that expects newer fields.
   ============================================================ */
(function(){
  "use strict";
  const USERS_KEY = "np_users";
  const SESSION_KEY = "np_session";

  function safeGet(key){ try { return localStorage.getItem(key); } catch(e){ return null; } }
  function safeSet(key, val){ try { localStorage.setItem(key, val); return true; } catch(e){ return false; } }
  function safeRemove(key){ try { localStorage.removeItem(key); } catch(e){ /* ignore */ } }

  function getUsers(){
    try { return JSON.parse(safeGet(USERS_KEY) || "{}"); }
    catch(e){ return {}; }
  }
  function saveUsers(u){ safeSet(USERS_KEY, JSON.stringify(u)); }

  // simple non-cryptographic hash — fine for a client-only demo, not real security
  function hash(str){
    let h = 0;
    for (let i=0;i<str.length;i++){ h = (h<<5) - h + str.charCodeAt(i); h |= 0; }
    return String(h);
  }

  function defaultProgress(){
    return {
      xp: 0, streak: 0, lastStudyDate: null,
      level: "N5",
      completedLessons: [],   // array of lesson ids, e.g. "n5-l1"
      flashcardStats: {},     // cardId -> { seen, streak, interval, ease, due }
      quizHistory: [],        // { level, mode, score, total, date }
      studyLog: {},           // date -> minutes
      bookmarkedLessons: [],  // array of lesson ids
      notes: {},              // lessonId -> free-text note
      joined: new Date().toISOString()
    };
  }

  // Ensures any previously-saved progress object (from an older version of
  // this app) is upgraded to the current shape, so new code never crashes
  // on a missing field. Safe to call repeatedly; only fills in what's missing.
  function migrateProgress(progress){
    const defaults = defaultProgress();
    const merged = Object.assign({}, defaults, progress || {});
    if (!Array.isArray(merged.completedLessons)) merged.completedLessons = [];
    if (typeof merged.flashcardStats !== "object" || merged.flashcardStats === null) merged.flashcardStats = {};
    if (!Array.isArray(merged.quizHistory)) merged.quizHistory = [];
    if (typeof merged.studyLog !== "object" || merged.studyLog === null) merged.studyLog = {};
    if (!Array.isArray(merged.bookmarkedLessons)) merged.bookmarkedLessons = [];
    if (typeof merged.notes !== "object" || merged.notes === null) merged.notes = {};
    if (typeof merged.xp !== "number") merged.xp = 0;
    if (typeof merged.streak !== "number") merged.streak = 0;
    if (typeof merged.level !== "string") merged.level = "N5";
    return merged;
  }

  /** Reads a user record and guarantees its .progress is migrated + saved back. */
  function getMigratedUser(users, key){
    const u = users[key];
    if (!u) return null;
    const migrated = migrateProgress(u.progress);
    if (JSON.stringify(migrated) !== JSON.stringify(u.progress)){
      u.progress = migrated;
      users[key] = u;
      saveUsers(users);
    }
    return u;
  }

  const NPAuth = {
    signup(name, email, password, targetLevel){
      try {
        const users = getUsers();
        const key = email.trim().toLowerCase();
        if (!key || !password) return { ok:false, error:"Please fill in all fields." };
        if (users[key]) return { ok:false, error:"An account with this email already exists." };
        users[key] = {
          name: name.trim() || email.split("@")[0],
          email: key,
          passHash: hash(password),
          progress: Object.assign(defaultProgress(), { level: targetLevel || "N5" })
        };
        saveUsers(users);
        safeSet(SESSION_KEY, key);
        return { ok:true };
      } catch(e){
        return { ok:false, error:"Couldn't create an account in this browser (storage may be restricted)." };
      }
    },
    login(email, password){
      try {
        const users = getUsers();
        const key = email.trim().toLowerCase();
        const u = users[key];
        if (!u || u.passHash !== hash(password)) return { ok:false, error:"Incorrect email or password." };
        safeSet(SESSION_KEY, key);
        return { ok:true };
      } catch(e){
        return { ok:false, error:"Couldn't log in in this browser (storage may be restricted)." };
      }
    },
    logout(){ safeRemove(SESSION_KEY); },
    getCurrentUser(){
      try {
        const key = safeGet(SESSION_KEY);
        if (!key) return null;
        const users = getUsers();
        return getMigratedUser(users, key);
      } catch(e){
        return null;
      }
    },
    updateProgress(mutator){
      try {
        const key = safeGet(SESSION_KEY);
        if (!key) return null;
        const users = getUsers();
        const user = getMigratedUser(users, key);
        if (!user) return null;
        mutator(user.progress);
        saveUsers(users);
        return user.progress;
      } catch(e){
        return null;
      }
    },
    /** Records study activity today: bumps xp, streak, and the study heat-log */
    logActivity(xpGain, minutes){
      return this.updateProgress(p => {
        const today = new Date().toISOString().slice(0,10);
        p.xp += xpGain || 0;
        p.studyLog[today] = (p.studyLog[today] || 0) + (minutes || 1);
        if (p.lastStudyDate !== today){
          const y = new Date(Date.now() - 86400000).toISOString().slice(0,10);
          p.streak = p.lastStudyDate === y ? p.streak + 1 : 1;
          p.lastStudyDate = today;
        }
      });
    }
  };

  window.NPAuth = NPAuth;

  /* ---------- Guard dashboard-only pages ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    try {
      if (document.body.hasAttribute("data-requires-auth") && !NPAuth.getCurrentUser()){
        location.href = "login.html?next=" + encodeURIComponent(location.pathname.split("/").pop());
      }
    } catch(e){ /* if storage is unavailable, don't block the page from loading */ }
    const logoutBtns = document.querySelectorAll("[data-logout]");
    logoutBtns.forEach(b => b.addEventListener("click", (e) => { e.preventDefault(); NPAuth.logout(); location.href="index.html"; }));
  });
})();
