/* ============================================================
   PRACTICE — speaking / listening / reading / writing
   ============================================================ */
(function(){
  "use strict";
  let level = "N5";
  let audioSpeed = 0.92; // default rate, matches window.NP.speak's default

  /* ---------------- LISTENING ---------------- */
  function renderListening(){
    const items = npGetAllListening(level);
    const wrap = document.getElementById("listeningWrap");
    if (!wrap) return;
    wrap.innerHTML = `
      <div class="flex" style="justify-content:flex-end; align-items:center; gap:10px; margin-bottom:16px;">
        <label class="text-muted mono" style="font-size:.82rem;" for="audioSpeedSelect">Playback speed</label>
        <select id="audioSpeedSelect" style="padding:6px 10px; border-radius:8px; border:1.5px solid var(--border-strong); background:var(--bg-sunken); color:var(--text); font-family:var(--font-mono); font-size:.82rem;">
          <option value="0.6">0.6× (slow)</option>
          <option value="0.75">0.75×</option>
          <option value="0.92" selected>0.92× (normal)</option>
          <option value="1.15">1.15×</option>
          <option value="1.4">1.4× (fast)</option>
        </select>
      </div>
    ` + items.map((item, i) => `
      <div class="card practice-panel" style="margin-bottom:20px;">
        <div class="audio-player">
          <button data-play="${i}" aria-label="Play audio">▶</button>
          <div class="audio-wave" id="wave-${i}">${"<i></i>".repeat(24)}</div>
          <span class="chip ${window.NP.chipClass(level)}">${level}</span>
        </div>
        <p class="quiz-question" style="font-size:1.05rem;">${item.question}</p>
        <div class="quiz-options" id="lq-${i}">
          ${item.options.map((opt,oi) => `<button class="quiz-option" data-i="${i}" data-oi="${oi}"><span class="letter">${String.fromCharCode(65+oi)}</span>${opt}</button>`).join("")}
        </div>
        <details><summary class="text-muted" style="cursor:pointer; font-size:.85rem;">Show transcript &amp; translation</summary>
          <p class="mono" style="margin-top:10px;">${item.jp}</p>
          <p class="text-muted">${item.translation}</p>
        </details>
      </div>
    `).join("");

    document.getElementById("audioSpeedSelect").addEventListener("change", (e) => { audioSpeed = parseFloat(e.target.value); });
    wrap.querySelectorAll("[data-play]").forEach(btn => {
      btn.addEventListener("click", () => {
        const i = btn.dataset.play;
        const wave = document.getElementById("wave-"+i);
        wave.classList.add("playing");
        window.NP.speak(items[i].jp, "ja-JP", audioSpeed);
        setTimeout(() => wave.classList.remove("playing"), 2200 / audioSpeed);
      });
    });
    wrap.querySelectorAll(".quiz-option").forEach(btn => {
      btn.addEventListener("click", () => {
        const i = btn.dataset.i, oi = +btn.dataset.oi;
        const group = document.getElementById("lq-"+i);
        const correct = items[i].answer;
        group.querySelectorAll(".quiz-option").forEach(o => o.disabled = true);
        group.children[correct].classList.add("correct");
        if (oi !== correct) btn.classList.add("wrong");
        if (window.NPAuth && window.NPAuth.getCurrentUser()) window.NPAuth.logActivity(oi===correct?5:2, 2);
      });
    });
  }

  /* ---------------- READING ---------------- */
  let currentReadingIdx = 0;
  function renderReading(){
    const readings = npGetAllReadings(level);
    const wrap = document.getElementById("readingWrap");
    if (!wrap) return;
    const r = readings[currentReadingIdx % readings.length];
    wrap.innerHTML = `
      <div class="card practice-panel">
        <div class="flex" style="justify-content:space-between; align-items:center;">
          <span class="eyebrow">${r.lessonTitle}</span>
          <button class="btn btn-ghost btn-sm" id="nextPassage">🔀 Another passage</button>
        </div>
        <h3 style="margin-top:12px;">${r.title}</h3>
        <div class="reading-passage">${r.passage}</div>
        <button class="btn btn-ghost btn-sm" id="toggleTranslation">Show translation</button>
        <p id="translationText" class="text-muted" style="display:none; margin-top:14px;">${r.translation}</p>
        <hr style="border:none; border-top:1px solid var(--border); margin:26px 0;">
        ${r.questions.map((q,i) => `
          <p class="quiz-question" style="font-size:1.02rem;">${i+1}. ${q.q}</p>
          <div class="quiz-options" id="rq-${i}">
            ${q.options.map((opt,oi) => `<button class="quiz-option" data-i="${i}" data-oi="${oi}"><span class="letter">${String.fromCharCode(65+oi)}</span>${opt}</button>`).join("")}
          </div>
        `).join("")}
      </div>
    `;
    document.getElementById("nextPassage").addEventListener("click", () => { currentReadingIdx = Math.floor(Math.random()*readings.length); renderReading(); });
    document.getElementById("toggleTranslation").addEventListener("click", (e) => {
      const t = document.getElementById("translationText");
      const show = t.style.display === "none";
      t.style.display = show ? "block" : "none";
      e.target.textContent = show ? "Hide translation" : "Show translation";
    });
    wrap.querySelectorAll(".quiz-option").forEach(btn => {
      btn.addEventListener("click", () => {
        const i = btn.dataset.i, oi = +btn.dataset.oi;
        const group = document.getElementById("rq-"+i);
        const correct = r.questions[i].answer;
        group.querySelectorAll(".quiz-option").forEach(o => o.disabled = true);
        group.children[correct].classList.add("correct");
        if (oi !== correct) btn.classList.add("wrong");
        if (window.NPAuth && window.NPAuth.getCurrentUser()) window.NPAuth.logActivity(oi===correct?5:2, 3);
      });
    });
  }

  /* ---------------- WRITING (kanji stroke canvas) ---------------- */
  let writeIndex = 0;
  function renderWriting(){
    const allKanji = npGetAllKanji(level).filter(k => k.char.length === 1);
    const wrap = document.getElementById("writingWrap");
    if (!wrap) return;
    const k = allKanji[writeIndex % allKanji.length];
    wrap.innerHTML = `
      <div class="card practice-panel">
        <div class="writing-canvas-wrap">
          <div style="position:relative; width:280px; height:280px;">
            <div class="stroke-guide" style="position:absolute; inset:0; display:flex; align-items:center; justify-content:center;">${k.char}</div>
            <canvas id="writeCanvas" width="280" height="280" style="position:relative;"></canvas>
          </div>
          <div style="flex:1; min-width:200px;">
            <h3 style="font-size:1.6rem;">${k.char} <span class="text-muted mono" style="font-size:1rem;">${k.strokes} strokes</span></h3>
            <p><b>Meaning:</b> ${k.meaning}</p>
            <p><b>On'yomi:</b> ${k.on} &nbsp; <b>Kun'yomi:</b> ${k.kun}</p>
            <div class="flex gap-12" style="margin-top:18px;">
              <button class="btn btn-ghost btn-sm" id="clearCanvas">Clear</button>
              <button class="btn btn-ghost btn-sm" id="speakKanji">🔊 Hear it</button>
              <button class="btn btn-primary btn-sm" id="nextKanji">Next kanji →</button>
            </div>
          </div>
        </div>
      </div>
    `;
    setupCanvas();
    document.getElementById("clearCanvas").addEventListener("click", clearCanvas);
    document.getElementById("speakKanji").addEventListener("click", () => window.NP.speak(k.char));
    document.getElementById("nextKanji").addEventListener("click", () => { writeIndex++; renderWriting(); if(window.NPAuth && window.NPAuth.getCurrentUser()) window.NPAuth.logActivity(4,2); });
  }
  let ctx, drawing=false;
  function setupCanvas(){
    const canvas = document.getElementById("writeCanvas");
    ctx = canvas.getContext("2d");
    ctx.lineWidth = 8; ctx.lineCap = "round"; ctx.strokeStyle = getComputedStyle(document.documentElement).getPropertyValue("--accent");
    const pos = (e) => {
      const rect = canvas.getBoundingClientRect();
      const t = e.touches ? e.touches[0] : e;
      return { x: t.clientX - rect.left, y: t.clientY - rect.top };
    };
    const start = (e) => { drawing = true; const p = pos(e); ctx.beginPath(); ctx.moveTo(p.x,p.y); e.preventDefault(); };
    const move = (e) => { if (!drawing) return; const p = pos(e); ctx.lineTo(p.x,p.y); ctx.stroke(); e.preventDefault(); };
    const end = () => drawing = false;
    canvas.addEventListener("mousedown", start); canvas.addEventListener("mousemove", move); window.addEventListener("mouseup", end);
    canvas.addEventListener("touchstart", start); canvas.addEventListener("touchmove", move); canvas.addEventListener("touchend", end);
  }
  function clearCanvas(){ const c = document.getElementById("writeCanvas"); ctx.clearRect(0,0,c.width,c.height); }

  /* ---------------- SPEAKING ---------------- */
  let recognition, recognizing = false;
  function renderSpeaking(){
    const allVocab = npGetAllVocab(level);
    const wrap = document.getElementById("speakingWrap");
    if (!wrap) return;
    const phrase = allVocab[Math.floor(Math.random()*allVocab.length)];
    wrap.innerHTML = `
      <div class="card practice-panel text-center">
        <p class="eyebrow" style="justify-content:center;">Shadow &amp; repeat</p>
        <h3 style="font-size:2rem; margin:10px 0;">${phrase.jp}</h3>
        <p class="text-muted">${phrase.exampleReading ? phrase.reading : ""} — ${phrase.meaning}</p>
        <button class="btn btn-ghost btn-sm" id="hearPhrase" style="margin:14px auto 30px;">🔊 Hear native audio</button>
        <button class="mic-record" id="micBtn" aria-label="Record your voice">
          <svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" width="34" height="34"><path d="M12 15a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3Z"/><path d="M19 11a7 7 0 0 1-14 0M12 18v3"/></svg>
        </button>
        <p class="text-muted" style="margin-top:14px; font-size:.85rem;">Tap the mic and say the phrase aloud.</p>
        <div class="transcript-box" id="transcriptBox">Your speech will appear here…</div>
        <p id="speakResult" style="margin-top:10px; font-weight:700;"></p>
        <button class="btn btn-ghost btn-sm" id="newPhrase" style="margin-top:10px;">Try another phrase</button>
      </div>
    `;
    document.getElementById("hearPhrase").addEventListener("click", () => window.NP.speak(phrase.jp));
    document.getElementById("newPhrase").addEventListener("click", renderSpeaking);
    const micBtn = document.getElementById("micBtn");
    micBtn.addEventListener("click", () => toggleRecognition(phrase.jp));
  }

  function toggleRecognition(target){
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const micBtn = document.getElementById("micBtn");
    const box = document.getElementById("transcriptBox");
    const result = document.getElementById("speakResult");
    if (!SR){
      box.textContent = "Speech recognition isn't supported in this browser — try Chrome on desktop or Android.";
      return;
    }
    if (recognizing){ recognition.stop(); return; }
    recognition = new SR();
    recognition.lang = "ja-JP";
    recognition.interimResults = false;
    recognition.maxAlternatives = 3;
    recognition.onstart = () => { recognizing = true; micBtn.classList.add("recording"); box.textContent = "Listening…"; };
    recognition.onerror = () => { recognizing = false; micBtn.classList.remove("recording"); };
    recognition.onend = () => { recognizing = false; micBtn.classList.remove("recording"); };
    recognition.onresult = (e) => {
      const said = e.results[0][0].transcript;
      box.textContent = said;
      const match = said.replace(/[\s、。！？]/g,"") === target.replace(/[\s、。！？]/g,"");
      result.textContent = match ? "✅ Great pronunciation — matched!" : "🔁 Close! Try to match the phrase exactly.";
      result.style.color = match ? "#3a8a5c" : "#c9a15a";
      if (window.NPAuth && window.NPAuth.getCurrentUser()) window.NPAuth.logActivity(match?8:3, 2);
    };
    recognition.start();
  }

  function renderAll(){ renderListening(); renderReading(); renderWriting(); renderSpeaking(); }

  document.addEventListener("DOMContentLoaded", () => {
    if (!document.getElementById("practicePillbar")) return;
    const pillbar = document.getElementById("practicePillbar");
    LEVEL_ORDER.forEach(lvl => {
      const b = document.createElement("button");
      b.className = "pill" + (lvl===level?" active":"");
      b.textContent = lvl;
      b.addEventListener("click", () => { level = lvl; pillbar.querySelectorAll(".pill").forEach(p=>p.classList.remove("active")); b.classList.add("active"); writeIndex = 0; renderAll(); });
      pillbar.appendChild(b);
    });
    document.querySelectorAll(".tabbar button").forEach(tab => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".tabbar button").forEach(t=>t.classList.remove("active"));
        tab.classList.add("active");
        document.querySelectorAll(".tab-panel").forEach(p=>p.classList.remove("active"));
        document.getElementById(tab.dataset.tab).classList.add("active");
      });
    });
    renderAll();
  });
})();
