# Nihongo Path — JLPT N5–N1 Learning Website

A complete, production-ready, multi-page website for learning Japanese
from absolute beginner (N5) to advanced (N1), covering all four core
skills: **speaking, listening, reading, and writing**.

Pure HTML/CSS/JS — no build step, no server required. Open `index.html`
or serve the folder with any static file server.

## Quick start

```bash
# from inside the nihongo-path folder
python3 -m http.server 8080
# then open http://localhost:8080
```

Or just double-click `index.html` (a couple of features — SpeechRecognition
mic input in Practice → Speaking — require `http(s)://` or `localhost`,
not the `file://` protocol, due to browser security restrictions).

## Folder structure

```
nihongo-path/
├── index.html          Homepage — hero, four skills, roadmap preview
├── roadmap.html         Interactive JLPT N5–N1 torii-gate roadmap + syllabus
├── lessons.html          Kanji / Vocabulary / Grammar / Pronunciation lessons
├── practice.html         Speaking, Listening, Reading, Writing practice
├── flashcards.html       Spaced-repetition flashcard decks
├── quizzes.html          Quick quizzes + timed JLPT-format mock tests
├── ai-tutor.html         Chat-style AI study assistant
├── dashboard.html        Student dashboard (auth required)
├── login.html / signup.html   Client-side simulated authentication
├── css/
│   ├── base.css          Design tokens, resets, typography, buttons, cards
│   ├── layout.css        Header, footer, hero, sakura petal ambiance
│   └── components.css    Roadmap gates, tabs, flashcards, quizzes, dashboard, chat, forms
└── js/
    ├── data/levels.js     All JLPT content: kanji, vocab, grammar, reading, listening, quizzes
    ├── main.js            Theme toggle, mobile nav, sakura petals, scroll reveal, speech helper
    ├── auth.js             Simulated signup/login/session + per-user progress storage
    ├── lessons.js          Renders lesson lists, tracks completion
    ├── practice.js          Speaking (SpeechRecognition), listening, reading, writing canvas
    ├── flashcards.js        Flip-card deck + lightweight SRS grading
    ├── quizzes.js            Quiz/mock test engine, timers, scoring, history
    ├── dashboard.js          Stats, streak heatmap, skill balance, badges
    └── ai-tutor.js            Rule-based tutor that answers from the JLPT dataset
```

## Design

- **Palette**: ai-zome indigo, torii vermillion, sakura pink, washi cream,
  sumi ink, antique gold — full light/dark theme via CSS variables.
- **Type**: Shippori Mincho (display) + Zen Kaku Gothic New (body) +
  JetBrains Mono (data/kanji counts) — real Japanese-script-aware Google Fonts.
- **Signature element**: the torii-gate roadmap — five gates from N5 to N1,
  each unlocking as the previous is progressed, with a drifting sakura-petal
  ambiance across every page.
- Fully responsive (mobile nav drawer, stacked grids), dark/light mode,
  reduced-motion support, and visible keyboard focus states throughout.

## How the "backend" works (important)

This is a **fully static, client-only** site. Accounts, progress, XP,
streaks, quiz history, and flashcard mastery are stored in the browser's
`localStorage` — there is no server or database. This makes the whole
thing runnable anywhere instantly, but data is per-browser and not
synced across devices. To go to production with real accounts:

1. Replace the internals of `js/auth.js` (`signup`, `login`, `logout`,
   `getCurrentUser`, `updateProgress`) with real API calls (e.g. to your
   own backend or Firebase/Supabase/Auth0).
2. Keep the same function signatures — every other page only calls
   `window.NPAuth.*`, so no other file needs to change.

## N5: structured like Genki I, mapped to the full JLPT N5 syllabus

N5 has **30 lessons across five sections**, organized to cover every category in a comprehensive JLPT N5 syllabus — writing systems, pronunciation, ~700–900 core vocabulary words, culture, and practical survival Japanese — not just grammar and kanji.

**✍️ Start Here: Writing Systems (4 lessons)** — because you can't read or write anything else until you know the scripts, the same way you'd need the alphabet before reading English:
- Hiragana (all 46 base characters + dakuten/handakuten/small っ/long vowels/combinations)
- Katakana (all 46 base characters + when to use it + extended sounds for loanwords)
- How Kanji Works (on'yomi vs kun'yomi, stroke order, radicals — illustrated with simple pictographic kanji)
- Pronunciation & Rhythm (mora timing, pitch-accent minimal pairs like 雨/飴 and 箸/橋, vowel devoicing, shadowing)

**📘 Core Course (12 lessons)** — follows the same lesson sequence and grammar progression as *Genki: An Integrated Course in Elementary Japanese I* — the world's most widely used JLPT N5 textbook (its own publisher states that completing Genki I brings a learner to JLPT N5 level). All dialogues, example sentences, vocabulary, and exercises are original, written fresh for this site — only the proven lesson order and grammar coverage is used as a reference:

1. New Friends — は/です, question か, Noun の Noun
2. Shopping — これ/それ/あれ/どれ, ここ/そこ/あそこ/どこ, いくらですか, numbers
3. Making a Date — ます-form, frequency adverbs, から, time に
4. The First Date — あります/います, location, past tense (でした/ました)
5. A Trip to Okinawa — i-adjectives, na-adjectives, 好き/嫌い
6. A Day in Robert's Life — て-form, てください, ています, てもいい/てはいけません
7. Family Picture — あげる/くれる/もらう, ている (state), 〜に行く
8. Barbecue — plain/short forms, と思います, と言っていました
9. Kabuki — relative clauses, past short forms, んです, なら
10. Winter Vacation Plans — comparisons (より/一番), の (nominalizer), のに
11. After the Vacation — てしまう, 始める, Noun や Noun, emphatic も
12. How Are You Feeling? — てほしい, かもしれない, はずだ, より

**✨ Bonus Vocabulary Lessons (12 lessons)** — covers the remaining topic checklist of a full N5 syllabus: Food & Dining, Clothing & Shopping, Body & Health, Hobbies & Free Time, Emotions & Describing People, Counters, Time/Calendar/Age, Body Parts/Colors/Animals/Nature, Weather/Transportation/Directions, House/Technology/Daily Objects, Countries/Nationalities/Question Words, and Useful Particles & Conjunctions (ね/よ, ので vs から, そして/でも/それから/だから).

**🎎 Japanese Culture & Etiquette (1 lesson)** — bowing, removing shoes, gift-giving (お土産), and dining phrases (いただきます / ご馳走様でした) — the real-world context grammar alone doesn't teach.

**🧭 Practical Japanese (1 lesson)** — survival Japanese for convenience stores, banks, post offices, pharmacies, hospitals, and asking for help or directions in an emergency.

The Lessons page visually separates all five sections with their own headers, icons, and per-section progress counters.


## The curriculum (N4–N1)

This is a **sequential course**, not a flat vocabulary list. Each JLPT level (N5–N1) is broken into structured lessons, and every lesson is freely browsable at any time (like a textbook) — nothing is hard-locked. Each lesson bundles:

- A themed set of **kanji** (reading, meaning, stroke count)
- **Vocabulary** with example sentences and translations
- **Grammar points** with pattern breakdowns and example usage
- A **reading passage** with comprehension questions
- A **listening drill** (native-ish audio via the browser's speech synthesis) with a comprehension question
- A **6-question check-quiz** — passing it (≥70%) marks the lesson "complete" on your dashboard and surfaces it as done on the Roadmap, though it never blocks access to content

Current totals across all 5 levels: **62 lessons, 474 kanji, 474 vocabulary items, 186 grammar points, 62 reading passages, 62 listening drills, and 372 quiz questions** — all hand-written and thematically organized. For example, N5 runs Greetings → Numbers → Time → Position → Family → School → Nature → Daily Verbs → Food → Clothing → Health → Hobbies → Emotions → Counters; N1 covers editorial writing, literary nuance, law/politics, philosophy, science/research, history, linguistics, formal speech, economics, bioethics, rhetoric, and art criticism.

Flashcards and the Quizzes/Mock Test pages pull from the **combined pool of all lessons in a level** (via the `npGetAllKanji`/`npGetAllVocab`/`npGetAllQuizQuestions` helpers in `js/data/levels.js`), so studying isn't limited to whichever lesson you're on — e.g. the N5 flashcard deck alone has 228 cards.

### Extending the curriculum further

All content lives in `js/data/levels.js` as `NIHONGO_DATA[level].lessons[]`. To add more lessons or grow existing ones, follow the existing per-lesson shape (`kanji`, `vocab`, `grammar`, `reading`, `listening`, `quiz`) — every page (Lessons, Flashcards, Quizzes, Practice, Roadmap, Dashboard) reads through the shared helper functions, so new lessons appear everywhere automatically without touching any other file.


## AI Tutor

`ai-tutor.html` ships with a lightweight rule-based assistant
(`js/ai-tutor.js`) that answers by searching the same JLPT dataset, so
the whole demo works offline with zero API keys. To connect a real LLM:
replace `generateReply()` in `js/ai-tutor.js` with a `fetch()` call to
your model of choice, keeping the same input/output contract
(string in → string out).

## Browser features used

- `speechSynthesis` — native-ish audio playback for kanji/vocab/sentences
  (no audio files needed).
- `SpeechRecognition` / `webkitSpeechRecognition` — live pronunciation
  practice in Practice → Speaking (Chrome-based browsers recommended).
- `<canvas>` — interactive kanji stroke-order writing practice.
- `localStorage` — accounts, theme preference, and all progress data.

## Platform features beyond lessons

- **Real spaced repetition** — Flashcards use an SM-2-style algorithm (interval, ease factor, due dates), not just a streak counter. Cards you know well get pushed weeks out; cards you miss come back the same day.
- **Dictionary** (`dictionary.html`) — a real search engine over every kanji, vocabulary word, and grammar point across all five levels, filterable by type and level.
- **Games** (`games.html`) — Kana Flash Match (timed multiple-choice) and Kana Typing Race (timed romaji input), pulling live from the Hiragana/Katakana lesson data, with local high scores.
- **Notes & Bookmarks** — every lesson has a private notes tab and a bookmark toggle; bookmarked lessons surface on your dashboard.
- **Certificates** — completing every lesson in a level unlocks a printable certificate of completion from the dashboard.
- **Role-play practice** in the AI Tutor — seven scripted scenario dialogues (restaurant, hotel, airport, shopping, hospital, job interview, phone call) that respond in-character to keywords in your Japanese replies.
- **PWA support** — a web manifest and service worker cache the app shell, so the site keeps working after your first visit even without a connection.
- **Word/Kanji of the Day** — a deterministic daily pick from the full curriculum, shown on the homepage.
- Audio playback speed control (0.6×–1.4×) on listening exercises.

### What's honestly out of scope for a static, downloadable site

This is a self-contained HTML/CSS/JS site with no backend, no database, and no bundled API keys — which is what makes it something you can download and run anywhere. That tradeoff means a few things a full commercial platform would have aren't included here, and adding them convincingly would require infrastructure this project doesn't have:

- **A true open-ended conversational AI tutor** (with memory, homework, grammar-mistake correction) needs a real LLM API call. The AI Tutor here is a fast, honest rule-based assistant plus scripted role-play — not a live model.
- **Animated per-character stroke order** needs authentic stroke-path data (e.g. KanjiVG) for hundreds of characters; this course uses a trace-over practice canvas instead.
- **Handwriting recognition** needs a trained ML model.
- **Real native-speaker audio** isn't bundled; the site uses the browser's built-in speech synthesis for all Japanese audio.
- **Video lessons, a full second N4–N1 syllabus expansion to N5's depth, business/anime/news Japanese tracks, and community features** are meaningful future scope, not included in this pass.

## Foundational sequence (Priority 1 fix)

N5's "Start Here" section now follows this exact progression before any content lesson begins:

1. Welcome & Your Study Plan — why learn Japanese, realistic difficulty expectations, per-level hour estimates, how to use this course
2. What Is Japanese? — three scripts, SOV word order, what each script is for, romaji as a stepping stone
3. Typing & Reading Japanese — installing a Japanese IME on Windows/Mac/iPhone/Android, how romaji-to-kana-to-kanji conversion works, reading mixed-script text
4. Hiragana (all 46 characters)
5. Katakana (all 46 characters)
6. Writing Conventions & Formality — punctuation, vertical vs. horizontal writing, formal vs. casual register, why Japanese has no spaces between words
7. How Kanji Works — on'yomi/kun'yomi, stroke order, radicals
8. Pronunciation & Rhythm — mora timing, pitch accent, vowel devoicing, shadowing

Each of these ends with its own check-quiz (functioning as the "Hiragana quiz" / "Katakana quiz" checkpoints), so there's a real gate before moving on, not just a read-through.

## Spiral review (Content Quality fix)

Quizzes now has a **Review Mode** tab, separate from Quick Quiz and Mock Test: it pulls questions exclusively from lessons you've already marked complete — across every level, not just your current one — so reinforcement of past material is a first-class feature, not an afterthought. Flashcards' SRS scheduling serves the same purpose for vocabulary specifically.

## Keyboard shortcuts

Flashcards support Space/Enter to flip a card and 1/2/3 to grade Again/Good/Easy, for faster review sessions without reaching for the mouse.



## 📜 License & Usage

**Copyright © 2026 Sachin. All Rights Reserved.**

Nihongo Path is **not an open-source project**.

The source code may be publicly viewable on GitHub, but viewing the repository does **not** grant permission to:

- Copy the project
- Republish the project
- Redistribute the source code
- Modify and publish derivative versions
- Reuse the project commercially
- Rebrand the project as another product
- Copy original educational content
- Host an identical or substantially similar version

Permission for additional use must be obtained from the copyright holder.

### Important

This repository is public for **transparency, portfolio, demonstration, and educational viewing**. GitHub cannot technically prevent visitors from cloning or downloading a public repository, so this notice is intended to define the permitted legal use rather than provide technical download protection.

Third-party libraries, fonts, datasets, or assets remain subject to their respective licenses.

---

## 👨‍💻 Author

**Sachin**

Built with ❤️ for Japanese language learners.

**Nihongo Path — 日本語への道**

> 一歩ずつ。  
> *Ippo zutsu — One step at a time.*

