/* ============================================================
   GAMES — Kana Flash Match & Kana Typing Race
   Both pull character data directly from the Hiragana/Katakana
   lessons already in the curriculum, so the games always stay in
   sync with the course content.
   ============================================================ */
(function(){
  "use strict";

  function getCharSet(scriptName){
    const lesson = NIHONGO_DATA.N5.lessons.find(l => l.id === (scriptName === "hiragana" ? "n5-l0-hiragana" : "n5-l0-katakana"));
    return lesson ? lesson.kanji.map(k => ({ char: k.char, romaji: k.kun })) : [];
  }

  /* ---------------- Game 1: Flash Match ---------------- */
  const flashState = { chars: [], idx: 0, score: 0, streak: 0, best: 0, timeLeft: 60, timer: null, playing: false, scriptName: "hiragana" };

  function getHighScore(gameId){
    try { return parseInt(localStorage.getItem("np_game_" + gameId) || "0", 10); } catch(e){ return 0; }
  }
  function setHighScore(gameId, score){
    try {
      const cur = getHighScore(gameId);
      if (score > cur) localStorage.setItem("np_game_" + gameId, String(score));
    } catch(e){ /* ignore */ }
  }

  function startFlashMatch(scriptName){
    flashState.scriptName = scriptName;
    flashState.chars = window.NP.shuffle(getCharSet(scriptName));
    flashState.idx = 0; flashState.score = 0; flashState.streak = 0; flashState.timeLeft = 60; flashState.playing = true;
    clearInterval(flashState.timer);
    flashState.timer = setInterval(() => {
      flashState.timeLeft--;
      if (flashState.timeLeft <= 0){ endFlashMatch(); return; }
      renderFlashHUD();
    }, 1000);
    renderFlashRound();
  }

  function renderFlashHUD(){
    const hud = document.getElementById("flashHUD");
    if (hud) hud.textContent = `⏱ ${flashState.timeLeft}s · Score: ${flashState.score} · Streak: ${flashState.streak}`;
  }

  function renderFlashRound(){
    const area = document.getElementById("gameArea");
    if (flashState.idx >= flashState.chars.length) flashState.chars = flashState.chars.concat(window.NP.shuffle(getCharSet(flashState.scriptName)));
    const current = flashState.chars[flashState.idx];
    const wrongPool = getCharSet(flashState.scriptName).filter(c => c.romaji !== current.romaji);
    const wrongs = window.NP.shuffle(wrongPool).slice(0,3);
    const options = window.NP.shuffle([current, ...wrongs]);

    area.innerHTML = `
      <div class="text-center" style="padding:10px 0 30px;">
        <p class="mono" id="flashHUD" style="color:var(--accent); font-weight:700; margin-bottom:20px;"></p>
        <div class="jp-big" style="font-size:5rem; margin-bottom:30px;">${current.char}</div>
        <div class="grid-4" style="max-width:520px; margin:0 auto; gap:12px;">
          ${options.map(o => `<button class="btn btn-ghost" data-romaji="${o.romaji}" style="font-size:1.1rem; padding:16px;">${o.romaji}</button>`).join("")}
        </div>
      </div>
    `;
    renderFlashHUD();
    area.querySelectorAll("[data-romaji]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!flashState.playing) return;
        const correct = btn.dataset.romaji === current.romaji;
        area.querySelectorAll("[data-romaji]").forEach(b => { b.disabled = true; if (b.dataset.romaji === current.romaji) b.style.borderColor = "#3a8a5c"; });
        if (correct){ flashState.score += 10 + flashState.streak; flashState.streak++; }
        else { flashState.streak = 0; btn.style.borderColor = "#c14b3a"; }
        setTimeout(() => { flashState.idx++; renderFlashRound(); }, 350);
      });
    });
  }

  function endFlashMatch(){
    clearInterval(flashState.timer);
    flashState.playing = false;
    setHighScore("flashmatch_"+flashState.scriptName, flashState.score);
    const area = document.getElementById("gameArea");
    area.innerHTML = `
      <div class="card text-center" style="padding:50px 30px;">
        <h3>⏱ Time's up!</h3>
        <p style="font-size:2rem; font-weight:700; color:var(--accent); margin:14px 0;">${flashState.score} points</p>
        <p class="text-muted">Best streak this round: ${flashState.streak} · High score: ${getHighScore("flashmatch_"+flashState.scriptName)}</p>
        <button class="btn btn-primary" id="playAgainFlash" style="margin-top:20px;">Play again</button>
      </div>
    `;
    document.getElementById("playAgainFlash").addEventListener("click", () => startFlashMatch(flashState.scriptName));
    if (window.NPAuth && window.NPAuth.getCurrentUser()) window.NPAuth.logActivity(Math.round(flashState.score/10), 2);
  }

  /* ---------------- Game 2: Typing Race ---------------- */
  const typeState = { chars: [], idx: 0, score: 0, wrong: 0, timeLeft: 60, timer: null, playing: false, scriptName: "hiragana" };

  function startTypingRace(scriptName){
    typeState.scriptName = scriptName;
    typeState.chars = window.NP.shuffle(getCharSet(scriptName));
    typeState.idx = 0; typeState.score = 0; typeState.wrong = 0; typeState.timeLeft = 60; typeState.playing = true;
    clearInterval(typeState.timer);
    typeState.timer = setInterval(() => {
      typeState.timeLeft--;
      if (typeState.timeLeft <= 0){ endTypingRace(); return; }
      const hud = document.getElementById("typeHUD");
      if (hud) hud.textContent = `⏱ ${typeState.timeLeft}s · Correct: ${typeState.score} · Mistakes: ${typeState.wrong}`;
    }, 1000);
    renderTypingRound();
  }

  function renderTypingRound(){
    const area = document.getElementById("gameArea");
    if (typeState.idx >= typeState.chars.length) typeState.chars = typeState.chars.concat(window.NP.shuffle(getCharSet(typeState.scriptName)));
    const current = typeState.chars[typeState.idx];
    area.innerHTML = `
      <div class="text-center" style="padding:10px 0 30px;">
        <p class="mono" id="typeHUD" style="color:var(--accent); font-weight:700; margin-bottom:20px;">⏱ ${typeState.timeLeft}s · Correct: ${typeState.score} · Mistakes: ${typeState.wrong}</p>
        <div class="jp-big" style="font-size:5rem; margin-bottom:24px;">${current.char}</div>
        <input type="text" id="typeInput" autocomplete="off" placeholder="type the romaji…" style="font-size:1.3rem; padding:14px 20px; text-align:center; max-width:280px; border-radius:12px; border:2px solid var(--border-strong); background:var(--bg-sunken); color:var(--text);">
        <p id="typeFeedback" style="margin-top:14px; font-weight:700; min-height:1.5em;"></p>
      </div>
    `;
    const input = document.getElementById("typeInput");
    input.focus();
    input.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" || !typeState.playing) return;
      const val = input.value.trim().toLowerCase();
      const feedback = document.getElementById("typeFeedback");
      if (val === current.romaji.toLowerCase()){
        typeState.score++;
        feedback.textContent = "✅ Correct!";
        feedback.style.color = "#3a8a5c";
      } else {
        typeState.wrong++;
        feedback.textContent = `❌ It was "${current.romaji}"`;
        feedback.style.color = "#c14b3a";
      }
      typeState.idx++;
      setTimeout(renderTypingRound, 300);
    });
  }

  function endTypingRace(){
    clearInterval(typeState.timer);
    typeState.playing = false;
    setHighScore("typerace_"+typeState.scriptName, typeState.score);
    const area = document.getElementById("gameArea");
    area.innerHTML = `
      <div class="card text-center" style="padding:50px 30px;">
        <h3>⏱ Time's up!</h3>
        <p style="font-size:2rem; font-weight:700; color:var(--accent); margin:14px 0;">${typeState.score} correct</p>
        <p class="text-muted">${typeState.wrong} mistakes · High score: ${getHighScore("typerace_"+typeState.scriptName)}</p>
        <button class="btn btn-primary" id="playAgainType" style="margin-top:20px;">Play again</button>
      </div>
    `;
    document.getElementById("playAgainType").addEventListener("click", () => startTypingRace(typeState.scriptName));
    if (window.NPAuth && window.NPAuth.getCurrentUser()) window.NPAuth.logActivity(typeState.score, 2);
  }

  /* ---------------- Setup screen ---------------- */
  function renderSetup(){
    const area = document.getElementById("gameArea");
    clearInterval(flashState.timer); clearInterval(typeState.timer);
    area.innerHTML = `
      <div class="card text-center" style="padding:40px 30px;">
        <p class="eyebrow" style="justify-content:center;">Choose a script</p>
        <div class="flex gap-16" style="justify-content:center; margin:20px 0;">
          <button class="btn btn-ghost" id="pickHiragana">ひらがな Hiragana</button>
          <button class="btn btn-ghost" id="pickKatakana">カタカナ Katakana</button>
        </div>
      </div>
    `;
    document.getElementById("pickHiragana").addEventListener("click", () => launchCurrentGame("hiragana"));
    document.getElementById("pickKatakana").addEventListener("click", () => launchCurrentGame("katakana"));
  }

  let currentGame = "flashmatch";
  function launchCurrentGame(scriptName){
    if (currentGame === "flashmatch") startFlashMatch(scriptName);
    else startTypingRace(scriptName);
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (!document.getElementById("gameArea")) return;
    document.querySelectorAll(".tabbar button").forEach(tab => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".tabbar button").forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        currentGame = tab.dataset.game;
        renderSetup();
      });
    });
    renderSetup();
  });
})();
