/* ============================================================
   DASHBOARD — lesson-based progress model
   ============================================================ */
(function(){
  "use strict";

  function daysAgo(n){ const d = new Date(); d.setDate(d.getDate()-n); return d.toISOString().slice(0,10); }

  function generateCertificate(level, name){
    const date = new Date().toLocaleDateString(undefined, { year:"numeric", month:"long", day:"numeric" });
    const levelName = NIHONGO_DATA[level].title;
    const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Certificate — ${level}</title>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@700&family=Zen+Kaku+Gothic+New&display=swap');
        body{ margin:0; min-height:100vh; display:flex; align-items:center; justify-content:center; background:#f0ebe0; font-family:'Zen Kaku Gothic New',sans-serif; }
        .cert{ width:900px; max-width:92vw; background:#fffdf8; border:14px solid #172943; padding:70px 60px; text-align:center; position:relative; }
        .cert::before{ content:''; position:absolute; inset:14px; border:2px solid #c9a15a; pointer-events:none; }
        .eyebrow{ font-size:.85rem; letter-spacing:.2em; text-transform:uppercase; color:#d6482f; font-weight:700; }
        h1{ font-family:'Shippori Mincho',serif; font-size:2.6rem; margin:14px 0 6px; color:#172943; }
        .name{ font-size:2rem; margin:28px 0 6px; font-weight:700; border-bottom:2px solid #c9a15a; display:inline-block; padding:0 30px 10px; }
        .desc{ color:#6b6660; margin:20px 0 40px; font-size:1.05rem; }
        .sig{ display:flex; justify-content:space-between; margin-top:50px; padding:0 40px; }
        .sig div{ text-align:center; }
        .sig .line{ border-top:1.5px solid #172943; padding-top:8px; margin-top:40px; font-size:.85rem; color:#6b6660; }
        .torii{ font-size:2.5rem; margin-bottom:10px; }
        @media print{ body{ background:#fff; } .cert{ border-width:10px; } }
      </style></head><body>
      <div class="cert">
        <div class="torii">⛩️</div>
        <p class="eyebrow">Certificate of Completion</p>
        <h1>Nihongo Path</h1>
        <p class="desc">This certifies that</p>
        <div class="name">${name}</div>
        <p class="desc">has successfully completed all lessons of<br><strong>${level} — ${levelName}</strong> on Nihongo Path</p>
        <div class="sig">
          <div><div class="line">${date}</div></div>
          <div><div class="line">Nihongo Path 道</div></div>
        </div>
      </div>
      <script>window.onload = () => window.print();<\/script>
      </body></html>`;
    const blob = new Blob([html], { type: "text/html" });
    const url = URL.createObjectURL(blob);
    window.open(url, "_blank");
  }

  function render(){
    const user = window.NPAuth.getCurrentUser();
    if (!user) return;
    const p = user.progress;
    const completed = p.completedLessons || [];

    document.getElementById("dashName").textContent = user.name;
    document.getElementById("dashLevel").textContent = p.level;

    document.getElementById("statXP").textContent = p.xp;
    document.getElementById("statStreak").textContent = p.streak;
    document.getElementById("statLessons").textContent = completed.length;
    const masteredCards = Object.values(p.flashcardStats).filter(s => s.streak >= 3).length;
    document.getElementById("statMastered").textContent = masteredCards;

    // heatmap: last 90 days
    const heatmap = document.getElementById("heatmap");
    heatmap.innerHTML = "";
    for (let i=89;i>=0;i--){
      const day = daysAgo(i);
      const mins = p.studyLog[day] || 0;
      const lvl = mins===0?"":mins<5?"l1":mins<15?"l2":mins<30?"l3":"l4";
      const cell = document.createElement("i");
      if (lvl) cell.className = lvl;
      cell.title = `${day}: ${mins} min`;
      heatmap.appendChild(cell);
    }

    // level progress (replaces the old fake "skill balance")
    const skillWrap = document.getElementById("skillBars");
    skillWrap.innerHTML = LEVEL_ORDER.map(lvl => {
      const total = NIHONGO_DATA[lvl].lessons.length;
      const done = NIHONGO_DATA[lvl].lessons.filter(l => completed.includes(l.id)).length;
      const pct = Math.round((done/total)*100);
      const isDone = done === total;
      return `<div class="skill-bar-row"><span>${lvl}</span><div class="skill-bar"><i style="width:${pct}%"></i></div><span class="mono text-muted" style="width:44px;text-align:right;font-size:.78rem;">${done}/${total}</span>${isDone ? `<button class="btn btn-ghost btn-sm" data-cert="${lvl}" style="margin-left:8px;">🎓 Certificate</button>` : ""}</div>`;
    }).join("");
    skillWrap.querySelectorAll("[data-cert]").forEach(btn => {
      btn.addEventListener("click", () => generateCertificate(btn.dataset.cert, user.name));
    });

    // badges
    const totalLessonsAllLevels = LEVEL_ORDER.reduce((sum,lvl) => sum + NIHONGO_DATA[lvl].lessons.length, 0);
    const badgeDefs = [
      { id:"first_lesson", label:"First Lesson", earned: completed.length>=1 },
      { id:"streak_3", label:"3-Day Streak", earned: p.streak>=3 },
      { id:"streak_7", label:"7-Day Streak", earned: p.streak>=7 },
      { id:"n5_complete", label:"N5 Complete", earned: NIHONGO_DATA.N5.lessons.every(l=>completed.includes(l.id)) },
      { id:"quiz_5", label:"5 Quizzes", earned: p.quizHistory.length>=5 },
      { id:"mock_1", label:"First Mock Test", earned: p.quizHistory.some(q=>q.mode==="mock") },
      { id:"cards_20", label:"20 Cards Mastered", earned: masteredCards>=20 },
      { id:"xp_500", label:"500 XP", earned: p.xp>=500 },
      { id:"halfway", label:"Halfway There", earned: completed.length >= totalLessonsAllLevels/2 },
      { id:"all_levels_touched", label:"Explorer (all 5 levels started)", earned: LEVEL_ORDER.every(lvl => completed.some(id=>id.startsWith(lvl.toLowerCase()+"-"))) },
    ];
    document.getElementById("badgeGrid").innerHTML = badgeDefs.map(b => `
      <div class="badge ${b.earned?"earned":""}">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l2.9 6.1 6.7.9-4.9 4.7 1.2 6.7L12 17l-5.9 3.4 1.2-6.7-4.9-4.7 6.7-.9L12 2Z"/></svg>
        ${b.label}
      </div>`).join("");

    // quiz history table
    const histBody = document.getElementById("historyBody");
    const rows = p.quizHistory.slice().reverse().slice(0,10);
    histBody.innerHTML = rows.length ? rows.map(q => `
      <tr><td>${new Date(q.date).toLocaleDateString()}</td><td><span class="${window.NP.chipClass(q.level)}">${q.level}</span></td><td>${q.mode==="mock"?"Mock test":q.mode==="review"?"Review":"Quick quiz"}</td><td>${q.score}/${q.total}</td></tr>
    `).join("") : `<tr><td colspan="4" class="text-muted">No quizzes taken yet — <a href="quizzes.html" style="color:var(--accent)">take your first one</a>.</td></tr>`;

    // level selector sync
    const levelSelect = document.getElementById("levelSelect");
    levelSelect.value = p.level;
    levelSelect.addEventListener("change", () => {
      window.NPAuth.updateProgress(pr => pr.level = levelSelect.value);
      render();
    });

    // bookmarked lessons
    const bookmarksEl = document.getElementById("bookmarksList");
    if (bookmarksEl){
      const bookmarks = p.bookmarkedLessons || [];
      if (!bookmarks.length){
        bookmarksEl.innerHTML = `<p class="text-muted" style="font-size:.9rem;">No bookmarks yet — open any lesson and tap "📑 Bookmark" to save it here.</p>`;
      } else {
        const items = bookmarks.map(id => {
          for (const lvl of LEVEL_ORDER){
            const lesson = NIHONGO_DATA[lvl].lessons.find(l => l.id === id);
            if (lesson) return { lvl, lesson };
          }
          return null;
        }).filter(Boolean);
        bookmarksEl.innerHTML = items.map(({lvl, lesson}) => `
          <a href="lessons.html#${lvl}" class="card lesson-row" style="text-decoration:none; margin-bottom:8px;">
            <span class="${window.NP.chipClass(lvl)}">${lvl}</span>
            <div class="lesson-body"><h4>${lesson.title}</h4></div>
          </a>`).join("");
      }
    }

    // continue-learning shortcut: find the first incomplete lesson in current level
    const curLessons = NIHONGO_DATA[p.level].lessons;
    const nextLesson = curLessons.find(l => !completed.includes(l.id));
    const continueBtn = document.getElementById("continueBtn");
    if (continueBtn){
      if (nextLesson){
        continueBtn.href = `lessons.html#${p.level}`;
        continueBtn.textContent = `Continue: ${nextLesson.title} →`;
      } else {
        continueBtn.href = `roadmap.html#${p.level}`;
        continueBtn.textContent = `${p.level} complete — view roadmap →`;
      }
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (!document.getElementById("dashName")) return;
    render();
  });
})();
