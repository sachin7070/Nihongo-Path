/* ============================================================
   QUIZZES & MOCK TESTS
   ============================================================ */
(function(){
  "use strict";
  let level = "N5";
  let mode = "quiz"; // quiz | mock
  let questions = [];
  let qIdx = 0;
  let score = 0;
  let timer = null;
  let secondsLeft = 0;

  function buildQuizQuestions(){
    const pool = npGetAllQuizQuestions(level);
    return window.NP.shuffle(pool).slice(0, 12);
  }

  function buildReviewQuestions(){
    // Spiral review: pull questions ONLY from lessons the learner has already
    // completed (across every level, not just the current one), so review
    // sessions reinforce genuinely-studied material instead of new content.
    const user = window.NPAuth && window.NPAuth.getCurrentUser();
    const completed = user ? user.progress.completedLessons : [];
    if (!completed.length) return [];
    const pool = [];
    LEVEL_ORDER.forEach(lvl => {
      NIHONGO_DATA[lvl].lessons.forEach(lesson => {
        if (completed.includes(lesson.id)){
          lesson.quiz.forEach(q => pool.push({ ...q, section: `${lvl} · ${lesson.title}` }));
        }
      });
    });
    return window.NP.shuffle(pool).slice(0, 15);
  }

  function buildMockQuestions(){
    const fromQuiz = npGetAllQuizQuestions(level).map(q => ({ q:q.q, options:q.options, answer:q.answer, section:"Vocabulary & Grammar" }));
    const fromReading = npGetAllReadings(level).flatMap(r => r.questions.map(q => ({ q: `[Reading: ${r.title}] ${q.q}`, options:q.options, answer:q.answer, section:"Reading Comprehension" })));
    const fromListening = npGetAllListening(level).map(l => ({ q:`[Listening] ${l.question}`, options:l.options, answer:l.answer, section:"Listening", audio:l.jp }));
    const mixed = window.NP.shuffle(fromQuiz.slice()).slice(0,12)
      .concat(window.NP.shuffle(fromReading.slice()).slice(0,6))
      .concat(window.NP.shuffle(fromListening.slice()).slice(0,6));
    return window.NP.shuffle(mixed);
  }

  function startTimer(totalSeconds){
    clearInterval(timer);
    secondsLeft = totalSeconds;
    updateTimerDisplay();
    timer = setInterval(() => {
      secondsLeft--;
      updateTimerDisplay();
      if (secondsLeft <= 0){ clearInterval(timer); finishQuiz(); }
    }, 1000);
  }
  function updateTimerDisplay(){
    const el = document.getElementById("quizTimer");
    if (!el) return;
    const m = Math.floor(secondsLeft/60), s = secondsLeft%60;
    el.textContent = `${m}:${String(s).padStart(2,"0")}`;
  }

  function renderQuestion(){
    const wrap = document.getElementById("quizArea");
    if (qIdx >= questions.length){ finishQuiz(); return; }
    const q = questions[qIdx];
    const pct = Math.round((qIdx/questions.length)*100);
    wrap.innerHTML = `
      <div class="card quiz-card">
        <div class="flex" style="justify-content:space-between; margin-bottom:10px;">
          <span class="eyebrow">${q.section || "Level Quiz"} · Q${qIdx+1}/${questions.length}</span>
          ${mode==="mock" ? `<span class="mono" id="quizTimer" style="color:var(--accent); font-weight:700;"></span>` : ""}
        </div>
        <div class="quiz-progressbar"><i style="width:${pct}%"></i></div>
        <p class="quiz-question">${q.q}</p>
        ${q.audio ? `<button class="btn btn-ghost btn-sm" id="playQAudio" style="margin-bottom:18px;">🔊 Play audio</button>` : ""}
        <div class="quiz-options" id="qOptions">
          ${q.options.map((opt,oi) => `<button class="quiz-option" data-oi="${oi}"><span class="letter">${String.fromCharCode(65+oi)}</span>${opt}</button>`).join("")}
        </div>
        <div class="quiz-footer">
          <span class="mono text-muted">Score: ${score}/${qIdx}</span>
          <button class="btn btn-ghost btn-sm" id="skipQ">Skip →</button>
        </div>
      </div>
    `;
    if (q.audio) document.getElementById("playQAudio").addEventListener("click", () => window.NP.speak(q.audio));
    document.getElementById("qOptions").querySelectorAll(".quiz-option").forEach(btn => {
      btn.addEventListener("click", () => answer(+btn.dataset.oi));
    });
    document.getElementById("skipQ").addEventListener("click", () => { qIdx++; renderQuestion(); });
    if (mode==="mock") updateTimerDisplay();
  }

  function answer(oi){
    const q = questions[qIdx];
    const opts = document.querySelectorAll("#qOptions .quiz-option");
    opts.forEach(o => o.disabled = true);
    opts[q.answer].classList.add("correct");
    if (oi !== q.answer) opts[oi].classList.add("wrong");
    else score++;
    setTimeout(() => { qIdx++; renderQuestion(); }, 700);
  }

  function finishQuiz(){
    clearInterval(timer);
    const wrap = document.getElementById("quizArea");
    const pct = questions.length ? Math.round((score/questions.length)*100) : 0;
    const passed = pct >= 60;
    wrap.innerHTML = `
      <div class="card quiz-result">
        <svg class="score-ring" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="52" fill="none" stroke="var(--bg-sunken)" stroke-width="12"/>
          <circle cx="60" cy="60" r="52" fill="none" stroke="${passed ? '#3a8a5c' : 'var(--accent)'}" stroke-width="12"
            stroke-dasharray="${2*Math.PI*52}" stroke-dashoffset="${2*Math.PI*52*(1-pct/100)}" stroke-linecap="round" transform="rotate(-90 60 60)"/>
          <text x="60" y="68" text-anchor="middle" font-size="26" font-weight="700" fill="var(--text)" font-family="var(--font-mono)">${pct}%</text>
        </svg>
        <h3>${passed ? "Great work! 🎉" : "Keep practicing 💪"}</h3>
        <p class="text-muted">You scored ${score} out of ${questions.length} on the ${level} ${mode==="mock" ? "mock test" : "quiz"}.</p>
        <div class="flex gap-16" style="justify-content:center; margin-top:24px; flex-wrap:wrap;">
          <button class="btn btn-primary" id="retryQuiz">Try again</button>
          <a href="flashcards.html#${level}" class="btn btn-ghost">Review flashcards</a>
          <a href="dashboard.html" class="btn btn-ghost">View dashboard</a>
        </div>
      </div>
    `;
    document.getElementById("retryQuiz").addEventListener("click", () => startQuiz());

    if (window.NPAuth && window.NPAuth.getCurrentUser()){
      window.NPAuth.updateProgress(p => {
        p.quizHistory.push({ level, mode, score, total: questions.length, date: new Date().toISOString() });
      });
      window.NPAuth.logActivity(Math.round(pct/5), Math.round(questions.length*0.8));
    }
  }

  function startQuiz(){
    score = 0; qIdx = 0;
    if (mode === "review"){
      questions = buildReviewQuestions();
      if (!questions.length){
        document.getElementById("quizArea").innerHTML = `<div class="card text-center" style="padding:50px 30px;">
          <h3>No completed lessons yet</h3>
          <p class="text-muted">Review Mode quizzes you on material you've already finished. Complete a few lessons first, then come back here to reinforce them.</p>
          <a href="lessons.html" class="btn btn-primary" style="margin-top:16px;">Go to Lessons</a>
        </div>`;
        return;
      }
      renderQuestion();
      return;
    }
    questions = mode === "mock" ? buildMockQuestions() : buildQuizQuestions();
    renderQuestion();
    if (mode === "mock") startTimer(questions.length * 45);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const pillbar = document.getElementById("quizPills");
    if (!pillbar) return;
    LEVEL_ORDER.forEach(lvl => {
      const b = document.createElement("button");
      b.className = "pill" + (lvl===level?" active":"");
      b.textContent = lvl;
      b.addEventListener("click", () => { level = lvl; pillbar.querySelectorAll(".pill").forEach(p=>p.classList.remove("active")); b.classList.add("active"); startQuiz(); });
      pillbar.appendChild(b);
    });
    const hashLvl = location.hash.replace("#","");
    if (LEVEL_ORDER.includes(hashLvl)){
      level = hashLvl;
      pillbar.querySelectorAll(".pill").forEach(p => p.classList.toggle("active", p.textContent===hashLvl));
    }

    document.querySelectorAll(".tabbar button").forEach(tab => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".tabbar button").forEach(t=>t.classList.remove("active"));
        tab.classList.add("active");
        mode = tab.dataset.mode;
        startQuiz();
      });
    });

    startQuiz();
  });
})();
