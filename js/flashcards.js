/* ============================================================
   FLASHCARDS — real spaced-repetition scheduling (simplified SM-2)
   Each card tracks: interval (days until next review), ease factor,
   and a due date. Grading "Again" resets the interval; "Good" grows
   it by the ease factor; "Easy" grows it faster and raises ease.
   The deck for a study session prioritizes new + due cards, not a
   flat shuffle of everything — this is what makes it real SRS
   rather than just a flip-through.
   ============================================================ */
(function(){
  "use strict";
  let level = "N5";
  let pool = [];   // all cards for the level
  let queue = [];  // today's study queue (new + due), built from pool
  let idx = 0;

  const DAY_MS = 86400000;
  function todayISO(){ return new Date().toISOString().slice(0,10); }
  function addDays(iso, days){ const d = new Date(iso+"T00:00:00"); d.setDate(d.getDate()+Math.round(days)); return d.toISOString().slice(0,10); }

  function buildPool(){
    const kanjiCards = npGetAllKanji(level).map((k,i) => ({
      id: `${level}-${k.lessonId}-k-${i}`, front:k.char, reading:(k.kun!=="—"?k.kun:k.on), back:k.meaning, example:`On: ${k.on}  Kun: ${k.kun}`
    }));
    const vocabCards = npGetAllVocab(level).map((v,i) => ({
      id: `${level}-${v.lessonId}-v-${i}`, front:v.jp, reading:v.reading, back:v.meaning, example:v.example
    }));
    pool = kanjiCards.concat(vocabCards);
  }

  function getAllStats(){
    const user = window.NPAuth && window.NPAuth.getCurrentUser();
    return user ? user.progress.flashcardStats : {};
  }
  function getStats(id){
    const stats = getAllStats();
    return stats[id] || { seen:0, streak:0, interval:0, ease:2.5, due: todayISO() };
  }

  function buildQueue(){
    const stats = getAllStats();
    const today = todayISO();
    // A card qualifies for today's session if it's brand new, or its due date has arrived.
    const due = pool.filter(c => {
      const s = stats[c.id];
      return !s || s.due <= today;
    });
    queue = window.NP.shuffle(due);
    idx = 0;
  }

  function gradeCard(id, grade){
    if (!window.NPAuth || !window.NPAuth.getCurrentUser()) return;
    window.NPAuth.updateProgress(p => {
      const s = p.flashcardStats[id] || { seen:0, streak:0, interval:0, ease:2.5, due: todayISO() };
      s.seen++;
      if (grade === "again"){
        s.streak = 0;
        s.interval = 0; // due again today/very soon
        s.ease = Math.max(1.3, s.ease - 0.2);
      } else if (grade === "good"){
        s.streak = Math.min(s.streak+1, 99);
        s.interval = s.interval === 0 ? 1 : Math.round(s.interval * s.ease);
      } else { // easy
        s.streak = Math.min(s.streak+2, 99);
        s.interval = s.interval === 0 ? 3 : Math.round(s.interval * s.ease * 1.3);
        s.ease = s.ease + 0.15;
      }
      s.due = addDays(todayISO(), s.interval);
      p.flashcardStats[id] = s;
    });
    window.NPAuth.logActivity(grade==="again"?1:grade==="good"?4:6, 1);
  }

  function masteredCount(){
    const stats = getAllStats();
    return pool.filter(c => stats[c.id] && stats[c.id].streak >= 3).length;
  }
  function dueTomorrowOrLaterCount(){
    const stats = getAllStats();
    const today = todayISO();
    return pool.filter(c => stats[c.id] && stats[c.id].due > today).length;
  }

  function renderCard(){
    const stage = document.getElementById("flashStage");
    const progText = document.getElementById("deckProgressText");
    if (idx >= queue.length){
      const scheduled = dueTomorrowOrLaterCount();
      const mastered = masteredCount();
      stage.innerHTML = `<div class="card" style="padding:50px; text-align:center;">
        <h3>🎉 All caught up!</h3>
        <p class="text-muted">You've reviewed every ${queue.length ? "" : "due "}card in today's queue for ${level}.</p>
        <p class="text-muted mono" style="margin-top:10px;">${mastered} mastered (3+ streak) · ${scheduled} scheduled for later review</p>
        <div class="flex gap-12" style="justify-content:center; margin-top:20px;">
          <button class="btn btn-ghost" id="reviewAnywayBtn">Review anyway (ignore schedule)</button>
          <button class="btn btn-primary" id="restartDeck">Refresh queue</button>
        </div>
      </div>`;
      document.getElementById("restartDeck").addEventListener("click", () => { buildQueue(); renderCard(); });
      document.getElementById("reviewAnywayBtn").addEventListener("click", () => { queue = window.NP.shuffle(pool.slice()); idx = 0; renderCard(); });
      progText.textContent = queue.length ? `${queue.length} / ${queue.length} reviewed` : `0 due right now`;
      return;
    }
    const c = queue[idx];
    const s = getStats(c.id);
    progText.textContent = `${idx} / ${queue.length} due today · streak ${s.streak}`;
    stage.innerHTML = `
      <div class="flashcard" id="cardEl">
        <div class="flashcard-inner">
          <div class="flash-face front">
            <div class="jp-big">${c.front}</div>
            <div class="reading mono">${c.reading}</div>
            <span class="flash-hint">Tap to flip</span>
          </div>
          <div class="flash-face back">
            <div class="meaning">${c.back}</div>
            <div class="example">${c.example}</div>
            <span class="flash-hint">Tap to flip back</span>
          </div>
        </div>
      </div>
      <div class="flash-controls">
        <button class="grade-again" id="gAgain">Again <span class="mono" style="font-size:.68rem;opacity:.7;">(today)</span></button>
        <button id="playSound" aria-label="Play audio">🔊</button>
        <button class="grade-good" id="gGood">Good <span class="mono" style="font-size:.68rem;opacity:.7;">(${s.interval===0?1:Math.round(s.interval*s.ease)}d)</span></button>
        <button class="grade-easy" id="gEasy">Easy <span class="mono" style="font-size:.68rem;opacity:.7;">(${s.interval===0?3:Math.round(s.interval*s.ease*1.3)}d)</span></button>
      </div>
    `;
    const cardEl = document.getElementById("cardEl");
    cardEl.addEventListener("click", () => cardEl.classList.toggle("flipped"));
    document.getElementById("playSound").addEventListener("click", (e) => { e.stopPropagation(); window.NP.speak(c.front); });
    ["gAgain","gGood","gEasy"].forEach((btnId, i) => {
      document.getElementById(btnId).addEventListener("click", (e) => {
        e.stopPropagation();
        gradeCard(c.id, ["again","good","easy"][i]);
        idx++;
        renderCard();
      });
    });
    // Keyboard shortcuts: Space/Enter = flip, 1 = Again, 2 = Good, 3 = Easy
    const keyHandler = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.code === "Space" || e.key === "Enter"){ e.preventDefault(); cardEl.classList.toggle("flipped"); }
      else if (e.key === "1") document.getElementById("gAgain").click();
      else if (e.key === "2") document.getElementById("gGood").click();
      else if (e.key === "3") document.getElementById("gEasy").click();
    };
    document.removeEventListener("keydown", window.__npFlashKeyHandler || (()=>{}));
    window.__npFlashKeyHandler = keyHandler;
    document.addEventListener("keydown", keyHandler);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const pillbar = document.getElementById("flashPills");
    if (!pillbar) return;
    LEVEL_ORDER.forEach(lvl => {
      const b = document.createElement("button");
      b.className = "pill" + (lvl===level?" active":"");
      b.textContent = lvl;
      b.addEventListener("click", () => { level = lvl; pillbar.querySelectorAll(".pill").forEach(p=>p.classList.remove("active")); b.classList.add("active"); buildPool(); buildQueue(); renderCard(); });
      pillbar.appendChild(b);
    });
    const hashLvl = location.hash.replace("#","");
    if (LEVEL_ORDER.includes(hashLvl)){
      level = hashLvl;
      pillbar.querySelectorAll(".pill").forEach(p => p.classList.toggle("active", p.textContent===hashLvl));
    }
    buildPool();
    buildQueue();
    renderCard();
  });
})();
