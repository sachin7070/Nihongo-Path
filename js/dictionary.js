/* ============================================================
   DICTIONARY — searchable kanji / vocabulary / grammar database
   across every level (N5–N1). This is a real, working search
   over the site's own curriculum data — not an external API.
   ============================================================ */
(function(){
  "use strict";
  let activeType = "all";   // all | kanji | vocab | grammar
  let activeLevel = "all";  // all | N5 | N4 | N3 | N2 | N1
  let query = "";

  /** Escape HTML entities to prevent XSS when inserting user input into innerHTML */
  function esc(str){
    const d = document.createElement("div");
    d.appendChild(document.createTextNode(str));
    return d.innerHTML;
  }

  function buildIndex(){
    const index = { kanji: [], vocab: [], grammar: [] };
    LEVEL_ORDER.forEach(lvl => {
      npGetAllKanji(lvl).forEach(k => index.kanji.push({ ...k, level: lvl }));
      npGetAllVocab(lvl).forEach(v => index.vocab.push({ ...v, level: lvl }));
      npGetAllGrammar(lvl).forEach(g => index.grammar.push({ ...g, level: lvl }));
    });
    return index;
  }
  const INDEX = buildIndex();

  function norm(s){ return (s || "").toString().toLowerCase(); }

  function matchKanji(k, q){
    return norm(k.char).includes(q) || norm(k.on).includes(q) || norm(k.kun).includes(q) || norm(k.meaning).includes(q);
  }
  function matchVocab(v, q){
    return norm(v.jp).includes(q) || norm(v.reading).includes(q) || norm(v.meaning).includes(q) || norm(v.example).includes(q);
  }
  function matchGrammar(g, q){
    return norm(g.title).includes(q) || norm(g.pattern).includes(q) || norm(g.meaning).includes(q) || norm(g.example).includes(q);
  }

  function render(){
    const resultsEl = document.getElementById("dictResults");
    const q = norm(query).trim();
    const levelOk = (lvl) => activeLevel === "all" || lvl === activeLevel;

    let kanjiResults = q ? INDEX.kanji.filter(k => levelOk(k.level) && matchKanji(k, q)) : [];
    let vocabResults = q ? INDEX.vocab.filter(v => levelOk(v.level) && matchVocab(v, q)) : [];
    let grammarResults = q ? INDEX.grammar.filter(g => levelOk(g.level) && matchGrammar(g, q)) : [];

    if (activeType === "kanji"){ vocabResults = []; grammarResults = []; }
    if (activeType === "vocab"){ kanjiResults = []; grammarResults = []; }
    if (activeType === "grammar"){ kanjiResults = []; vocabResults = []; }

    const total = kanjiResults.length + vocabResults.length + grammarResults.length;

    if (!q){
      resultsEl.innerHTML = `<div class="card" style="padding:40px; text-align:center;">
        <p class="text-muted">Search across every kanji, vocabulary word, and grammar point in the entire N5–N1 curriculum. Try searching a word in English, Japanese, or romaji — e.g. "water", "食べる", or "tabemasu".</p>
      </div>`;
      return;
    }
    if (total === 0){
      resultsEl.innerHTML = `<div class="card" style="padding:40px; text-align:center;">
        <p class="text-muted">No results for "${esc(query)}". Try a different spelling, or search in English/romaji/Japanese.</p>
      </div>`;
      return;
    }

    let html = `<p class="text-muted mono" style="margin-bottom:18px; font-size:.85rem;">${total} result${total===1?"":"s"} found</p>`;

    if (kanjiResults.length){
      html += `<h3 style="margin:24px 0 14px;">漢字 Kanji (${kanjiResults.length})</h3><div class="grid-4" style="gap:14px;">`;
      html += kanjiResults.slice(0,60).map(k => `
        <div class="card feature-card" style="text-align:center; padding:20px 10px;">
          <span class="${window.NP.chipClass(k.level)}" style="margin-bottom:8px; display:inline-block;">${k.level}</span>
          <div class="jp" style="font-size:2rem; margin:6px 0;">${k.char}</div>
          <p style="font-size:.85rem; font-weight:700; margin-bottom:2px;">${k.meaning}</p>
          <p class="mono text-muted" style="font-size:.72rem;">On: ${k.on} · Kun: ${k.kun}</p>
          <button class="btn btn-ghost btn-sm" style="margin-top:8px;" data-speak="${k.char}">🔊</button>
        </div>`).join("");
      html += `</div>`;
    }
    if (vocabResults.length){
      html += `<h3 style="margin:32px 0 14px;">語彙 Vocabulary (${vocabResults.length})</h3>`;
      html += vocabResults.slice(0,60).map(v => `
        <div class="card lesson-row">
          <span class="${window.NP.chipClass(v.level)}">${v.level}</span>
          <div class="lesson-body">
            <h4>${v.jp} <span class="text-muted mono" style="font-weight:400; font-size:.8rem;">(${v.reading})</span> — ${v.meaning}</h4>
            <p>${v.example} — <em>${v.exampleMeaning}</em></p>
          </div>
          <div class="lesson-meta"><button class="btn btn-ghost btn-sm" data-speak="${v.example}">🔊</button></div>
        </div>`).join("");
    }
    if (grammarResults.length){
      html += `<h3 style="margin:32px 0 14px;">文法 Grammar (${grammarResults.length})</h3>`;
      html += grammarResults.slice(0,60).map(g => `
        <div class="card lesson-row" style="align-items:flex-start;">
          <span class="${window.NP.chipClass(g.level)}">${g.level}</span>
          <div class="lesson-body">
            <h4>${g.title} <span class="text-muted mono" style="font-weight:400; font-size:.78rem;">${g.pattern}</span></h4>
            <p>${g.meaning}</p>
            <p class="mono" style="color:var(--accent); font-size:.85rem;">${g.example}</p>
          </div>
        </div>`).join("");
    }

    resultsEl.innerHTML = html;
    resultsEl.querySelectorAll("[data-speak]").forEach(b => b.addEventListener("click", () => window.NP.speak(b.dataset.speak)));
  }

  document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.getElementById("dictSearch");
    if (!searchInput) return;

    searchInput.addEventListener("input", () => { query = searchInput.value; render(); });

    document.querySelectorAll("#dictTypeTabs button").forEach(btn => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#dictTypeTabs button").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        activeType = btn.dataset.type;
        render();
      });
    });

    const levelPillbar = document.getElementById("dictLevelPills");
    const allLevels = ["all", ...LEVEL_ORDER];
    allLevels.forEach(lvl => {
      const b = document.createElement("button");
      b.className = "pill" + (lvl==="all" ? " active" : "");
      b.textContent = lvl === "all" ? "All levels" : lvl;
      b.addEventListener("click", () => {
        activeLevel = lvl;
        levelPillbar.querySelectorAll(".pill").forEach(p => p.classList.remove("active"));
        b.classList.add("active");
        render();
      });
      levelPillbar.appendChild(b);
    });

    // support ?q= deep links (e.g. from global header search)
    const params = new URLSearchParams(location.search);
    if (params.get("q")){
      query = params.get("q");
      searchInput.value = query;
    }

    render();
    searchInput.focus();
  });
})();
