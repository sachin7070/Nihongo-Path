/* ============================================================
   LESSONS — sequential course view.
   Every lesson is freely browsable at any time, like a textbook —
   nothing is hard-locked. Each lesson's check-quiz (>=70% to pass)
   marks it "complete" for progress tracking and suggests the next
   recommended lesson, but never blocks access to content.
   ============================================================ */
(function(){
  "use strict";
  let level = "N5";
  let openLessonIndex = null; // index within current level's lessons, or null = course list view

  function getCompleted(){
    const user = window.NPAuth && window.NPAuth.getCurrentUser();
    return user ? user.progress.completedLessons : [];
  }
  // Content is never locked — every lesson is freely browsable like a textbook.
  // "Recommended next" is just the first not-yet-completed lesson, for guidance.
  function isCompleted(lessonId){ return getCompleted().includes(lessonId); }
  function firstIncompleteIndex(){
    const lessons = NIHONGO_DATA[level].lessons;
    const idx = lessons.findIndex(l => !isCompleted(l.id));
    return idx === -1 ? lessons.length - 1 : idx;
  }

  /* ---------------- COURSE LIST VIEW ---------------- */
  function renderCourseList(){
    const data = NIHONGO_DATA[level];
    const wrap = document.getElementById("lessonList");
    const completed = getCompleted().filter(id => id.startsWith(level.toLowerCase()+"-"));
    const recommendedIdx = firstIncompleteIndex();
    document.getElementById("levelTagline").textContent = `${data.tagline} · ${completed.length}/${data.lessons.length} lessons complete`;

    // Group lessons by section (core vs bonus vs none) while preserving order,
    // so the course reads like a real syllabus: main course first, extras after.
    const sections = [];
    let currentSection = null;
    data.lessons.forEach((lesson, i) => {
      const key = lesson.section || "main";
      if (!currentSection || currentSection.key !== key){
        currentSection = { key, items: [] };
        sections.push(currentSection);
      }
      currentSection.items.push({ lesson, i });
    });

    const sectionMeta = {
      script: {
        label: "Start Here: Writing Systems",
        blurb: "Japanese uses three scripts together: hiragana, katakana, and kanji. If you don't know these yet, you can't read or write anything else in this course — start here before Lesson 1, the same way you'd need the alphabet before reading English.",
        icon: "✍️"
      },
      core: {
        label: "Core Course",
        blurb: "Follows the same proven 12-lesson syllabus and grammar sequence as Genki I — the world's most widely used JLPT N5 textbook. Complete these in order for the most effective path from zero to N5.",
        icon: "📘"
      },
      bonus: {
        label: "Bonus Vocabulary Lessons",
        blurb: "Extra themed vocabulary, kanji, and grammar beyond the core syllabus — covering time, body, weather, technology, nationalities, and more, for the full 700–900 word JLPT N5 vocabulary range.",
        icon: "✨"
      },
      culture: {
        label: "Japanese Culture & Etiquette",
        blurb: "Real-world customs every learner should know — bowing, shoes, gift-giving, and dining manners — so you're prepared, not just grammatically correct.",
        icon: "🎎"
      },
      practical: {
        label: "Practical Japanese",
        blurb: "Survival Japanese for real situations: convenience stores, banks, post offices, hospitals, and asking for help.",
        icon: "🧭"
      },
      india: {
        label: "For Indian Learners",
        blurb: "Lessons tailored for Indian beginners — Hindi–Japanese parallels, Indian food & culture vocabulary, self-introduction as an Indian, festivals, daily life comparisons, and survival phrases for Indians in Japan.",
        icon: "🇮🇳"
      },
      main: { label: "", blurb: "", icon: "" }
    };

    wrap.innerHTML = sections.map(section => {
      const meta = sectionMeta[section.key] || sectionMeta.main;
      const sectionDone = section.items.filter(({lesson}) => isCompleted(lesson.id)).length;
      const header = meta.label ? `
        <div class="course-section-head">
          <h3>${meta.icon} ${meta.label} <span class="mono text-muted" style="font-size:.85rem; font-weight:400;">(${sectionDone}/${section.items.length} complete)</span></h3>
          <p class="text-muted">${meta.blurb}</p>
        </div>` : "";
      const rows = section.items.map(({lesson, i}, idxInSection) => {
        const done = isCompleted(lesson.id);
        const isRecommended = !done && i === recommendedIdx;
        const sectionPosition = idxInSection + 1;
        const displayTitle = section.key === "bonus" ? `Bonus ${sectionPosition}: ${lesson.title}`
          : section.key === "script" ? `Step ${sectionPosition}: ${lesson.title}`
          : lesson.title;
        const itemLabel = section.key === "script" ? (lesson.kanji.length + " characters") : (lesson.kanji.length + " kanji");
        const statusIcon = done
          ? `<div class="lesson-check done" style="cursor:default"><svg viewBox="0 0 24 24" fill="none" stroke-width="3"><path d="M4 12l5 5L20 6"/></svg></div>`
          : `<div class="lesson-num" style="width:26px;height:26px;border-radius:50%;border:2px solid ${isRecommended ? "var(--accent)" : "var(--border-strong)"};color:${isRecommended ? "var(--accent)" : "var(--text-muted)"};display:flex;align-items:center;justify-content:center;font-size:.8rem;">${sectionPosition}</div>`;
        return `
        <div class="card lesson-row" data-lesson-index="${i}" style="cursor:pointer;">
          ${statusIcon}
          <div class="lesson-body">
            <h4>${displayTitle}</h4>
            <p>${itemLabel} · ${lesson.vocab.length} vocab · ${lesson.grammar.length} grammar/notes points</p>
          </div>
          <div class="lesson-meta">
            ${done ? `<span class="chip" style="color:#3a8a5c;border-color:#3a8a5c55;background:#3a8a5c14;">Complete</span>` : isRecommended ? `<span class="btn btn-primary btn-sm">Continue →</span>` : `<span class="btn btn-ghost btn-sm">Review →</span>`}
          </div>
        </div>`;
      }).join("");
      return header + `<div class="course-section-body">${rows}</div>`;
    }).join("");

    wrap.querySelectorAll("[data-lesson-index]").forEach(row => {
      const i = +row.dataset.lessonIndex;
      row.addEventListener("click", () => { openLessonIndex = i; activeTab = "kanji"; renderLessonDetail(); });
    });
  }

  /* ---------------- LESSON DETAIL VIEW ---------------- */
  let activeTab = "kanji";

  function isBookmarked(lessonId){
    const user = window.NPAuth && window.NPAuth.getCurrentUser();
    return user ? user.progress.bookmarkedLessons.includes(lessonId) : false;
  }
  function toggleBookmark(lessonId){
    if (!window.NPAuth || !window.NPAuth.getCurrentUser()){ alert("Create a free account to bookmark lessons!"); return false; }
    let nowBookmarked = false;
    window.NPAuth.updateProgress(p => {
      const i = p.bookmarkedLessons.indexOf(lessonId);
      if (i === -1){ p.bookmarkedLessons.push(lessonId); nowBookmarked = true; }
      else { p.bookmarkedLessons.splice(i,1); nowBookmarked = false; }
    });
    return nowBookmarked;
  }

  function renderLessonDetail(){
    const data = NIHONGO_DATA[level];
    const lesson = data.lessons[openLessonIndex];
    const wrap = document.getElementById("lessonList");
    const sectionLabel = lesson.section === "bonus" ? "Bonus Lesson" : lesson.section === "core" ? "Core Course" : lesson.section === "script" ? "Start Here" : "Lesson";
    document.getElementById("levelTagline").textContent = `${sectionLabel} · ${level}`;
    const bookmarked = isBookmarked(lesson.id);

    wrap.innerHTML = `
      <button class="btn btn-ghost btn-sm" id="backToCourse" style="margin-bottom:20px;">← Back to course</button>
      <div class="card" style="padding:30px;">
        <div class="flex" style="justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
          <div>
            <span class="${window.NP.chipClass(level)}">${level} · ${sectionLabel}</span>
            <h2 style="margin-top:10px;">${lesson.title}</h2>
          </div>
          <div class="flex gap-8">
            <button class="btn btn-ghost btn-sm" id="bookmarkBtn" title="Bookmark this lesson">${bookmarked ? "🔖 Bookmarked" : "📑 Bookmark"}</button>
            <button class="btn btn-ghost btn-sm" id="prevLessonBtn" ${openLessonIndex===0?"disabled":""}>← Prev</button>
            <button class="btn btn-ghost btn-sm" id="nextLessonBtn" ${openLessonIndex===data.lessons.length-1?"disabled":""}>Next →</button>
          </div>
        </div>
        <div class="tabbar" id="lessonTabbar" style="margin-top:20px;">
          <button data-t="kanji" class="${activeTab==='kanji'?'active':''}">${lesson.section==='script' ? '文字 Characters' : '漢字 Kanji'} (${lesson.kanji.length})</button>
          <button data-t="vocab" class="${activeTab==='vocab'?'active':''}">語彙 Vocabulary (${lesson.vocab.length})</button>
          <button data-t="grammar" class="${activeTab==='grammar'?'active':''}">${lesson.section==='script' ? '📝 Writing Notes' : '文法 Grammar'} (${lesson.grammar.length})</button>
          <button data-t="reading" class="${activeTab==='reading'?'active':''}">📖 Reading</button>
          <button data-t="listening" class="${activeTab==='listening'?'active':''}">🎧 Listening</button>
          <button data-t="notes" class="${activeTab==='notes'?'active':''}">🗒️ My Notes</button>
          <button data-t="check" class="${activeTab==='check'?'active':''}">✅ Lesson Check</button>
        </div>
        <div id="lessonTabContent"></div>
      </div>
    `;
    document.getElementById("backToCourse").addEventListener("click", () => { openLessonIndex = null; renderCourseList(); });
    document.getElementById("prevLessonBtn").addEventListener("click", () => { if (openLessonIndex>0){ openLessonIndex--; activeTab="kanji"; renderLessonDetail(); } });
    document.getElementById("nextLessonBtn").addEventListener("click", () => { if (openLessonIndex<data.lessons.length-1){ openLessonIndex++; activeTab="kanji"; renderLessonDetail(); } });
    document.getElementById("bookmarkBtn").addEventListener("click", () => {
      const nowBookmarked = toggleBookmark(lesson.id);
      document.getElementById("bookmarkBtn").textContent = nowBookmarked ? "🔖 Bookmarked" : "📑 Bookmark";
    });
    document.getElementById("lessonTabbar").querySelectorAll("button").forEach(b => {
      b.addEventListener("click", () => { activeTab = b.dataset.t; renderLessonDetail(); });
    });
    renderTabContent(lesson);
  }

  function renderTabContent(lesson){
    const el = document.getElementById("lessonTabContent");
    if (activeTab === "kanji" && lesson.section === "script"){
      el.innerHTML = `<div class="grid-4" style="gap:14px;">` + lesson.kanji.map(k => `
        <div class="card feature-card" style="text-align:center; padding:20px 10px;">
          <div class="jp" style="font-size:2.1rem; margin-bottom:6px;">${k.char}</div>
          <p class="mono" style="color:var(--accent); font-weight:700; margin-bottom:4px;">${k.kun}</p>
          <p class="text-muted" style="font-size:.76rem; margin-bottom:10px;">${k.meaning}</p>
          <button class="btn btn-ghost btn-sm" data-speak="${k.char}">🔊</button>
        </div>`).join("") + `</div>`;
    } else if (activeTab === "kanji"){
      el.innerHTML = lesson.kanji.map(k => `
        <div class="card lesson-row">
          <span class="jp">${k.char}</span>
          <div class="lesson-body"><h4>${k.meaning}</h4><p>On: ${k.on} · Kun: ${k.kun} · ${k.strokes} strokes</p></div>
          <div class="lesson-meta"><button class="btn btn-ghost btn-sm" data-speak="${k.char}">🔊</button></div>
        </div>`).join("");
    } else if (activeTab === "vocab"){
      el.innerHTML = lesson.vocab.map(v => `
        <div class="card lesson-row">
          <span class="jp" style="font-size:1.1rem">${v.jp}</span>
          <div class="lesson-body"><h4>${v.meaning} <span class="text-muted mono" style="font-weight:400;font-size:.8rem;">(${v.reading})</span></h4><p>${v.example} — <em>${v.exampleMeaning}</em></p></div>
          <div class="lesson-meta"><button class="btn btn-ghost btn-sm" data-speak="${v.example}">🔊</button></div>
        </div>`).join("");
    } else if (activeTab === "grammar"){
      el.innerHTML = lesson.grammar.map(g => `
        <div class="card lesson-row" style="align-items:flex-start">
          <div class="lesson-body"><h4>${g.title} <span class="text-muted mono" style="font-weight:400;font-size:.78rem;">${g.pattern}</span></h4><p>${g.meaning}</p><p class="mono" style="color:var(--accent);font-size:.85rem;">${g.example}</p></div>
        </div>`).join("");
    } else if (activeTab === "reading"){
      const r = lesson.reading;
      el.innerHTML = `
        <div class="card" style="padding:24px;">
          <h3>${r.title}</h3>
          <div class="reading-passage">${r.passage}</div>
          <button class="btn btn-ghost btn-sm" id="toggleTrans">Show translation</button>
          <p id="transText" class="text-muted" style="display:none;margin-top:14px;">${r.translation}</p>
          <hr style="border:none;border-top:1px solid var(--border);margin:24px 0;">
          ${r.questions.map((q,i) => `
            <p class="quiz-question" style="font-size:1rem;">${i+1}. ${q.q}</p>
            <div class="quiz-options" id="rq-${i}">${q.options.map((o,oi)=>`<button class="quiz-option" data-oi="${oi}"><span class="letter">${String.fromCharCode(65+oi)}</span>${o}</button>`).join("")}</div>
          `).join("")}
        </div>`;
      document.getElementById("toggleTrans").addEventListener("click", (e) => {
        const t = document.getElementById("transText"); const show = t.style.display === "none";
        t.style.display = show ? "block" : "none"; e.target.textContent = show ? "Hide translation" : "Show translation";
      });
      r.questions.forEach((q,i) => {
        document.getElementById("rq-"+i).querySelectorAll(".quiz-option").forEach(btn => {
          btn.addEventListener("click", () => {
            const group = document.getElementById("rq-"+i);
            group.querySelectorAll(".quiz-option").forEach(o=>o.disabled=true);
            group.children[q.answer].classList.add("correct");
            if (+btn.dataset.oi !== q.answer) btn.classList.add("wrong");
          });
        });
      });
    } else if (activeTab === "listening"){
      el.innerHTML = lesson.listening.map((item,i) => `
        <div class="card practice-panel" style="margin-bottom:16px;">
          <div class="audio-player">
            <button data-play="${i}" aria-label="Play">▶</button>
            <div class="audio-wave" id="lwave-${i}">${"<i></i>".repeat(20)}</div>
          </div>
          <p class="quiz-question" style="font-size:1rem;">${item.question}</p>
          <div class="quiz-options" id="lq-${i}">${item.options.map((o,oi)=>`<button class="quiz-option" data-oi="${oi}"><span class="letter">${String.fromCharCode(65+oi)}</span>${o}</button>`).join("")}</div>
          <details><summary class="text-muted" style="cursor:pointer;font-size:.85rem;">Show transcript</summary><p class="mono" style="margin-top:8px;">${item.jp}</p><p class="text-muted">${item.translation}</p></details>
        </div>`).join("");
      lesson.listening.forEach((item,i) => {
        document.querySelector(`[data-play="${i}"]`).addEventListener("click", () => {
          document.getElementById("lwave-"+i).classList.add("playing");
          window.NP.speak(item.jp);
          setTimeout(()=>document.getElementById("lwave-"+i).classList.remove("playing"), 2000);
        });
        document.getElementById("lq-"+i).querySelectorAll(".quiz-option").forEach(btn => {
          btn.addEventListener("click", () => {
            const group = document.getElementById("lq-"+i);
            group.querySelectorAll(".quiz-option").forEach(o=>o.disabled=true);
            group.children[item.answer].classList.add("correct");
            if (+btn.dataset.oi !== item.answer) btn.classList.add("wrong");
          });
        });
      });
    } else if (activeTab === "notes"){
      const user = window.NPAuth && window.NPAuth.getCurrentUser();
      const existingNote = user ? (user.progress.notes[lesson.id] || "") : "";
      el.innerHTML = `
        <div class="card" style="padding:24px;">
          <p class="eyebrow">Personal notes — only visible to you, saved automatically</p>
          <textarea id="lessonNoteArea" placeholder="Write anything you want to remember about this lesson…" style="width:100%; min-height:200px; margin-top:14px; padding:14px 16px; border-radius:var(--radius-sm); border:1.5px solid var(--border-strong); background:var(--bg-sunken); color:var(--text); font-family:inherit; font-size:.96rem; resize:vertical;">${existingNote}</textarea>
          <div class="flex" style="justify-content:space-between; align-items:center; margin-top:12px;">
            <span class="text-muted mono" id="noteSaveStatus" style="font-size:.78rem;">${user ? "" : "Create a free account to save notes."}</span>
            <button class="btn btn-primary btn-sm" id="saveNoteBtn" ${user ? "" : "disabled"}>Save note</button>
          </div>
        </div>`;
      const saveBtn = document.getElementById("saveNoteBtn");
      if (saveBtn) saveBtn.addEventListener("click", () => {
        const text = document.getElementById("lessonNoteArea").value;
        window.NPAuth.updateProgress(p => { p.notes[lesson.id] = text; });
        const status = document.getElementById("noteSaveStatus");
        status.textContent = "Saved ✓";
        setTimeout(() => { if (status) status.textContent = ""; }, 2000);
      });
    } else if (activeTab === "check"){
      renderCheckQuiz(lesson);
    }
    el.querySelectorAll("[data-speak]").forEach(b => b.addEventListener("click", () => window.NP.speak(b.dataset.speak)));
  }

  function renderCheckQuiz(lesson){
    const el = document.getElementById("lessonTabContent");
    const alreadyDone = isCompleted(lesson.id);
    el.innerHTML = `
      <div class="card" style="padding:26px;">
        <p class="eyebrow">Lesson check · pass with 70% to mark this lesson complete</p>
        ${alreadyDone ? `<p style="color:#3a8a5c;font-weight:700;margin:10px 0 20px;">✅ You've already completed this lesson. You can retake the check any time.</p>` : ""}
        <div id="checkQuizArea"></div>
      </div>
    `;
    let qIdx = 0, score = 0;
    const questions = window.NP.shuffle(lesson.quiz);
    function renderQ(){
      const area = document.getElementById("checkQuizArea");
      if (qIdx >= questions.length){ finish(); return; }
      const q = questions[qIdx];
      area.innerHTML = `
        <div class="quiz-progressbar"><i style="width:${Math.round((qIdx/questions.length)*100)}%"></i></div>
        <p class="quiz-question">Q${qIdx+1}/${questions.length}: ${q.q}</p>
        <div class="quiz-options" id="cqOptions">${q.options.map((o,oi)=>`<button class="quiz-option" data-oi="${oi}"><span class="letter">${String.fromCharCode(65+oi)}</span>${o}</button>`).join("")}</div>
      `;
      document.getElementById("cqOptions").querySelectorAll(".quiz-option").forEach(btn => {
        btn.addEventListener("click", () => {
          const oi = +btn.dataset.oi;
          const opts = document.querySelectorAll("#cqOptions .quiz-option");
          opts.forEach(o=>o.disabled=true);
          opts[q.answer].classList.add("correct");
          if (oi !== q.answer) opts[oi].classList.add("wrong"); else score++;
          setTimeout(() => { qIdx++; renderQ(); }, 600);
        });
      });
    }
    function finish(){
      const pct = Math.round((score/questions.length)*100);
      const passed = pct >= 70;
      const area = document.getElementById("checkQuizArea");
      area.innerHTML = `
        <div class="text-center" style="padding:20px 0;">
          <h3>${passed ? "🎉 Lesson passed!" : "Almost there"}</h3>
          <p class="text-muted">You scored ${score}/${questions.length} (${pct}%). ${passed ? "This lesson is now marked complete on your dashboard." : "You need 70% to mark this lesson complete — give it another try, or move on and come back later."}</p>
          <div class="flex gap-16" style="justify-content:center;margin-top:20px;">
            <button class="btn btn-ghost" id="retakeCheck">Retake</button>
            <button class="btn btn-primary" id="backAfterCheck">Back to course</button>
          </div>
        </div>
      `;
      if (passed && window.NPAuth && window.NPAuth.getCurrentUser()){
        window.NPAuth.updateProgress(p => { if (!p.completedLessons.includes(lesson.id)) p.completedLessons.push(lesson.id); });
        window.NPAuth.logActivity(30, 15);
      } else if (!window.NPAuth || !window.NPAuth.getCurrentUser()){
        area.insertAdjacentHTML("beforeend", `<p class="text-muted" style="text-align:center;margin-top:12px;">Create a free account to save lesson progress!</p>`);
      }
      document.getElementById("retakeCheck").addEventListener("click", () => { qIdx=0; score=0; renderQ(); });
      document.getElementById("backAfterCheck").addEventListener("click", () => { openLessonIndex = null; renderCourseList(); });
    }
    renderQ();
  }

  function render(){ openLessonIndex === null ? renderCourseList() : renderLessonDetail(); }

  document.addEventListener("DOMContentLoaded", () => {
    const pillbar = document.getElementById("levelPills");
    if (!pillbar) return;
    LEVEL_ORDER.forEach(lvl => {
      const b = document.createElement("button");
      b.className = "pill" + (lvl===level?" active":"");
      b.textContent = lvl;
      b.addEventListener("click", () => {
        level = lvl; openLessonIndex = null;
        pillbar.querySelectorAll(".pill").forEach(p=>p.classList.remove("active"));
        b.classList.add("active");
        safeRender();
      });
      pillbar.appendChild(b);
    });
    const hashLvl = location.hash.replace("#","");
    if (LEVEL_ORDER.includes(hashLvl)){
      level = hashLvl;
      pillbar.querySelectorAll(".pill").forEach(p => p.classList.toggle("active", p.textContent===hashLvl));
    }
    safeRender();
  });

  // Wraps render() so a bug never silently blanks the page — it shows a
  // recoverable message with a reset option instead.
  function safeRender(){
    try {
      render();
    } catch(err){
      console.error("Lessons render error:", err);
      const wrap = document.getElementById("lessonList");
      if (wrap){
        wrap.innerHTML = `
          <div class="card" style="padding:30px; text-align:center;">
            <h3>Something went wrong loading this lesson.</h3>
            <p class="text-muted">This can happen if saved progress from an older version is in an unexpected state.</p>
            <button class="btn btn-primary" id="resetProgressBtn" style="margin-top:12px;">Reset my saved progress</button>
          </div>`;
        const resetBtn = document.getElementById("resetProgressBtn");
        if (resetBtn) resetBtn.addEventListener("click", () => {
          try { localStorage.removeItem("np_users"); localStorage.removeItem("np_session"); } catch(e){}
          location.reload();
        });
      }
    }
  }
})();
