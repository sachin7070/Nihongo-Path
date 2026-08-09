/* ============================================================
   NIHONGO PATH — global site behavior
   ============================================================ */
(function(){
  "use strict";

  /* ---------- PWA: register service worker for offline support ---------- */
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")){
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("sw.js").catch(() => { /* offline support unavailable in this context (e.g. file://) */ });
    });
  }

  /* ---------- Theme (light/dark) ---------- */
  const THEME_KEY = "np_theme";
  function safeStorageGet(key){ try { return localStorage.getItem(key); } catch(e){ return null; } }
  function safeStorageSet(key, val){ try { localStorage.setItem(key, val); } catch(e){ /* ignore */ } }
  function applyTheme(theme){
    document.documentElement.setAttribute("data-theme", theme);
    safeStorageSet(THEME_KEY, theme);
  }
  function initTheme(){
    try {
      const saved = safeStorageGet(THEME_KEY);
      const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
      applyTheme(saved || (prefersDark ? "dark" : "light"));
    } catch(e){
      document.documentElement.setAttribute("data-theme", "light");
    }
  }
  initTheme();

  document.addEventListener("DOMContentLoaded", () => {
    try {
      const toggle = document.getElementById("themeToggle");
      if (toggle){
        toggle.addEventListener("click", () => {
          const cur = document.documentElement.getAttribute("data-theme");
          applyTheme(cur === "dark" ? "light" : "dark");
        });
      }
    } catch(e){ console.error("theme toggle setup failed", e); }

    try {
      /* ---------- Mobile nav ---------- */
      const navToggle = document.getElementById("navToggle");
      const navLinks = document.getElementById("navLinks");
      if (navToggle && navLinks){
        navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
        navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));
      }

      /* ---------- Highlight active nav link ---------- */
      const path = location.pathname.split("/").pop() || "index.html";
      document.querySelectorAll(".nav-links a").forEach(a => {
        if (a.getAttribute("href") === path) a.classList.add("active");
      });
    } catch(e){ console.error("nav setup failed", e); }

    try {
      /* ---------- Sakura petal field ---------- */
      const field = document.querySelector(".petal-field");
      if (field){
        const count = window.innerWidth < 700 ? 10 : 18;
        for (let i=0;i<count;i++){
          const p = document.createElement("div");
          p.className = "petal";
          const size = 8 + Math.random()*10;
          p.style.width = size+"px";
          p.style.height = size+"px";
          p.style.left = Math.random()*100+"%";
          p.style.animationDuration = (9 + Math.random()*10)+"s, " + (3+Math.random()*3)+"s";
          p.style.animationDelay = (Math.random()*-18)+"s, " + (Math.random()*-4)+"s";
          field.appendChild(p);
        }
      }
    } catch(e){ console.error("petal field setup failed", e); }

    try {
      /* ---------- Scroll reveal ---------- */
      const revealEls = document.querySelectorAll(".reveal");
      if ("IntersectionObserver" in window && revealEls.length){
        const io = new IntersectionObserver((entries) => {
          entries.forEach(e => { if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } });
        }, { threshold: 0.12 });
        revealEls.forEach(el => io.observe(el));
      } else {
        revealEls.forEach(el => el.classList.add("in"));
      }
    } catch(e){ console.error("scroll reveal setup failed", e); }

    try {
      /* ---------- Auth-aware nav (login/dashboard swap) ---------- */
      if (window.NPAuth){
        const user = window.NPAuth.getCurrentUser();
        const authSlot = document.getElementById("authSlot");
        if (authSlot){
          if (user){
            authSlot.innerHTML = `<a href="dashboard.html" class="btn btn-primary btn-sm">Dashboard</a>`;
          } else {
            authSlot.innerHTML = `<a href="login.html" class="btn btn-ghost btn-sm">Log in</a><a href="signup.html" class="btn btn-primary btn-sm">Start free</a>`;
          }
        }
      }
    } catch(e){ console.error("auth nav setup failed", e); }
  });

  /* ---------- Shared helpers exposed globally ---------- */
  window.NP = {
    /** Speak Japanese text aloud using the browser's speech synthesis (used for listening/pronunciation) */
    speak(text, lang, rate){
      if (!("speechSynthesis" in window)) return false;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = lang || "ja-JP";
      u.rate = rate || 0.92;
      const voices = window.speechSynthesis.getVoices();
      const jp = voices.find(v => v.lang && v.lang.startsWith("ja"));
      if (jp) u.voice = jp;
      window.speechSynthesis.speak(u);
      return true;
    },
    shuffle(arr){
      const a = arr.slice();
      for (let i=a.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; }
      return a;
    },
    chipClass(level){ return "chip chip-" + level.toLowerCase(); },
    /** Deterministic "of the day" pick — same item all day for everyone, changes daily, no server needed. */
    ofTheDay(list, salt){
      if (!list || !list.length) return null;
      const dayNum = Math.floor(Date.now() / 86400000);
      let seed = dayNum + (salt ? salt.split("").reduce((a,c)=>a+c.charCodeAt(0),0) : 0);
      return list[seed % list.length];
    },
    /** Returns { kanji, vocab } for today, pulled from the whole N5–N1 curriculum. */
    getDailyPicks(){
      if (typeof NIHONGO_DATA === "undefined" || typeof LEVEL_ORDER === "undefined") return null;
      const allKanji = LEVEL_ORDER.flatMap(lvl => npGetAllKanji(lvl).map(k => ({...k, level: lvl})));
      const allVocab = LEVEL_ORDER.flatMap(lvl => npGetAllVocab(lvl).map(v => ({...v, level: lvl})));
      return {
        kanji: window.NP.ofTheDay(allKanji, "kanji"),
        vocab: window.NP.ofTheDay(allVocab, "vocab")
      };
    }
  };
})();
