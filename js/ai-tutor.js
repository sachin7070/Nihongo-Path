/* ============================================================
   AI TUTOR — a lightweight, fully client-side study assistant.
   This simulates tutor responses using the site's own JLPT
   dataset (grammar/vocab lookups + canned coaching patterns).
   No external API key or network call is required to demo it.
   ============================================================ */
(function(){
  "use strict";

  function findGrammar(query){
    for (const lvl of LEVEL_ORDER){
      const hit = npGetAllGrammar(lvl).find(g => query.includes(g.title.replace(/~|～/g,"")) || g.title.replace(/~|～/g,"").includes(query));
      if (hit) return { lvl, hit };
    }
    return null;
  }
  function findVocab(query){
    for (const lvl of LEVEL_ORDER){
      const hit = npGetAllVocab(lvl).find(v => query.includes(v.jp) || query.toLowerCase().includes(v.reading) || v.meaning.toLowerCase().includes(query.toLowerCase()));
      if (hit) return { lvl, hit };
    }
    return null;
  }

  function randomQuizQuestion(){
    const lvl = LEVEL_ORDER[Math.floor(Math.random()*LEVEL_ORDER.length)];
    const pool = npGetAllQuizQuestions(lvl);
    const q = pool[Math.floor(Math.random()*pool.length)];
    return `Pop quiz (${lvl})! ${q.q}\n\n${q.options.map((o,i)=>`${String.fromCharCode(65+i)}. ${o}`).join("  ")}\n\n(Reply with the letter you think is correct!)`;
  }

  /* ---------------- Role-play scenarios ----------------
     Not a real AI conversation — a scripted practice dialogue with
     a few branching, keyword-matched responses per scenario, staying
     in character. Honest about what it is: structured practice, not
     open-ended AI chat. */
  const SCENARIOS = {
    restaurant: {
      label: "🍽️ Restaurant",
      opening: "いらっしゃいませ！何名様ですか。(Welcome! How many people?)",
      branches: [
        { keys:["一人","ひとり","1"], reply:"かしこまりました。お一人様ですね。こちらへどうぞ。ご注文はお決まりですか。" },
        { keys:["二人","ふたり","2"], reply:"かしこまりました。お二人様ですね。こちらへどうぞ。メニューをご覧ください。" },
        { keys:["ください","お願いします","注文"], reply:"かしこまりました。少々お待ちください。お飲み物はいかがですか。" },
        { keys:["いくら","値段"], reply:"ラーメンは八百円、カレーは七百円です。" },
      ],
      fallback:"すみません、もう一度お願いします。(Sorry, could you say that again?)"
    },
    hotel: {
      label: "🏨 Hotel",
      opening: "いらっしゃいませ、ホテル富士でございます。チェックインですか。(Welcome to Hotel Fuji. Checking in?)",
      branches: [
        { keys:["はい","チェックイン"], reply:"お名前をお願いします。予約はございますか。" },
        { keys:["予約","よやく"], reply:"少々お待ちください。…お待たせしました。お部屋は301号室です。鍵をどうぞ。" },
        { keys:["朝ご飯","朝食"], reply:"朝食は一階のレストランで、七時から九時までです。" },
      ],
      fallback:"すみません、もう一度おっしゃっていただけますか。"
    },
    airport: {
      label: "✈️ Airport",
      opening: "パスポートを見せてください。どちらまで行かれますか。(Please show your passport. Where are you flying to?)",
      branches: [
        { keys:["東京","大阪","日本"], reply:"かしこまりました。搭乗券をどうぞ。ゲートは25番です。" },
        { keys:["荷物","スーツケース"], reply:"荷物はこちらに置いてください。重さを確認します。" },
        { keys:["何時","時間"], reply:"搭乗は十時半からです。" },
      ],
      fallback:"すみません、もう一度お願いします。"
    },
    shopping: {
      label: "🛍️ Shopping",
      opening: "いらっしゃいませ。何かお探しですか。(Welcome. Are you looking for something?)",
      branches: [
        { keys:["靴","服","かばん"], reply:"こちらのコーナーにございます。サイズは何をお探しですか。" },
        { keys:["いくら","値段"], reply:"こちらは五千円になります。今、セール中で二割引きです。" },
        { keys:["試着"], reply:"はい、試着室はあちらです。どうぞ。" },
      ],
      fallback:"すみません、もう一度お願いします。"
    },
    hospital: {
      label: "🏥 Hospital",
      opening: "どうしましたか。(What's wrong?)",
      branches: [
        { keys:["頭","熱","痛い"], reply:"いつからその症状がありますか。お薬は飲みましたか。" },
        { keys:["昨日","今朝","二日"], reply:"分かりました。お薬を出しますので、一日三回飲んでください。" },
        { keys:["ありがとう"], reply:"お大事に。何かあれば、また来てください。" },
      ],
      fallback:"もう少し詳しく教えてください。"
    },
    interview: {
      label: "💼 Job Interview",
      opening: "本日はお越しいただき、ありがとうございます。自己紹介をお願いできますか。(Thank you for coming today. Could you introduce yourself?)",
      branches: [
        { keys:["名前","です","出身"], reply:"ありがとうございます。当社を志望した理由を教えてください。" },
        { keys:["理由","志望"], reply:"なるほど。あなたの長所は何ですか。" },
        { keys:["長所","得意"], reply:"よく分かりました。何か質問はありますか。" },
      ],
      fallback:"もう少し詳しく教えていただけますか。"
    },
    phone: {
      label: "📞 Phone Call",
      opening: "もしもし、田中商事でございます。(Hello, this is Tanaka Trading Company.)",
      branches: [
        { keys:["田中","さん","お願いします"], reply:"少々お待ちください。……お待たせしました。田中です。" },
        { keys:["予約","変更"], reply:"かしこまりました。いつに変更なさいますか。" },
        { keys:["ありがとう","失礼します"], reply:"かしこまりました。失礼いたします。" },
      ],
      fallback:"すみません、もう一度お願いできますか。"
    },
  };
  let activeScenario = null;

  function startScenario(key){
    activeScenario = key;
    const s = SCENARIOS[key];
    appendMessage(`📍 Role-play started: **${s.label}**. Reply in Japanese and stay in the scene — say "とめて" (stop) anytime to end.`, "bot");
    setTimeout(() => appendMessage(s.opening, "bot"), 400);
  }

  function scenarioReply(msg){
    const s = SCENARIOS[activeScenario];
    if (/とめて|stop|やめる|end/i.test(msg)){
      activeScenario = null;
      return "役割練習を終了しました。(Role-play ended.) How did that feel? Ask me to explain any word or grammar you saw.";
    }
    const hit = s.branches.find(b => b.keys.some(k => msg.includes(k)));
    return hit ? hit.reply : s.fallback;
  }

  /* ---------------- End role-play scenarios ---------------- */

  function generateReply(msg){
    if (activeScenario) return scenarioReply(msg.trim());

    const text = msg.trim();
    const lower = text.toLowerCase();

    if (/^[a-dA-D]$/.test(text)) return "Nice try! Head over to the Quizzes page any time you want instant scoring with full explanations. 📝";

    if (lower.includes("quiz me") || lower.includes("test me")) return randomQuizQuestion();

    const g = findGrammar(text);
    if (g) return `📘 **${g.hit.title}** (${g.lvl})\nPattern: ${g.hit.pattern}\nMeaning: ${g.hit.meaning}\nExample: ${g.hit.example}`;

    const v = findVocab(text);
    if (v) return `🈶 **${v.hit.jp}** (${v.hit.reading}) — ${v.hit.meaning} · ${v.lvl}\nExample: ${v.hit.example}\n(${v.hit.exampleMeaning})`;

    if (lower.includes("correct") && lower.includes("sentence")) return "Paste the Japanese sentence you'd like checked and I'll point out anything that sounds unnatural — particles, verb conjugation, or word order are the most common spots to double-check.";

    if (lower.startsWith("translate")) return "Send me the Japanese or English text right after 'translate:' and I'll walk through it phrase by phrase so you can see the grammar, not just the answer.";

    if (lower.includes("hiragana") || lower.includes("katakana")) return "Hiragana and katakana each have 46 base characters. Hiragana is used for native Japanese grammar/words, katakana mostly for loanwords and emphasis. Try the Practice → Writing tab to trace them stroke by stroke!";

    if (lower.includes("jlpt") && (lower.includes("which level") || lower.includes("what level"))) return "A rough guide: N5–N4 if you know basic greetings and can read simple sentences; N3 if you can follow everyday conversation; N2 if you read newspapers comfortably; N1 if you can follow debates and literature. Take a Quick Quiz on each level's page to confirm where you land!";

    if (lower.includes("study plan") || lower.includes("how do i start")) return "Here's a simple weekly rhythm: 15 min new Kanji/Vocab (Lessons) → 15 min Flashcards review → 20 min Practice (mix Listening/Speaking) → 1 Quick Quiz. Check your Dashboard streak to stay accountable!";

    if (lower.includes("thank")) return "どういたしまして！(You're welcome!) Keep going — every lesson is a step closer to your next torii gate. 🎏";

    // default: pull a relevant vocab/grammar tip
    const lvl = LEVEL_ORDER[Math.floor(Math.random()*LEVEL_ORDER.length)];
    const gPool = npGetAllGrammar(lvl);
    const g2 = gPool[Math.floor(Math.random()*gPool.length)];
    return `I might not have a direct answer for that yet, but here's something useful for ${lvl}:\n📘 ${g2.title} — ${g2.meaning}\nExample: ${g2.example}\n\nYou can also ask me things like "explain ~ている", "what does 経験 mean", or "quiz me"!`;
  }

  function appendMessage(text, who){
    const log = document.getElementById("chatLog");
    const div = document.createElement("div");
    div.className = "msg " + who;
    div.innerHTML = text.replace(/\n/g,"<br>").replace(/\*\*(.*?)\*\*/g,"<b>$1</b>");
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
    return div;
  }

  function botTyping(){
    const log = document.getElementById("chatLog");
    const div = document.createElement("div");
    div.className = "msg bot";
    div.innerHTML = `<div class="typing-dots"><i></i><i></i><i></i></div>`;
    log.appendChild(div);
    log.scrollTop = log.scrollHeight;
    return div;
  }

  function send(text){
    if (!text.trim()) return;
    appendMessage(text, "user");
    const typing = botTyping();
    const delay = 500 + Math.random()*500;
    setTimeout(() => {
      typing.remove();
      appendMessage(generateReply(text), "bot");
      if (window.NPAuth && window.NPAuth.getCurrentUser()) window.NPAuth.logActivity(2, 1);
    }, delay);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("chatInputRow");
    if (!form) return;
    const input = document.getElementById("chatInput");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      send(input.value);
      input.value = "";
    });
    document.querySelectorAll(".chat-preset[data-prompt]").forEach(btn => {
      btn.addEventListener("click", () => { send(btn.dataset.prompt || btn.textContent); });
    });
    document.querySelectorAll(".chat-preset[data-scenario]").forEach(btn => {
      btn.addEventListener("click", () => { startScenario(btn.dataset.scenario); });
    });
  });
})();
