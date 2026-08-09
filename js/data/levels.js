/* ============================================================
   NIHONGO PATH — JLPT N5→N1 CURRICULUM
   ------------------------------------------------------------
   This is a sequential, lesson-based course. Each level is
   broken into ordered lessons; a lesson unlocks only once the
   previous lesson's check-quiz is passed (>=70%). Every lesson
   bundles: kanji, vocabulary, grammar points, a reading passage
   with comprehension questions, a listening drill, and a 6-item
   check quiz that gates progress to the next lesson.

   Helper functions at the bottom flatten a level's lessons into
   combined kanji/vocab/grammar/quiz pools for Flashcards and the
   Quizzes & Mock Test pages, so nothing else needs lesson-aware
   logic beyond lessons.html itself.

   The dataset here is deliberately large; extend any lesson's
   arrays (or add new lesson objects) to keep growing the course —
   every page reads directly from this file.
   ============================================================ */

const NIHONGO_DATA = {};

/* ================= N5 — BEGINNER ================= */
/* ================= N5 — BEGINNER ================= */
/* Core Course (Lessons 1–12) follows the same proven 12-chapter
   syllabus and grammar sequence used by Genki I — the world's most
   widely used JLPT N5 textbook (its publisher states that finishing
   Genki I brings a learner to JLPT N5 level). All dialogues, example
   sentences, and exercises below are 100% original — written fresh
   for this course — while the lesson order and grammar coverage per
   lesson mirrors that well-established, effective sequence. Six
   further "Bonus" lessons after the core course add extra themed
   vocabulary (food, clothing, hobbies, emotions, counters) beyond
   the core syllabus. */
NIHONGO_DATA.N5 = {
  name:"N5", title:"Beginner", color:"n5",
  tagline:"The first torii gate — a complete beginner course, structured like Genki I, from hiragana to real conversation.",
  hours:"150 hrs", kanjiGoal:156, vocabGoal:856, grammarGoal:61,
  lessons:[
    {
      id:"n5-l-welcome", title:"Welcome & Your Study Plan", section:"script",
      kanji:[
        {char:"夢", on:"ム", kun:"ゆめ", meaning:"dream", strokes:13},
        {char:"力", on:"リョク", kun:"ちから", meaning:"power, effort", strokes:2},
        {char:"始", on:"シ", kun:"はじ.める", meaning:"to begin", strokes:8},
        {char:"続", on:"ゾク", kun:"つづ.く", meaning:"to continue", strokes:13},
      ],
      vocab:[
        {jp:"頑張る", reading:"ganbaru", meaning:"to do one's best, persevere", example:"日本語を頑張ります。", exampleReading:"Nihongo o ganbarimasu.", exampleMeaning:"I'll do my best at Japanese."},
        {jp:"目標", reading:"mokuhyou", meaning:"goal", example:"わたしの目標はN5に合格することです。", exampleReading:"Watashi no mokuhyou wa N5 ni goukaku suru koto desu.", exampleMeaning:"My goal is to pass N5."},
        {jp:"習慣", reading:"shuukan", meaning:"habit", example:"毎日勉強する習慣をつけます。", exampleReading:"Mainichi benkyou suru shuukan o tsukemasu.", exampleMeaning:"I'll build a habit of studying every day."},
        {jp:"継続", reading:"keizoku", meaning:"continuation, sticking with it", example:"継続は力なりです。", exampleReading:"Keizoku wa chikara nari desu.", exampleMeaning:"Continuity is strength (a common saying)."},
        {jp:"上達", reading:"joutatsu", meaning:"improvement (of a skill)", example:"日本語が上達しました。", exampleReading:"Nihongo ga joutatsu shimashita.", exampleMeaning:"My Japanese has improved."},
        {jp:"楽しむ", reading:"tanoshimu", meaning:"to enjoy", example:"勉強を楽しんでください。", exampleReading:"Benkyou o tanoshinde kudasai.", exampleMeaning:"Please enjoy studying."},
      ],
      grammar:[
        {title:"Why learn Japanese?", pattern:"— a note before you begin, not a grammar point —", meaning:"Whatever brought you here — travel, work, anime, family, or just the challenge — that reason is worth remembering on the days motivation dips. Japanese is spoken by about 125 million people and gives direct access to an enormous amount of literature, media, and history most translations never fully capture.", example:"There's no wrong reason to start."},
        {title:"Is Japanese actually difficult?", pattern:"Honest answer: parts are easier than you think, one part is genuinely hard", meaning:"Pronunciation is friendlier to most learners than, say, French or Mandarin — no tones to master, and a small, consistent sound inventory. Grammar is very logical and regular once particles click. The genuinely hard part is kanji volume — not any single character, just there being so many. This course front-loads the writing systems specifically so that difficulty is tackled early and deliberately, rather than becoming a wall later.", example:"Hiragana + katakana are fully learnable in 1–2 focused weeks. Kanji is a marathon, not a sprint."},
        {title:"How long does each JLPT level take?", pattern:"Rough, widely-cited study-hour estimates for a learner starting from zero", meaning:"These are approximate cumulative hours, not a promise — actual time varies a lot by study consistency and native language background.", example:"N5: ~150 hrs · N4: ~300 hrs · N3: ~450 hrs · N2: ~600 hrs · N1: ~900 hrs (all cumulative from zero)."},
        {title:"How to actually use this course", pattern:"Suggested weekly rhythm", meaning:"Consistency beats intensity. A sustainable rhythm: a little new material most days, mixed with review of what you already covered (use Quizzes → Review Mode, and Flashcards, which are both built around spaced repetition) so old material doesn't fade while you add new material.", example:"~20 min new lesson content + ~10 min flashcard review + occasional listening/speaking practice, most days of the week, beats one long weekly cram session."},
      ],
      reading:{
        title:"わたしの目標 (My goal)",
        passage:"わたしは日本語を勉強し始めました。まだ上手ではありませんが、毎日少しずつ頑張っています。目標はN5に合格することです。難しいこともありますが、日本語の勉強を楽しんでいます。継続すれば、きっと上達すると信じています。",
        translation:"I've started studying Japanese. I'm not good at it yet, but I'm doing my best little by little every day. My goal is to pass N5. There are difficult moments, but I'm enjoying studying Japanese. I believe that if I keep at it, I'll definitely improve.",
        questions:[
          {q:"この人の目標は何ですか。", options:["日本へ旅行すること","N5に合格すること","先生になること","本を書くこと"], answer:1},
          {q:"この人はどうやって勉強していますか。", options:["週末だけ","毎日少しずつ","一度に長時間","勉強していない"], answer:1},
        ]
      },
      listening:[{jp:"頑張ってください。応援しています。", translation:"Please do your best. I'm rooting for you.", question:"What is being expressed?", options:["A warning","Encouragement","A question","An apology"], answer:1}],
      quiz:[
        {q:"この課によると、日本語のどの部分が一番大変ですか。", options:["発音","漢字の量","文法","挨拶"], answer:1},
        {q:"N5合格までの目安の勉強時間は？", options:["約50時間","約150時間","約500時間","約1000時間"], answer:1},
        {q:"「継続は力なり」の意味に近いのは？", options:["急いだ方がいい","休むことが大切","続けることが力になる","一人で勉強すべき"], answer:2},
        {q:"「頑張る」の意味は？", options:["to give up","to do one's best","to rest","to forget"], answer:1},
        {q:"このコースで推奨されている勉強法は？", options:["一度に長時間、週一回","毎日少しずつ、復習も含めて","新しい内容だけ","漢字だけ集中する"], answer:1},
        {q:"「目標」の意味は？", options:["habit","goal","dream","effort"], answer:1},
      ]
    },
    {
      id:"n5-l-absolute-beginner", title:"What Is Japanese?", section:"script",
      kanji:[
        {char:"あ", on:"—", kun:"hiragana", meaning:"used for native Japanese grammar & words", strokes:0},
        {char:"ア", on:"—", kun:"katakana", meaning:"used for foreign loanwords & emphasis", strokes:0},
        {char:"字", on:"—", kun:"kanji", meaning:"used for core meaning-carrying words", strokes:0},
        {char:"a", on:"—", kun:"romaji", meaning:"the Latin-alphabet transcription — a stepping stone, not real Japanese writing", strokes:0},
      ],
      vocab:[
        {jp:"日本語", reading:"nihongo", meaning:"the Japanese language", example:"日本語を勉強しています。", exampleReading:"Nihongo o benkyou shite imasu.", exampleMeaning:"I'm studying Japanese."},
        {jp:"文字", reading:"moji", meaning:"character, written symbol", example:"日本語には三つの文字があります。", exampleReading:"Nihongo ni wa mittsu no moji ga arimasu.", exampleMeaning:"Japanese has three writing systems."},
        {jp:"文", reading:"bun", meaning:"sentence", example:"短い文を書きます。", exampleReading:"Mijikai bun o kakimasu.", exampleMeaning:"I'll write a short sentence."},
        {jp:"言葉", reading:"kotoba", meaning:"word, language", example:"新しい言葉を覚えます。", exampleReading:"Atarashii kotoba o oboemasu.", exampleMeaning:"I'll memorize a new word."},
      ],
      grammar:[
        {title:"Japanese uses three scripts together, in the same sentence", pattern:"Hiragana + Katakana + Kanji, mixed", meaning:"Unlike English's single alphabet, ordinary Japanese text freely mixes all three scripts in the same sentence: kanji for core words, hiragana for grammar and native words, katakana for foreign words. This looks intimidating at first, but each script has a clear, consistent job.", example:"わたしはコーヒーが好きです。 — わたし/が/好き/です = hiragana (grammar/native words), コーヒー = katakana (loanword \"coffee\"), 好 = kanji."},
        {title:"Japanese sentence order: Subject – Object – Verb", pattern:"Topic/Subject → Object → Verb (verb always comes last)", meaning:"English is Subject-Verb-Object ('I eat sushi'). Japanese is Subject-Object-Verb ('I sushi eat') — the verb always comes at the end of the sentence. Small words called particles (は, を, に, で...) attach after nouns to show their grammatical role, doing the job English does with word order.", example:"私は寿司を食べます。(Watashi wa sushi o tabemasu. — lit. 'I [topic] sushi [object] eat.')"},
        {title:"What each script is actually for", pattern:"Hiragana = grammar & native words · Katakana = foreign words & emphasis · Kanji = core meaning", meaning:"Hiragana (ひらがな) is a phonetic syllabary used for native Japanese grammar (verb endings, particles) and any native word without a common kanji. Katakana (カタカナ) is a second phonetic syllabary, visually more angular, used almost exclusively for foreign loanwords, foreign names, and emphasis. Kanji (漢字) are meaning-carrying characters borrowed from Chinese, used for the core nouns, verb stems, and adjective stems of the language.", example:"すし (native word, could use hiragana) vs コーヒー (foreign loanword, katakana) vs 食 (kanji, 'eat', carries meaning by itself)."},
        {title:"Romaji: a stepping stone, not a destination", pattern:"Romaji = Japanese written in the Latin alphabet (e.g. \"arigatou\")", meaning:"This course shows romaji next to almost everything specifically to help you get started — but real, fluent Japanese is never written in romaji. Native speakers do not use it. Treat romaji the way training wheels are treated on a bicycle: useful briefly, then something to move past as soon as you can read hiragana and katakana directly (which is genuinely achievable within your first couple of weeks).", example:"ありがとう is real Japanese. \"Arigatou\" is only a pronunciation aid for learners."},
      ],
      reading:{
        title:"にほんごってどんな言葉？(What kind of language is Japanese?)",
        passage:"にほんごには、みっつのもじがあります。ひらがな、カタカナ、かんじです。ぶんのじゅんばんもえいごとちがいます。どうしは、いつもぶんのさいごにきます。さいしょはむずかしくかんじますが、れんしゅうすればだんだんわかるようになります。",
        translation:"Japanese has three writing systems: hiragana, katakana, and kanji. The word order of sentences is also different from English. The verb always comes at the end of the sentence. At first it may feel difficult, but if you practice, you'll gradually come to understand it.",
        questions:[
          {q:"日本語にはいくつの文字がありますか。", options:["一つ","二つ","三つ","四つ"], answer:2},
          {q:"日本語の文で、動詞はどこにきますか。", options:["最初","真ん中","最後","決まっていない"], answer:2},
        ]
      },
      listening:[{jp:"にほんごを　べんきょうしています。", translation:"I am studying Japanese.", question:"What is the speaker doing?", options:["Teaching English","Studying Japanese","Traveling","Working"], answer:1}],
      quiz:[
        {q:"日本語の文字は何種類ありますか。", options:["1","2","3","4"], answer:2},
        {q:"日本語の基本的な語順は？", options:["主語-動詞-目的語","主語-目的語-動詞","動詞-主語-目的語","決まっていない"], answer:1},
        {q:"外来語（外国から来た言葉）を書くのに使う文字は？", options:["ひらがな","カタカナ","漢字","ローマ字"], answer:1},
        {q:"ローマ字とは何ですか。", options:["日本語の本当の文字","ラテン文字で書いた日本語（学習の補助）","漢字の一種","ひらがなの古い形"], answer:1},
        {q:"文法（動詞の活用や助詞）を書くのに主に使う文字は？", options:["ひらがな","カタカナ","漢字だけ","ローマ字"], answer:0},
        {q:"「コーヒー」がカタカナで書かれる理由は？", options:["漢字がないから","外来語（外国から来た言葉）だから","短い言葉だから","発音が簡単だから"], answer:1},
      ]
    },
    {
      id:"n5-l-typing", title:"Typing & Reading Japanese", section:"script",
      kanji:[
        {char:"打", on:"ダ", kun:"う.つ", meaning:"to type, hit", strokes:5},
        {char:"変", on:"ヘン", kun:"か.わる", meaning:"to change (変換=conversion)", strokes:9},
        {char:"換", on:"カン", kun:"か.える", meaning:"to exchange, convert", strokes:12},
        {char:"設", on:"セツ", kun:"もう.ける", meaning:"to set up, establish", strokes:11},
      ],
      vocab:[
        {jp:"ローマ字入力", reading:"roomaji nyuuryoku", meaning:"romaji input method (typing romaji to get kana)", example:"ローマ字入力を使っています。", exampleReading:"Roomaji nyuuryoku o tsukatte imasu.", exampleMeaning:"I use the romaji input method."},
        {jp:"変換", reading:"henkan", meaning:"conversion (turning typed kana into kanji)", example:"スペースキーで変換します。", exampleReading:"Supeesu kii de henkan shimasu.", exampleMeaning:"I convert with the space key."},
        {jp:"言語設定", reading:"gengo settei", meaning:"language settings", example:"言語設定で日本語を追加します。", exampleReading:"Gengo settei de nihongo o tsuika shimasu.", exampleMeaning:"I'll add Japanese in the language settings."},
        {jp:"全角", reading:"zenkaku", meaning:"full-width characters (Japanese-style)", example:"数字を全角で入力します。", exampleReading:"Suuji o zenkaku de nyuuryoku shimasu.", exampleMeaning:"I'll type the numbers in full-width."},
        {jp:"半角", reading:"hankaku", meaning:"half-width characters (Western-style)", example:"半角と全角の違いに注意してください。", exampleReading:"Hankaku to zenkaku no chigai ni chuui shite kudasai.", exampleMeaning:"Please pay attention to the difference between half-width and full-width."},
        {jp:"入力する", reading:"nyuuryoku suru", meaning:"to input, type", example:"ひらがなを入力します。", exampleReading:"Hiragana o nyuuryoku shimasu.", exampleMeaning:"I'll type in hiragana."},
      ],
      grammar:[
        {title:"Installing a Japanese keyboard (IME)", pattern:"Windows / Mac / iPhone / Android, each slightly different", meaning:"You don't need a physical Japanese keyboard — you type romaji on your normal keyboard and an IME (Input Method Editor) converts it. Windows: Settings → Time & Language → Language & region → Add a language → Japanese. Mac: System Settings → Keyboard → Input Sources → + → Japanese. iPhone: Settings → General → Keyboard → Add New Keyboard → Japanese (choose Romaji-Kana). Android: Settings → System → Languages & input → On-screen keyboard → Gboard → Languages → add Japanese.", example:"Once added, switch between languages with a keyboard shortcut (e.g. Windows key + Space on Windows) or a globe icon on phone keyboards."},
        {title:"How romaji typing actually works", pattern:"Type romaji → IME shows hiragana → press space → pick a kanji candidate → Enter to confirm", meaning:"You type romaji (e.g. \"nihongo\"), and it appears as hiragana (にほんご) automatically as you type. Pressing the space bar opens kanji conversion candidates for that hiragana; you pick the right one (arrow keys + Enter, or click) and it confirms. If you just press Enter without converting, it stays as plain hiragana — which is a perfectly valid way to type early on.", example:"nihongo → にほんご → [space] → 日本語 → [Enter] confirms 日本語."},
        {title:"Reading mixed-script text: a practical strategy", pattern:"Segment by script as you read", meaning:"When a sentence mixes all three scripts, your eye can use the script changes as free word-boundary signals (something English spacing does for you automatically). A run of kanji is usually one meaningful chunk; hiragana around it is almost always grammar (particles, verb endings); katakana marks a loanword.", example:"私は毎日コーヒーを飲みます。→ 私(I) / は(topic particle) / 毎日(every day, kanji chunk) / コーヒー(coffee, katakana=loanword) / を(object particle) / 飲みます(drink, kanji+hiragana verb)."},
      ],
      reading:{
        title:"キーボードの設定 (Setting up the keyboard)",
        passage:"スマホで日本語を勉強するなら、日本語のキーボードを設定したほうがいいです。設定から言語を追加して、ローマ字入力を選びます。「にほんご」と打ちたいときは、「nihongo」と入力します。漢字に変換したいときは、スペースキーを押してください。",
        translation:"If you're studying Japanese on your phone, it's a good idea to set up a Japanese keyboard. Add the language from settings and choose romaji input. When you want to type \"nihongo,\" you input \"nihongo.\" When you want to convert to kanji, please press the space key.",
        questions:[
          {q:"日本語を入力する前に何をしますか。", options:["漢字を覚える","キーボードを設定する","辞書を買う","先生に聞く"], answer:1},
          {q:"漢字に変換したいとき、何を押しますか。", options:["エンターキー","スペースキー","シフトキー","矢印キー"], answer:1},
        ]
      },
      listening:[{jp:"スペースキーを押して、漢字に変換してください。", translation:"Please press the space key to convert to kanji.", question:"What is the instruction?", options:["Press Enter to save","Press space to convert to kanji","Delete the text","Switch keyboards"], answer:1}],
      quiz:[
        {q:"日本語を入力する主な方法は？", options:["専用のキーボードを買う","ローマ字入力でIMEを使う","漢字を手で描く","翻訳アプリを使うだけ"], answer:1},
        {q:"かなから漢字に変換するときに押すキーは？", options:["エンター","スペース","シフト","タブ"], answer:1},
        {q:"「変換」の意味は？", options:["input","conversion","deletion","language"], answer:1},
        {q:"iPhoneで日本語キーボードを追加する場所は？", options:["設定＞一般＞キーボード","設定＞Wi-Fi","設定＞バッテリー","App Store"], answer:0},
        {q:"「全角」の意味は？", options:["half-width characters","full-width characters","no characters","only numbers"], answer:1},
        {q:"混ざった文字（漢字・ひらがな・カタカナ）を読むコツは？", options:["すべて無視する","文字の種類で区切りを判断する","ローマ字に変換してから読む","漢字だけ読む"], answer:1},
      ]
    },
    {
      id:"n5-l0-hiragana", title:"Hiragana ひらがな", section:"script",
      kanji:[
        {char:"あ", on:"—", kun:"a", meaning:"vowel \"a\"", strokes:3},
        {char:"い", on:"—", kun:"i", meaning:"vowel \"i\"", strokes:2},
        {char:"う", on:"—", kun:"u", meaning:"vowel \"u\"", strokes:2},
        {char:"え", on:"—", kun:"e", meaning:"vowel \"e\"", strokes:2},
        {char:"お", on:"—", kun:"o", meaning:"vowel \"o\"", strokes:3},
        {char:"か", on:"—", kun:"ka", meaning:"syllable \"ka\"", strokes:3},
        {char:"き", on:"—", kun:"ki", meaning:"syllable \"ki\"", strokes:4},
        {char:"く", on:"—", kun:"ku", meaning:"syllable \"ku\"", strokes:1},
        {char:"け", on:"—", kun:"ke", meaning:"syllable \"ke\"", strokes:3},
        {char:"こ", on:"—", kun:"ko", meaning:"syllable \"ko\"", strokes:2},
        {char:"さ", on:"—", kun:"sa", meaning:"syllable \"sa\"", strokes:3},
        {char:"し", on:"—", kun:"shi", meaning:"syllable \"shi\"", strokes:1},
        {char:"す", on:"—", kun:"su", meaning:"syllable \"su\"", strokes:2},
        {char:"せ", on:"—", kun:"se", meaning:"syllable \"se\"", strokes:3},
        {char:"そ", on:"—", kun:"so", meaning:"syllable \"so\"", strokes:1},
        {char:"た", on:"—", kun:"ta", meaning:"syllable \"ta\"", strokes:4},
        {char:"ち", on:"—", kun:"chi", meaning:"syllable \"chi\"", strokes:2},
        {char:"つ", on:"—", kun:"tsu", meaning:"syllable \"tsu\"", strokes:1},
        {char:"て", on:"—", kun:"te", meaning:"syllable \"te\"", strokes:1},
        {char:"と", on:"—", kun:"to", meaning:"syllable \"to\"", strokes:2},
        {char:"な", on:"—", kun:"na", meaning:"syllable \"na\"", strokes:4},
        {char:"に", on:"—", kun:"ni", meaning:"syllable \"ni\"", strokes:3},
        {char:"ぬ", on:"—", kun:"nu", meaning:"syllable \"nu\"", strokes:2},
        {char:"ね", on:"—", kun:"ne", meaning:"syllable \"ne\"", strokes:2},
        {char:"の", on:"—", kun:"no", meaning:"syllable \"no\"", strokes:1},
        {char:"は", on:"—", kun:"ha", meaning:"syllable \"ha\"", strokes:3},
        {char:"ひ", on:"—", kun:"hi", meaning:"syllable \"hi\"", strokes:1},
        {char:"ふ", on:"—", kun:"fu", meaning:"syllable \"fu\"", strokes:4},
        {char:"へ", on:"—", kun:"he", meaning:"syllable \"he\"", strokes:1},
        {char:"ほ", on:"—", kun:"ho", meaning:"syllable \"ho\"", strokes:4},
        {char:"ま", on:"—", kun:"ma", meaning:"syllable \"ma\"", strokes:3},
        {char:"み", on:"—", kun:"mi", meaning:"syllable \"mi\"", strokes:2},
        {char:"む", on:"—", kun:"mu", meaning:"syllable \"mu\"", strokes:3},
        {char:"め", on:"—", kun:"me", meaning:"syllable \"me\"", strokes:2},
        {char:"も", on:"—", kun:"mo", meaning:"syllable \"mo\"", strokes:3},
        {char:"や", on:"—", kun:"ya", meaning:"syllable \"ya\"", strokes:3},
        {char:"ゆ", on:"—", kun:"yu", meaning:"syllable \"yu\"", strokes:2},
        {char:"よ", on:"—", kun:"yo", meaning:"syllable \"yo\"", strokes:2},
        {char:"ら", on:"—", kun:"ra", meaning:"syllable \"ra\"", strokes:2},
        {char:"り", on:"—", kun:"ri", meaning:"syllable \"ri\"", strokes:2},
        {char:"る", on:"—", kun:"ru", meaning:"syllable \"ru\"", strokes:1},
        {char:"れ", on:"—", kun:"re", meaning:"syllable \"re\"", strokes:2},
        {char:"ろ", on:"—", kun:"ro", meaning:"syllable \"ro\"", strokes:1},
        {char:"わ", on:"—", kun:"wa", meaning:"syllable \"wa\"", strokes:2},
        {char:"を", on:"—", kun:"wo/o", meaning:"object particle \"o\"", strokes:3},
        {char:"ん", on:"—", kun:"n", meaning:"syllabic \"n\"", strokes:1},
      ],
      vocab:[
        {jp:"あさ", reading:"asa", meaning:"morning", example:"あさ、がっこうへいきます。", exampleReading:"Asa, gakkou e ikimasu.", exampleMeaning:"In the morning, I go to school."},
        {jp:"いぬ", reading:"inu", meaning:"dog", example:"いぬがすきです。", exampleReading:"Inu ga suki desu.", exampleMeaning:"I like dogs."},
        {jp:"うみ", reading:"umi", meaning:"sea", example:"うみはきれいです。", exampleReading:"Umi wa kirei desu.", exampleMeaning:"The sea is beautiful."},
        {jp:"えき", reading:"eki", meaning:"station", example:"えきであいましょう。", exampleReading:"Eki de aimashou.", exampleMeaning:"Let's meet at the station."},
        {jp:"かぞく", reading:"kazoku", meaning:"family", example:"かぞくがだいすきです。", exampleReading:"Kazoku ga daisuki desu.", exampleMeaning:"I love my family."},
        {jp:"がっこう", reading:"gakkou", meaning:"school (with dakuten が + small っ)", example:"まいにちがっこうへいきます。", exampleReading:"Mainichi gakkou e ikimasu.", exampleMeaning:"I go to school every day."},
        {jp:"おかあさん", reading:"okaasan", meaning:"mother (long vowel あ)", example:"おかあさんはやさしいです。", exampleReading:"Okaasan wa yasashii desu.", exampleMeaning:"Mother is kind."},
        {jp:"りょこう", reading:"ryokou", meaning:"trip (combination りょ)", example:"りょこうがすきです。", exampleReading:"Ryokou ga suki desu.", exampleMeaning:"I like traveling."},
      ],
      grammar:[
        {title:"Dakuten ゛ and Handakuten ゜", pattern:"か→が　さ→ざ　た→だ　は→ば→ぱ", meaning:"Small marks added to certain hiragana change their sound: ゛ (dakuten) turns k→g, s→z, t→d, h→b; ゜ (handakuten) turns h→p. These aren't separate characters to memorize from scratch — they're the same base shapes you already know, just voiced.", example:"かき (kaki, persimmon) vs かぎ (kagi, key) — only the dakuten differs."},
        {title:"Small っ — the sokuon (double consonant)", pattern:"Small っ before a consonant doubles it", meaning:"A small っ inserted between syllables creates a brief pause, doubling the following consonant sound in romaji.", example:"がっこう (gakkou, school) — note the doubled 'k'. Compare がこう, which isn't a real word."},
        {title:"Long vowels", pattern:"あ/い/う/え/お row repeated, or え+い, お+う", meaning:"Japanese distinguishes short and long vowel sounds — holding a vowel twice as long can completely change a word's meaning. Long お is often written お+う.", example:"おばさん (obasan, aunt) vs おばあさん (obaasan, grandmother) — the long あ changes the meaning entirely."},
        {title:"Combination sounds (ya/yu/yo)", pattern:"き/し/ち/に/ひ/み/り + small ゃ/ゅ/ょ", meaning:"Combining an い-row character with a small や/ゆ/よ creates a single blended syllable (きゃ=kya, not ki-ya).", example:"りょこう (ryokou, trip), じゃあ (jaa, well then), しゃしん (shashin, photo)."},
      ],
      reading:{
        title:"はじめてのひらがな (My first hiragana)",
        passage:"わたしはがくせいです。まいにちがっこうへいきます。あさごはんをたべて、でんしゃにのります。ともだちとひるごはんをたべます。がっこうはたのしいです。",
        translation:"I am a student. I go to school every day. I eat breakfast and get on the train. I eat lunch with my friend. School is fun.",
        questions:[
          {q:"「がっこう」は何で行きますか。", options:["あるいて","でんしゃ","バス","タクシー"], answer:1},
          {q:"だれとひるごはんをたべますか。", options:["かぞく","せんせい","ともだち","ひとり"], answer:2},
        ]
      },
      listening:[{jp:"わたしのなまえは　たなかです。", translation:"My name is Tanaka.", question:"What is being introduced?", options:["A place","A name","A food","A time"], answer:1}],
      quiz:[
        {q:"「あ」のローマ字は？", options:["a","i","u","e"], answer:0},
        {q:"「か」に゛（だくてん）をつけると？", options:["が","ぱ","さ","た"], answer:0},
        {q:"「がっこう」の小さい「っ」の役割は？", options:["伸ばす","詰まる（子音を重ねる）","何もしない","母音を変える"], answer:1},
        {q:"「おかあさん」の「あ」が二つある理由は？", options:["間違い","長母音（伸ばす音）","強調","複数形"], answer:1},
        {q:"「りょこう」の「りょ」はどうやって作りますか。", options:["り＋小さいょ","ろ＋う","り＋よ（大きい）","わからない"], answer:0},
        {q:"「ん」の読み方は？", options:["n","nu","na","no"], answer:0},
      ]
    },
    {
      id:"n5-l0-katakana", title:"Katakana カタカナ", section:"script",
      kanji:[
        {char:"ア", on:"—", kun:"a", meaning:"vowel \"a\"", strokes:2},
        {char:"イ", on:"—", kun:"i", meaning:"vowel \"i\"", strokes:2},
        {char:"ウ", on:"—", kun:"u", meaning:"vowel \"u\"", strokes:3},
        {char:"エ", on:"—", kun:"e", meaning:"vowel \"e\"", strokes:3},
        {char:"オ", on:"—", kun:"o", meaning:"vowel \"o\"", strokes:3},
        {char:"カ", on:"—", kun:"ka", meaning:"syllable \"ka\"", strokes:2},
        {char:"キ", on:"—", kun:"ki", meaning:"syllable \"ki\"", strokes:3},
        {char:"ク", on:"—", kun:"ku", meaning:"syllable \"ku\"", strokes:2},
        {char:"ケ", on:"—", kun:"ke", meaning:"syllable \"ke\"", strokes:3},
        {char:"コ", on:"—", kun:"ko", meaning:"syllable \"ko\"", strokes:2},
        {char:"サ", on:"—", kun:"sa", meaning:"syllable \"sa\"", strokes:3},
        {char:"シ", on:"—", kun:"shi", meaning:"syllable \"shi\"", strokes:3},
        {char:"ス", on:"—", kun:"su", meaning:"syllable \"su\"", strokes:2},
        {char:"セ", on:"—", kun:"se", meaning:"syllable \"se\"", strokes:2},
        {char:"ソ", on:"—", kun:"so", meaning:"syllable \"so\"", strokes:2},
        {char:"タ", on:"—", kun:"ta", meaning:"syllable \"ta\"", strokes:3},
        {char:"チ", on:"—", kun:"chi", meaning:"syllable \"chi\"", strokes:3},
        {char:"ツ", on:"—", kun:"tsu", meaning:"syllable \"tsu\"", strokes:3},
        {char:"テ", on:"—", kun:"te", meaning:"syllable \"te\"", strokes:3},
        {char:"ト", on:"—", kun:"to", meaning:"syllable \"to\"", strokes:2},
        {char:"ナ", on:"—", kun:"na", meaning:"syllable \"na\"", strokes:2},
        {char:"ニ", on:"—", kun:"ni", meaning:"syllable \"ni\"", strokes:2},
        {char:"ヌ", on:"—", kun:"nu", meaning:"syllable \"nu\"", strokes:2},
        {char:"ネ", on:"—", kun:"ne", meaning:"syllable \"ne\"", strokes:4},
        {char:"ノ", on:"—", kun:"no", meaning:"syllable \"no\"", strokes:1},
        {char:"ハ", on:"—", kun:"ha", meaning:"syllable \"ha\"", strokes:2},
        {char:"ヒ", on:"—", kun:"hi", meaning:"syllable \"hi\"", strokes:2},
        {char:"フ", on:"—", kun:"fu", meaning:"syllable \"fu\"", strokes:1},
        {char:"ヘ", on:"—", kun:"he", meaning:"syllable \"he\"", strokes:1},
        {char:"ホ", on:"—", kun:"ho", meaning:"syllable \"ho\"", strokes:4},
        {char:"マ", on:"—", kun:"ma", meaning:"syllable \"ma\"", strokes:2},
        {char:"ミ", on:"—", kun:"mi", meaning:"syllable \"mi\"", strokes:3},
        {char:"ム", on:"—", kun:"mu", meaning:"syllable \"mu\"", strokes:2},
        {char:"メ", on:"—", kun:"me", meaning:"syllable \"me\"", strokes:2},
        {char:"モ", on:"—", kun:"mo", meaning:"syllable \"mo\"", strokes:3},
        {char:"ヤ", on:"—", kun:"ya", meaning:"syllable \"ya\"", strokes:2},
        {char:"ユ", on:"—", kun:"yu", meaning:"syllable \"yu\"", strokes:2},
        {char:"ヨ", on:"—", kun:"yo", meaning:"syllable \"yo\"", strokes:3},
        {char:"ラ", on:"—", kun:"ra", meaning:"syllable \"ra\"", strokes:2},
        {char:"リ", on:"—", kun:"ri", meaning:"syllable \"ri\"", strokes:2},
        {char:"ル", on:"—", kun:"ru", meaning:"syllable \"ru\"", strokes:2},
        {char:"レ", on:"—", kun:"re", meaning:"syllable \"re\"", strokes:1},
        {char:"ロ", on:"—", kun:"ro", meaning:"syllable \"ro\"", strokes:3},
        {char:"ワ", on:"—", kun:"wa", meaning:"syllable \"wa\"", strokes:2},
        {char:"ヲ", on:"—", kun:"wo/o", meaning:"object particle \"o\" (rare in katakana)", strokes:3},
        {char:"ン", on:"—", kun:"n", meaning:"syllabic \"n\"", strokes:2},
      ],
      vocab:[
        {jp:"コーヒー", reading:"koohii", meaning:"coffee (long vowels with ー)", example:"あさ、コーヒーをのみます。", exampleReading:"Asa, koohii o nomimasu.", exampleMeaning:"I drink coffee in the morning."},
        {jp:"テレビ", reading:"terebi", meaning:"television", example:"テレビをみます。", exampleReading:"Terebi o mimasu.", exampleMeaning:"I watch TV."},
        {jp:"パソコン", reading:"pasokon", meaning:"personal computer", example:"パソコンでしごとをします。", exampleReading:"Pasokon de shigoto o shimasu.", exampleMeaning:"I work on the computer."},
        {jp:"タクシー", reading:"takushii", meaning:"taxi", example:"タクシーにのりました。", exampleReading:"Takushii ni norimashita.", exampleMeaning:"I got in a taxi."},
        {jp:"レストラン", reading:"resutoran", meaning:"restaurant", example:"レストランでたべました。", exampleReading:"Resutoran de tabemashita.", exampleMeaning:"I ate at a restaurant."},
        {jp:"アメリカ", reading:"amerika", meaning:"America", example:"アメリカからきました。", exampleReading:"Amerika kara kimashita.", exampleMeaning:"I came from America."},
        {jp:"カメラ", reading:"kamera", meaning:"camera", example:"あたらしいカメラをかいました。", exampleReading:"Atarashii kamera o kaimashita.", exampleMeaning:"I bought a new camera."},
        {jp:"ホテル", reading:"hoteru", meaning:"hotel", example:"ホテルにとまります。", exampleReading:"Hoteru ni tomarimasu.", exampleMeaning:"I'll stay at a hotel."},
      ],
      grammar:[
        {title:"When to use katakana", pattern:"Foreign loanwords, foreign names, onomatopoeia, emphasis", meaning:"Katakana is used for words borrowed from other languages (コーヒー, from 'coffee'), foreign people/place names (アメリカ), scientific/technical terms, animal/plant species names, and sometimes for emphasis (like italics in English).", example:"わたしはマリアです。アメリカからきました。(I am Maria. I came from America.)"},
        {title:"Long vowels use ー, not repeated vowels", pattern:"Katakana + ー", meaning:"Unlike hiragana (which repeats a vowel character to lengthen a sound), katakana uses a simple dash ー to show a long vowel.", example:"コーヒー (koohii, coffee), タクシー (takushii, taxi)."},
        {title:"Extended katakana for foreign sounds", pattern:"フ+ァ/ィ/ェ/ォ, テ+ィ, デ+ィ, ウ+ィ/ェ/ォ etc.", meaning:"Small vowels combine with certain katakana to represent sounds that don't exist natively in Japanese, mostly for accurately transcribing foreign words.", example:"ファミリー (famirii, family), パーティー (paatii, party), ウェブ (webu, web)."},
        {title:"Katakana and hiragana share the same sounds", pattern:"あ=ア, か=カ, さ=サ ...", meaning:"Every katakana character has an exact hiragana equivalent in sound — you're not learning new sounds, just a second set of shapes for the same 46 sounds (plus dakuten/handakuten/combinations, exactly like hiragana).", example:"あ and ア are both simply \"a\"."},
      ],
      reading:{
        title:"コーヒーがすきです (I like coffee)",
        passage:"わたしはアメリカからきました。まいあさ、カフェでコーヒーをのみます。それから、パソコンでしごとをします。しゅうまつは、ともだちとレストランでひるごはんをたべます。",
        translation:"I came from America. Every morning, I drink coffee at a cafe. After that, I work on the computer. On weekends, I eat lunch with a friend at a restaurant.",
        questions:[
          {q:"まいあさ、どこでコーヒーをのみますか。", options:["いえ","かいしゃ","カフェ","えき"], answer:2},
          {q:"しゅうまつは何をしますか。", options:["しごとをする","レストランでたべる","ねる","べんきょうする"], answer:1},
        ]
      },
      listening:[{jp:"あたらしいパソコンをかいました。", translation:"I bought a new computer.", question:"What did the speaker buy?", options:["A camera","A computer","A television","A phone"], answer:1}],
      quiz:[
        {q:"「ア」のローマ字は？", options:["a","i","u","e"], answer:0},
        {q:"カタカナはどんな言葉に使いますか。", options:["日本の名前","外来語（外国から来た言葉）","動詞だけ","漢字の代わりにいつも"], answer:1},
        {q:"「コーヒー」の「ー」の役割は？", options:["短くする","長母音（伸ばす音）を表す","何もしない","母音を消す"], answer:1},
        {q:"「ファミリー」はどうやって「ファ」を作りますか。", options:["フ＋小さいァ","ハ＋ア","ワ＋小さいァ","わからない"], answer:0},
        {q:"ひらがな「か」とカタカナ「カ」の音の関係は？", options:["違う音","同じ音","似ているが少し違う","関係ない"], answer:1},
        {q:"「タクシー」の意味は？", options:["hotel","taxi","restaurant","camera"], answer:1},
      ]
    },
    {
      id:"n5-l-writing-conventions", title:"Writing Conventions & Formality", section:"script",
      kanji:[
        {char:"縦", on:"ジュウ", kun:"たて", meaning:"vertical", strokes:16},
        {char:"横", on:"オウ", kun:"よこ", meaning:"horizontal", strokes:15},
        {char:"丁", on:"チョウ", kun:"—", meaning:"polite (丁寧)", strokes:2},
        {char:"寧", on:"ネイ", kun:"—", meaning:"polite, courteous (丁寧)", strokes:14},
      ],
      vocab:[
        {jp:"句読点", reading:"kutouten", meaning:"punctuation marks", example:"句読点を正しく使います。", exampleReading:"Kutouten o tadashiku tsukaimasu.", exampleMeaning:"I use punctuation correctly."},
        {jp:"丸", reading:"maru", meaning:"the 。 mark (lit. \"circle\") — Japanese period", example:"文の終わりに丸をつけます。", exampleReading:"Bun no owari ni maru o tsukemasu.", exampleMeaning:"I put a 。at the end of the sentence."},
        {jp:"縦書き", reading:"tategaki", meaning:"vertical writing", example:"小説は縦書きが多いです。", exampleReading:"Shousetsu wa tategaki ga ooi desu.", exampleMeaning:"Novels are often written vertically."},
        {jp:"横書き", reading:"yokogaki", meaning:"horizontal writing", example:"このサイトは横書きです。", exampleReading:"Kono saito wa yokogaki desu.", exampleMeaning:"This site is written horizontally."},
        {jp:"丁寧語", reading:"teineigo", meaning:"polite speech (です/ます style)", example:"丁寧語で話してください。", exampleReading:"Teineigo de hanashite kudasai.", exampleMeaning:"Please speak in polite form."},
        {jp:"タメ口", reading:"tameguchi", meaning:"casual speech (among close friends)", example:"友達とはタメ口で話します。", exampleReading:"Tomodachi to wa tameguchi de hanashimasu.", exampleMeaning:"I speak casually with friends."},
      ],
      grammar:[
        {title:"Japanese punctuation", pattern:"。(period) ・、(comma) ・「」(quotation marks) ・・(middle dot)", meaning:"。(maru) ends a sentence, like a period. 、(ten) separates clauses, like a comma. 「」(kagikakko) are used instead of \"quotation marks\", including for dialogue in fiction. ・(nakaguro) separates items in a list or parts of a foreign name.", example:"田中さんは「行きたいです。」と言いました。"},
        {title:"Vertical vs. horizontal writing", pattern:"縦書き (vertical, right-to-left columns) vs 横書き (horizontal, left-to-right, like English)", meaning:"Traditionally, Japanese was written top-to-bottom in columns read right-to-left (縦書き) — still standard for novels, newspapers, and manga. Horizontal writing (横書き), left-to-right like English, is standard for websites, business documents, textbooks, and anything mixed with numbers/English. This course, being digital, uses 横書き throughout.", example:"Open a Japanese novel from what looks like the \"back\" (by English convention) — that's the front, for vertical text."},
        {title:"Formal vs. casual register — the big picture", pattern:"敬語 (honorific, most formal) > 丁寧語 (polite, です/ます — the safe default) > casual/plain form (close friends & family)", meaning:"This course teaches です/ます (丁寧語) as your default and safest register — appropriate with strangers, in shops, at work, and in most textbook-style situations. Casual/plain form is for close friends and family. 敬語 (honorific language, with special respectful and humble verb forms) is used toward customers, superiors, and in very formal settings — an advanced topic covered more in N3+.", example:"です/ます: 食べます (safe default) · casual: 食べる (with close friends) · 敬語: 召し上がります (respectful, for someone else eating)."},
        {title:"Spacing: Japanese normally has none", pattern:"No spaces between words at all, in real Japanese text", meaning:"This is a genuine adjustment for English speakers: ordinary Japanese sentences run all characters together with zero spaces between words — the mix of scripts (and, once you're fluent, spacing intuition) does the job spaces do in English. Spacing between words does sometimes appear in materials for small children learning to read, but not in normal adult text.", example:"わたしはがくせいです — not わたし　は　がくせい　です — one continuous string."},
      ],
      reading:{
        title:"このコースの書き方 (How this course is written)",
        passage:"このコースは横書きです。日本語のウェブサイトはたいてい横書きですが、小説や新聞は縦書きのことが多いです。文法の説明では丁寧語を使っています。友達と話すときはタメ口でもいいですが、初めて会う人には丁寧語を使うほうが安全です。",
        translation:"This course is written horizontally. Japanese websites are usually written horizontally, but novels and newspapers are often written vertically. In grammar explanations, polite speech is used. When talking with friends, casual speech is fine too, but with someone you're meeting for the first time, it's safer to use polite speech.",
        questions:[
          {q:"このコースはどちらで書かれていますか。", options:["縦書き","横書き","どちらも","決まっていない"], answer:1},
          {q:"初めて会う人には、どんな話し方が安全ですか。", options:["タメ口","丁寧語","方言","何でもいい"], answer:1},
        ]
      },
      listening:[{jp:"初めて会う人には丁寧語を使ったほうがいいですよ。", translation:"You should use polite speech with people you're meeting for the first time, you know.", question:"What is being advised?", options:["Use casual speech always","Use polite speech with new people","Never speak to strangers","Use only honorific language"], answer:1}],
      quiz:[
        {q:"「。」の名前は？", options:["点","丸","かぎかっこ","なかぐろ"], answer:1},
        {q:"小説や新聞でよく使われる書き方は？", options:["横書き","縦書き","どちらも使わない","ローマ字"], answer:1},
        {q:"このコースの基本の話し方（丁寧さのレベル）は？", options:["タメ口","丁寧語（です・ます）","敬語のみ","方言"], answer:1},
        {q:"日本語の普通の文で、単語の間にスペースはありますか。", options:["いつもある","普通はない","時々ある","漢字の前にだけある"], answer:1},
        {q:"「」は英語の何に相当しますか。", options:["ピリオド","コンマ","クォーテーションマーク（引用符）","コロン"], answer:2},
        {q:"「横書き」の意味は？", options:["vertical writing","horizontal writing","cursive writing","no writing"], answer:1},
      ]
    },
    {
      id:"n5-l0-kanji-intro", title:"How Kanji Works", section:"script",
      kanji:[
        {char:"一", on:"イチ", kun:"ひと.つ", meaning:"one (1 stroke)", strokes:1},
        {char:"二", on:"ニ", kun:"ふた.つ", meaning:"two (2 strokes)", strokes:2},
        {char:"三", on:"サン", kun:"みっ.つ", meaning:"three (3 strokes)", strokes:3},
        {char:"人", on:"ジン・ニン", kun:"ひと", meaning:"person (a simple pictograph of a person)", strokes:2},
        {char:"日", on:"ニチ・ジツ", kun:"ひ", meaning:"sun, day (originally a drawing of the sun)", strokes:4},
        {char:"木", on:"モク・ボク", kun:"き", meaning:"tree (a pictograph of a tree with branches)", strokes:4},
        {char:"山", on:"サン", kun:"やま", meaning:"mountain (a pictograph of three peaks)", strokes:3},
        {char:"川", on:"セン", kun:"かわ", meaning:"river (a pictograph of flowing water)", strokes:3},
      ],
      vocab:[
        {jp:"漢字", reading:"kanji", meaning:"kanji (Chinese-derived characters)", example:"漢字は難しいですが、面白いです。", exampleReading:"Kanji wa muzukashii desu ga, omoshiroi desu.", exampleMeaning:"Kanji is difficult, but interesting."},
        {jp:"部首", reading:"bushu", meaning:"radical (a kanji building-block)", example:"「休」の部首は「にんべん」です。", exampleReading:"\"Kyuu\" no bushu wa \"ninben\" desu.", exampleMeaning:"The radical of 休 is \"ninben\" (person radical)."},
        {jp:"音読み", reading:"onyomi", meaning:"the \"Chinese-derived\" reading of a kanji", example:"「山」の音読みは「サン」です。", exampleReading:"\"Yama\" no onyomi wa \"san\" desu.", exampleMeaning:"The on'yomi reading of 山 is \"san\"."},
        {jp:"訓読み", reading:"kunyomi", meaning:"the native Japanese reading of a kanji", example:"「山」の訓読みは「やま」です。", exampleReading:"\"Yama\" no kunyomi wa \"yama\" desu.", exampleMeaning:"The kun'yomi reading of 山 is \"yama\"."},
        {jp:"画数", reading:"kakusuu", meaning:"stroke count", example:"「木」の画数は四です。", exampleReading:"\"Ki\" no kakusuu wa yon desu.", exampleMeaning:"The stroke count of 木 is four."},
        {jp:"書き順", reading:"kakijun", meaning:"stroke order", example:"書き順を守って書きましょう。", exampleReading:"Kakijun o mamotte kakimashou.", exampleMeaning:"Let's write following the correct stroke order."},
      ],
      grammar:[
        {title:"What is a kanji?", pattern:"A kanji is one character that carries meaning (not just a sound)", meaning:"Unlike hiragana/katakana — where each character is just a sound with no meaning of its own — every kanji represents an idea or thing. Many started as simple pictures: 山 looks like three mountain peaks; 川 looks like flowing water; 人 looks like a person's legs.", example:"木 (tree) literally began as a drawing of a tree trunk with branches and roots."},
        {title:"Two ways to read the same kanji: on'yomi and kun'yomi", pattern:"音読み (on'yomi) — used in compounds; 訓読み (kun'yomi) — used alone", meaning:"Most kanji were borrowed from Chinese, but the Japanese language already existed with its own words for the same concepts — so almost every kanji ended up with (at least) two readings: an 'imported' Chinese-based sound and a native Japanese word. Which one you use usually depends on whether the kanji stands alone or is combined with others.", example:"山 alone is read やま (yama, native word); in 富士山 (Mt. Fuji) it's read さん (san, on'yomi, because it's combined with other kanji)."},
        {title:"Stroke order matters", pattern:"Generally: top to bottom, left to right", meaning:"Kanji (and hiragana/katakana too) are written in a fixed stroke order — not just for tidy handwriting, but because it makes characters faster to write, easier to read when handwritten quickly, and easier to look up in a dictionary by stroke count. This course's Practice → Writing tool lets you trace stroke order for every kanji you learn.", example:"一 (one stroke, left to right) → 二 (two strokes, top then bottom) → 三 (three strokes, top to bottom)."},
        {title:"Kanji build on each other (radicals & compounds)", pattern:"Simple kanji combine into more complex kanji and words", meaning:"Many complex kanji are built from simpler recurring pieces called radicals (部首), which often hint at meaning or pronunciation. Kanji also combine with each other to form compound words, often with new, more specific meanings.", example:"日 (sun/day) + 本 (origin) = 日本 (Nihon, \"origin of the sun\" — Japan). 人 (person) + 学 (study) — 学 alone already means 'study', and combines with 生 (life) to form 学生 (student, literally \"study-life\")."},
      ],
      reading:{
        title:"かんじってなに？ (What is kanji?)",
        passage:"にほんごには三つの文字があります。ひらがな、カタカナ、そして漢字です。漢字は中国から来ました。一つの漢字には、いみがあります。「山」は「やま」といういみです。同じ漢字でも、読み方が二つあることが多いです。れんしゅうすれば、だんだん覚えられます。",
        translation:"Japanese has three writing systems: hiragana, katakana, and kanji. Kanji came from China. Each kanji has a meaning. \"山\" means \"mountain\" (yama). Even the same kanji often has two readings. If you practice, you'll gradually be able to remember them.",
        questions:[
          {q:"日本語にはいくつの文字がありますか。", options:["一つ","二つ","三つ","四つ"], answer:2},
          {q:"漢字はどこから来ましたか。", options:["日本","中国","韓国","アメリカ"], answer:1},
        ]
      },
      listening:[{jp:"この漢字の読み方が分かりません。", translation:"I don't understand how to read this kanji.", question:"What is the problem?", options:["The meaning is unknown","The reading is unknown","The stroke order is unknown","The radical is unknown"], answer:1}],
      quiz:[
        {q:"ひらがなと漢字の一番大きい違いは何ですか。", options:["漢字には意味がある","ひらがなの方が古い","漢字の方が少ない","違いはない"], answer:0},
        {q:"「音読み」とは何ですか。", options:["日本固有の読み方","中国由来の読み方","間違った読み方","読まない漢字"], answer:1},
        {q:"「山」の訓読みは？", options:["さん","やま","かわ","き"], answer:1},
        {q:"「部首」の意味は？", options:["stroke order","radical (building block)","reading","meaning"], answer:1},
        {q:"漢字の書き順の基本ルールは？", options:["下から上","右から左","上から下、左から右","決まりはない"], answer:2},
        {q:"「日本」はどの二つの漢字からできていますか。", options:["日と本","山と川","人と木","一と二"], answer:0},
      ]
    },
    {
      id:"n5-l0-pronunciation", title:"Pronunciation & Rhythm", section:"script",
      kanji:[
        {char:"おばさん", on:"—", kun:"obasan", meaning:"aunt (short vowel)", strokes:0},
        {char:"おばあさん", on:"—", kun:"obaasan", meaning:"grandmother (long あ)", strokes:0},
        {char:"ここ", on:"—", kun:"koko", meaning:"here (short o)", strokes:0},
        {char:"こうこう", on:"—", kun:"koukou", meaning:"high school (long おう)", strokes:0},
        {char:"びょういん", on:"—", kun:"byouin", meaning:"hospital", strokes:0},
        {char:"びよういん", on:"—", kun:"biyouin", meaning:"beauty salon (a completely different word!)", strokes:0},
        {char:"はし（箸）", on:"—", kun:"ha-SHI (pitch falls)", meaning:"chopsticks", strokes:0},
        {char:"はし（橋）", on:"—", kun:"HA-shi (pitch falls earlier)", meaning:"bridge — same spelling, different pitch", strokes:0},
      ],
      vocab:[
        {jp:"雨", reading:"a-ME", meaning:"rain (pitch rises)", example:"雨が降っています。", exampleReading:"Ame ga futte imasu.", exampleMeaning:"It's raining."},
        {jp:"飴", reading:"A-me", meaning:"candy (pitch falls) — same spelling as 雨, different pitch!", example:"飴を食べます。", exampleReading:"Ame o tabemasu.", exampleMeaning:"I'll eat candy."},
        {jp:"すき", reading:"su(ki)", meaning:"'su' often devoices (whispers) between voiceless sounds", example:"すきです。", exampleReading:"Suki desu.", exampleMeaning:"I like it."},
        {jp:"です", reading:"de(su)", meaning:"the 'u' in です is often barely voiced in natural speech", example:"学生です。", exampleReading:"Gakusei desu.", exampleMeaning:"I am a student."},
        {jp:"ラーメン", reading:"raamen", meaning:"ramen — long vowel held for a full extra beat", example:"ラーメンを食べます。", exampleReading:"Raamen o tabemasu.", exampleMeaning:"I'll eat ramen."},
        {jp:"きって", reading:"kitte", meaning:"stamp — small っ creates a brief silent pause", example:"きってを買います。", exampleReading:"Kitte o kaimasu.", exampleMeaning:"I'll buy a stamp."},
        {jp:"きて", reading:"kite", meaning:"come! (no small っ) — a completely different word from きって", example:"こっちに来て。", exampleReading:"Kocchi ni kite.", exampleMeaning:"Come here."},
        {jp:"ん", reading:"n", meaning:"a full mora (beat) on its own — never rushed", example:"ほん (hon, book) has two beats: ho-n.", exampleReading:"hon", exampleMeaning:"book"},
      ],
      grammar:[
        {title:"Mora timing — every kana is one beat", pattern:"One character (or one small-kana combo) = one even beat", meaning:"Unlike English, which stresses some syllables and rushes others, Japanese gives each hiragana/katakana character roughly equal timing — including ん and the small っ pause. This even, staccato rhythm is one of the biggest adjustments for English speakers.", example:"とうきょう (Tokyo) is 4 beats: to-u-kyo-u, not 2 syllables like the English \"TOE-kyo.\""},
        {title:"Pitch accent — high and low, not stress", pattern:"Words have a set high-low pitch pattern, not a stressed syllable", meaning:"Japanese doesn't emphasize syllables by making them louder (like English) — it changes pitch (higher or lower). The exact same string of sounds can mean different things depending on the pitch pattern, as with 雨/飴 (ame) or 橋/箸 (hashi). Don't worry about mastering this immediately — but be aware it exists, and let native audio guide you.", example:"雨 (rain): low-HIGH. 飴 (candy): HIGH-low."},
        {title:"Vowel devoicing", pattern:"い and う often go silent/whispered between voiceless consonants (k,s,t,h,p) or at the end of a sentence", meaning:"This is why です and します can sound like \"des\" and \"shimas\" in natural fast speech — the final う isn't dropped in writing, just softened in pronunciation.", example:"好きです sounds closer to \"ski-des\" than \"su-ki-de-su\" when spoken naturally."},
        {title:"Shadowing — the fastest way to fix your ear", pattern:"Listen to a native sentence, then immediately repeat it out loud, matching rhythm and pitch as closely as you can — before you've had time to think about the grammar.", meaning:"This course's Practice → Speaking and Listening tabs are built for this. Play a sentence, shadow it 2–3 times, then check the transcript.", example:"Play 「元気ですか。」→ repeat it immediately, matching the rhythm, before reading the romaji."},
      ],
      reading:{
        title:"おなじじゃない！(Not the same!)",
        passage:"にほんごには、にたおとのことばがたくさんあります。「あめ」は、あめ（雨）とあめ（飴）で、いみがちがいます。「はし」も、はし（箸）とはし（橋）でいみがちがいます。よくきいて、れんしゅうしましょう。",
        translation:"Japanese has many words that sound similar. \"Ame\" is 雨 (rain) and 飴 (candy) — the meanings are different. \"Hashi\" is also 箸 (chopsticks) and 橋 (bridge) — the meanings are different. Let's listen carefully and practice.",
        questions:[
          {q:"「あめ」にはいくつのいみがありますか。", options:["一つ","二つ","三つ","四つ"], answer:1},
          {q:"「はし」の二つのいみは何ですか。", options:["雨と飴","箸と橋","右と左","犬と猫"], answer:1},
        ]
      },
      listening:[{jp:"はし。はし。おなじおとですが、いみがちがいます。", translation:"Hashi. Hashi. The sound is the same, but the meaning is different.", question:"What is being demonstrated?", options:["Two unrelated words","The same word repeated for emphasis","Two different meanings from the same sound, distinguished by pitch","A mispronunciation"], answer:2}],
      quiz:[
        {q:"日本語のリズムの特徴は？", options:["英語と同じ強勢","一つ一つの拍がほぼ同じ長さ","ランダムな長さ","常に速い"], answer:1},
        {q:"「雨」と「飴」は何が違いますか。", options:["漢字だけ","アクセント（ピッチ）","意味は同じ","発音方法が全く違う"], answer:1},
        {q:"母音の無声化が起きやすいのはどんな時ですか。", options:["文の最初","無声子音の間や文末","漢字の中","カタカナだけ"], answer:1},
        {q:"シャドーイングとは何ですか。", options:["文法の勉強","音声を聞いてすぐ真似して言う練習","漢字の書き取り","単語の暗記"], answer:1},
        {q:"「きって」と「きて」の違いは？", options:["意味は同じ","小さい「っ」の有無で別の単語になる","発音は同じ","漢字が違うだけ"], answer:1},
        {q:"「ん」の発音について正しいのは？", options:["発音しない","一拍分の長さを持つ","常に「m」と発音する","母音である"], answer:1},
      ]
    },
    {
      id:"n5-l1", title:"Lesson 1: New Friends", section:"core",
      kanji:[
        {char:"私", on:"シ", kun:"わたし", meaning:"I, me", strokes:7},
        {char:"名", on:"メイ", kun:"な", meaning:"name", strokes:6},
        {char:"前", on:"ゼン", kun:"まえ", meaning:"front, before", strokes:9},
        {char:"学", on:"ガク", kun:"まな.ぶ", meaning:"study, learning", strokes:8},
        {char:"生", on:"セイ", kun:"い.きる", meaning:"life, birth, student(学生)", strokes:5},
        {char:"国", on:"コク", kun:"くに", meaning:"country", strokes:8},
        {char:"語", on:"ゴ", kun:"かた.る", meaning:"language, word", strokes:14},
        {char:"人", on:"ジン・ニン", kun:"ひと", meaning:"person", strokes:2},
      ],
      vocab:[
        {jp:"私", reading:"watashi", meaning:"I, me", example:"私は学生です。", exampleReading:"Watashi wa gakusei desu.", exampleMeaning:"I am a student."},
        {jp:"名前", reading:"namae", meaning:"name", example:"お名前は何ですか。", exampleReading:"Onamae wa nan desu ka.", exampleMeaning:"What is your name?"},
        {jp:"学生", reading:"gakusei", meaning:"student", example:"わたしたちは学生です。", exampleReading:"Watashitachi wa gakusei desu.", exampleMeaning:"We are students."},
        {jp:"先生", reading:"sensei", meaning:"teacher", example:"山田先生は親切です。", exampleReading:"Yamada sensei wa shinsetsu desu.", exampleMeaning:"Teacher Yamada is kind."},
        {jp:"会社員", reading:"kaishain", meaning:"office worker", example:"兄は会社員です。", exampleReading:"Ani wa kaishain desu.", exampleMeaning:"My older brother is an office worker."},
        {jp:"出身", reading:"shusshin", meaning:"hometown, origin", example:"出身はどこですか。", exampleReading:"Shusshin wa doko desu ka.", exampleMeaning:"Where are you from?"},
        {jp:"大学", reading:"daigaku", meaning:"university", example:"大学で経済を勉強しています。", exampleReading:"Daigaku de keizai o benkyou shite imasu.", exampleMeaning:"I study economics at university."},
        {jp:"高校生", reading:"koukousei", meaning:"high school student", example:"妹は高校生です。", exampleReading:"Imouto wa koukousei desu.", exampleMeaning:"My younger sister is a high school student."},
      ],
      grammar:[
        {title:"～は～です (X wa Y desu)", pattern:"Noun(X) + は + Noun/Adj(Y) + です", meaning:"The foundational sentence pattern of Japanese: 'X is Y.' は marks the topic being talked about.", example:"私はマリアです。(Watashi wa Maria desu. — I am Maria.)"},
        {title:"～か (question sentences)", pattern:"Sentence + か", meaning:"Adding か to the end of a です/ます sentence turns it into a question — no word order change needed, unlike English.", example:"学生ですか。(Gakusei desu ka. — Are you a student?)"},
        {title:"Noun の Noun (possessive/descriptive の)", pattern:"NounA + の + NounB", meaning:"の connects two nouns, usually showing possession ('A's B') or description ('B of A').", example:"京都大学の学生です。(Kyoto Daigaku no gakusei desu. — I am a student of Kyoto University.)"},
      ],
      reading:{
        title:"はじめまして (Nice to meet you)",
        passage:"はじめまして。私はマリアです。メキシコから来ました。大学の学生です。専攻は日本語です。よろしくお願いします。",
        translation:"Nice to meet you. I am Maria. I came from Mexico. I am a university student. My major is Japanese. Pleased to meet you.",
        questions:[
          {q:"マリアさんはどこから来ましたか。", options:["日本","メキシコ","中国","アメリカ"], answer:1},
          {q:"マリアさんの専攻は何ですか。", options:["経済","日本語","医学","歴史"], answer:1},
        ]
      },
      listening:[{jp:"すみません、田中さんの学校はどこですか。", translation:"Excuse me, where is Tanaka's school?", question:"What is being asked?", options:["Tanaka's name","Where Tanaka's school is","Tanaka's age","What Tanaka studies"], answer:1}],
      quiz:[
        {q:"「名前」の読み方は？", options:["なまえ","がくせい","せんせい","しゅっしん"], answer:0},
        {q:"これは正しいですか：「学生ですか。」", options:["Are you a student?","I am a student.","This is a student.","Was a student."], answer:0},
        {q:"私＿＿＿マリアです。 に入るのは？", options:["は","を","に","が"], answer:0},
        {q:"「出身」の意味は？", options:["job","hometown/origin","university","language"], answer:1},
        {q:"京都大学＿＿＿学生です。（の の使い方） に入るのは？", options:["の","は","を","か"], answer:0},
        {q:"「会社員」の意味は？", options:["student","teacher","office worker","doctor"], answer:2},
      ]
    },
    {
      id:"n5-l2", title:"Lesson 2: Shopping", section:"core",
      kanji:[
        {char:"一", on:"イチ", kun:"ひと.つ", meaning:"one", strokes:1},
        {char:"二", on:"ニ", kun:"ふた.つ", meaning:"two", strokes:2},
        {char:"三", on:"サン", kun:"みっ.つ", meaning:"three", strokes:3},
        {char:"四", on:"シ", kun:"よ・よん", meaning:"four", strokes:5},
        {char:"五", on:"ゴ", kun:"いつ.つ", meaning:"five", strokes:4},
        {char:"六", on:"ロク", kun:"むっ.つ", meaning:"six", strokes:4},
        {char:"七", on:"シチ", kun:"なな.つ", meaning:"seven", strokes:2},
        {char:"八", on:"ハチ", kun:"やっ.つ", meaning:"eight", strokes:2},
        {char:"九", on:"キュウ", kun:"ここの.つ", meaning:"nine", strokes:2},
        {char:"十", on:"ジュウ", kun:"とお", meaning:"ten", strokes:2},
      ],
      vocab:[
        {jp:"店", reading:"mise", meaning:"shop, store", example:"この店は安いです。", exampleReading:"Kono mise wa yasui desu.", exampleMeaning:"This shop is cheap."},
        {jp:"いくら", reading:"ikura", meaning:"how much (price)", example:"これはいくらですか。", exampleReading:"Kore wa ikura desu ka.", exampleMeaning:"How much is this?"},
        {jp:"円", reading:"en", meaning:"yen", example:"三百円です。", exampleReading:"Sanbyaku en desu.", exampleMeaning:"It's 300 yen."},
        {jp:"財布", reading:"saifu", meaning:"wallet", example:"新しい財布を買います。", exampleReading:"Atarashii saifu o kaimasu.", exampleMeaning:"I'll buy a new wallet."},
        {jp:"売り場", reading:"uriba", meaning:"sales counter, department", example:"靴の売り場はどこですか。", exampleReading:"Kutsu no uriba wa doko desu ka.", exampleMeaning:"Where is the shoe department?"},
        {jp:"安い", reading:"yasui", meaning:"cheap", example:"この店は安いです。", exampleReading:"Kono mise wa yasui desu.", exampleMeaning:"This shop is cheap."},
        {jp:"高い", reading:"takai", meaning:"expensive, tall", example:"あの時計は高いです。", exampleReading:"Ano tokei wa takai desu.", exampleMeaning:"That watch is expensive."},
        {jp:"新しい", reading:"atarashii", meaning:"new", example:"新しいかばんですね。", exampleReading:"Atarashii kaban desu ne.", exampleMeaning:"That's a new bag, isn't it."},
      ],
      grammar:[
        {title:"これ／それ／あれ／どれ", pattern:"これ・それ・あれ・どれ + は + Noun + です", meaning:"'This/that/that-over-there/which' — point to objects based on distance from the speaker (and listener). どれ asks 'which one'.", example:"どれが安いですか。(Dore ga yasui desu ka. — Which one is cheap?)"},
        {title:"ここ／そこ／あそこ／どこ", pattern:"ここ・そこ・あそこ・どこ + は/に + ...", meaning:"The place-versions of これ/それ/あれ/どれ — 'here/there/over there/where'.", example:"売り場はどこですか。(Uriba wa doko desu ka. — Where is the sales counter?)"},
        {title:"いくらですか (how much)", pattern:"Noun + は + いくらですか", meaning:"The standard way to ask a price.", example:"この財布はいくらですか。(Kono saifu wa ikura desu ka. — How much is this wallet?)"},
        {title:"～じゃありません", pattern:"Noun/Adj + じゃありません", meaning:"The polite negative of です — 'is not ~'.", example:"高くありません／高くないです — but for nouns: 学生じゃありません。(Not a student.)"},
      ],
      reading:{
        title:"デパートで (At the department store)",
        passage:"すみません、この靴はいくらですか。八千円です。あの靴は？あれは五千円です。安いですね。じゃ、あれをください。かしこまりました。",
        translation:"Excuse me, how much are these shoes? They're 8,000 yen. What about those shoes? Those are 5,000 yen. That's cheap. Then, I'll take those, please. Certainly.",
        questions:[
          {q:"あの靴はいくらですか。", options:["三千円","五千円","八千円","一万円"], answer:1},
          {q:"客は何を買いますか。", options:["八千円の靴","五千円の靴","財布","かばん"], answer:1},
        ]
      },
      listening:[{jp:"すみません、これはいくらですか。", translation:"Excuse me, how much is this?", question:"What is being asked?", options:["Where the shop is","The price of an item","What time it closes","If they have another color"], answer:1}],
      quiz:[
        {q:"「いくらですか」の意味は？", options:["Where is it?","How much is it?","What is it?","When is it?"], answer:1},
        {q:"売り場は＿＿＿ですか。（場所を聞く） に入るのは？", options:["どこ","どれ","いくら","いつ"], answer:0},
        {q:"「安い」の反対語は？", options:["新しい","高い","小さい","古い"], answer:1},
        {q:"学生＿＿＿ありません。（否定） に入るのは？", options:["じゃ","を","が","と"], answer:0},
        {q:"「九」の読み方は？", options:["きゅう","なな","はち","ろく"], answer:0},
        {q:"「財布」の意味は？", options:["shop","wallet","price","department"], answer:1},
      ]
    },
    {
      id:"n5-l3", title:"Lesson 3: Making a Date", section:"core",
      kanji:[
        {char:"電", on:"デン", kun:"—", meaning:"electric", strokes:13},
        {char:"話", on:"ワ", kun:"はな.す", meaning:"to speak, story", strokes:13},
        {char:"週", on:"シュウ", kun:"—", meaning:"week", strokes:11},
        {char:"曜", on:"ヨウ", kun:"—", meaning:"day of the week", strokes:18},
        {char:"今", on:"コン", kun:"いま", meaning:"now", strokes:4},
        {char:"半", on:"ハン", kun:"なか.ば", meaning:"half", strokes:5},
        {char:"分", on:"フン・ブン", kun:"わ.ける", meaning:"minute, part", strokes:4},
        {char:"毎", on:"マイ", kun:"—", meaning:"every", strokes:6},
      ],
      vocab:[
        {jp:"電話", reading:"denwa", meaning:"telephone, phone call", example:"電話をかけます。", exampleReading:"Denwa o kakemasu.", exampleMeaning:"I'll make a phone call."},
        {jp:"電話番号", reading:"denwa bangou", meaning:"phone number", example:"電話番号を教えてください。", exampleReading:"Denwa bangou o oshiete kudasai.", exampleMeaning:"Please tell me your phone number."},
        {jp:"忙しい", reading:"isogashii", meaning:"busy", example:"今週は忙しいです。", exampleReading:"Konshuu wa isogashii desu.", exampleMeaning:"This week is busy."},
        {jp:"暇", reading:"hima", meaning:"free time, not busy", example:"明日は暇です。", exampleReading:"Ashita wa hima desu.", exampleMeaning:"Tomorrow I'm free."},
        {jp:"予定", reading:"yotei", meaning:"plan, schedule", example:"週末の予定は何ですか。", exampleReading:"Shuumatsu no yotei wa nan desu ka.", exampleMeaning:"What are your plans for the weekend?"},
        {jp:"土曜日", reading:"doyoubi", meaning:"Saturday", example:"土曜日に会いましょう。", exampleReading:"Doyoubi ni aimashou.", exampleMeaning:"Let's meet on Saturday."},
        {jp:"日曜日", reading:"nichiyoubi", meaning:"Sunday", example:"日曜日は休みです。", exampleReading:"Nichiyoubi wa yasumi desu.", exampleMeaning:"Sunday is a day off."},
        {jp:"よく", reading:"yoku", meaning:"often, well", example:"よく映画を見ます。", exampleReading:"Yoku eiga o mimasu.", exampleMeaning:"I often watch movies."},
      ],
      grammar:[
        {title:"Verb conjugation: the ます-form", pattern:"Verb stem + ます", meaning:"Japanese verbs fall into three groups (う-verbs, る-verbs, irregular). The polite present/future form ends in ます — this is the form learners meet first.", example:"話す→話します(hanasu→hanashimasu, to speak) 見る→見ます(miru→mimasu, to see)"},
        {title:"Frequency adverbs", pattern:"よく／たいてい／たまに／あまり／ぜんぜん + Verb", meaning:"'Often / usually / occasionally / not much / not at all' — placed before the verb to describe how frequently something happens. あまり and ぜんぜん require a negative verb.", example:"あまり忙しくないです。(I'm not very busy.) ぜんぜん暇じゃありません。(I'm not free at all.)"},
        {title:"～から (from, starting point)", pattern:"Noun(time/place) + から", meaning:"Marks a starting point in time or place — 'from ~'.", example:"三時から暇です。(Sanji kara hima desu. — I'm free from 3 o'clock.)"},
        {title:"Particle に for specific time", pattern:"Time word + に", meaning:"に attaches to a specific point in time (clock times, days of the week, dates) to mark when something happens.", example:"土曜日に電話します。(I'll call on Saturday.)"},
      ],
      reading:{
        title:"電話で (On the phone)",
        passage:"もしもし、田中です。今週の土曜日、暇ですか。はい、暇です。じゃ、いっしょに映画を見ませんか。いいですね。何時からですか。三時からです。分かりました。土曜日に電話します。",
        translation:"Hello, this is Tanaka. Are you free this Saturday? Yes, I'm free. Then, would you like to watch a movie together? Sounds good. From what time? From 3 o'clock. Understood. I'll call you on Saturday.",
        questions:[
          {q:"土曜日、二人は何をしますか。", options:["電話をかける","映画を見る","買い物をする","勉強する"], answer:1},
          {q:"何時から始まりますか。", options:["一時","二時","三時","四時"], answer:2},
        ]
      },
      listening:[{jp:"すみません、来週の水曜日、お時間ありますか。", translation:"Excuse me, do you have time next Wednesday?", question:"What is being asked?", options:["A phone number","If they're free next Wednesday","The time now","Where to meet"], answer:1}],
      quiz:[
        {q:"「電話番号」の意味は？", options:["address","phone number","name","schedule"], answer:1},
        {q:"三時＿＿＿暇です。（〜から） に入るのは？", options:["から","に","を","が"], answer:0},
        {q:"「忙しい」の反対語は？", options:["暇","楽しい","新しい","高い"], answer:0},
        {q:"あまり忙しく＿＿＿です。（否定とペア） に入るのは？", options:["ない","ます","たい","そう"], answer:0},
        {q:"土曜日＿＿＿電話します。（特定の時） に入るのは？", options:["に","から","で","を"], answer:0},
        {q:"「予定」の意味は？", options:["phone call","plan/schedule","free time","busy"], answer:1},
      ]
    },
    {
      id:"n5-l4", title:"Lesson 4: The First Date", section:"core",
      kanji:[
        {char:"上", on:"ジョウ", kun:"うえ", meaning:"up, above", strokes:3},
        {char:"下", on:"カ・ゲ", kun:"した", meaning:"down, below", strokes:3},
        {char:"中", on:"チュウ", kun:"なか", meaning:"inside, middle", strokes:4},
        {char:"外", on:"ガイ", kun:"そと", meaning:"outside", strokes:5},
        {char:"左", on:"サ", kun:"ひだり", meaning:"left", strokes:5},
        {char:"右", on:"ウ", kun:"みぎ", meaning:"right", strokes:5},
        {char:"前", on:"ゼン", kun:"まえ", meaning:"front, before", strokes:9},
        {char:"後", on:"ゴ", kun:"うし.ろ", meaning:"behind, after", strokes:9},
      ],
      vocab:[
        {jp:"公園", reading:"kouen", meaning:"park", example:"公園で会いましょう。", exampleReading:"Kouen de aimashou.", exampleMeaning:"Let's meet at the park."},
        {jp:"映画館", reading:"eigakan", meaning:"movie theater", example:"映画館で映画を見ました。", exampleReading:"Eigakan de eiga o mimashita.", exampleMeaning:"I watched a movie at the theater."},
        {jp:"動物園", reading:"doubutsuen", meaning:"zoo", example:"動物園に行きました。", exampleReading:"Doubutsuen ni ikimashita.", exampleMeaning:"I went to the zoo."},
        {jp:"約束", reading:"yakusoku", meaning:"promise, appointment", example:"友達と約束があります。", exampleReading:"Tomodachi to yakusoku ga arimasu.", exampleMeaning:"I have plans with a friend."},
        {jp:"会う", reading:"au", meaning:"to meet", example:"駅で会いました。", exampleReading:"Eki de aimashita.", exampleMeaning:"I met [them] at the station."},
        {jp:"待つ", reading:"matsu", meaning:"to wait", example:"友達を待っています。", exampleReading:"Tomodachi o matte imasu.", exampleMeaning:"I'm waiting for my friend."},
        {jp:"楽しい", reading:"tanoshii", meaning:"fun, enjoyable", example:"デートは楽しかったです。", exampleReading:"Deeto wa tanoshikatta desu.", exampleMeaning:"The date was fun."},
        {jp:"隣", reading:"tonari", meaning:"next to, neighbor", example:"銀行の隣に公園があります。", exampleReading:"Ginkou no tonari ni kouen ga arimasu.", exampleMeaning:"There's a park next to the bank."},
      ],
      grammar:[
        {title:"～があります／います (existence)", pattern:"Noun + が + あります(things)／います(people, animals)", meaning:"Expresses that something/someone exists.", example:"公園の中に猫がいます。(There's a cat inside the park.)"},
        {title:"Describing where things are", pattern:"Noun(place) + に + Noun(thing) + が + あります／います", meaning:"'At [place], there is [thing]' — combines a location with existence.", example:"駅の前に映画館があります。(There is a movie theater in front of the station.)"},
        {title:"Past tense of です → でした", pattern:"Noun/Adj + でした／じゃありませんでした", meaning:"The past tense of です — 'was/were ~'.", example:"デートは楽しかったです。映画は面白くなかったです。"},
        {title:"Past tense of verbs → ました", pattern:"Verb(ます-stem) + ました", meaning:"The past tense of ます-form verbs.", example:"公園で会いました。(We met at the park.)"},
      ],
      reading:{
        title:"初めてのデート (The first date)",
        passage:"土曜日、公園で会いました。公園の中に小さい動物園があります。動物園の後で、映画館へ行きました。映画はとても面白かったです。楽しいデートでした。",
        translation:"On Saturday, we met at the park. Inside the park there is a small zoo. After the zoo, we went to the movie theater. The movie was very interesting. It was a fun date.",
        questions:[
          {q:"公園の中に何がありますか。", options:["映画館","動物園","レストラン","駅"], answer:1},
          {q:"動物園の後で、どこへ行きましたか。", options:["家","映画館","公園","レストラン"], answer:1},
        ]
      },
      listening:[{jp:"駅の前にコンビニがあります。", translation:"There's a convenience store in front of the station.", question:"Where is the convenience store?", options:["Behind the station","Inside the station","In front of the station","Next to the park"], answer:2}],
      quiz:[
        {q:"公園の中に猫＿＿＿います。 に入るのは？", options:["が","は","を","に"], answer:0},
        {q:"「隣」の意味は？", options:["front","behind","next to","inside"], answer:2},
        {q:"デートは楽しかった＿＿＿。（過去形） に入るのは？", options:["です","でした","ます","ました"], answer:1},
        {q:"公園で会い＿＿＿。（過去形の動詞） に入るのは？", options:["ます","ました","たい","ながら"], answer:1},
        {q:"「約束」の意味は？", options:["park","zoo","promise/appointment","movie theater"], answer:2},
        {q:"駅の前＿＿＿映画館があります。 に入るのは？", options:["に","へ","で","を"], answer:0},
      ]
    },
    {
      id:"n5-l5", title:"Lesson 5: A Trip to Okinawa", section:"core",
      kanji:[
        {char:"山", on:"サン", kun:"やま", meaning:"mountain", strokes:3},
        {char:"川", on:"セン", kun:"かわ", meaning:"river", strokes:3},
        {char:"天", on:"テン", kun:"あめ", meaning:"heaven, sky", strokes:4},
        {char:"空", on:"クウ", kun:"そら", meaning:"sky, empty", strokes:8},
        {char:"雨", on:"ウ", kun:"あめ", meaning:"rain", strokes:8},
        {char:"花", on:"カ", kun:"はな", meaning:"flower", strokes:7},
        {char:"木", on:"モク・ボク", kun:"き", meaning:"tree, wood", strokes:4},
        {char:"石", on:"セキ", kun:"いし", meaning:"stone", strokes:5},
      ],
      vocab:[
        {jp:"大きい", reading:"ookii", meaning:"big", example:"沖縄の海はとても大きいです。", exampleReading:"Okinawa no umi wa totemo ookii desu.", exampleMeaning:"Okinawa's ocean is very big."},
        {jp:"小さい", reading:"chiisai", meaning:"small", example:"小さい島です。", exampleReading:"Chiisai shima desu.", exampleMeaning:"It's a small island."},
        {jp:"きれい", reading:"kirei", meaning:"pretty, clean (na-adj)", example:"海がきれいです。", exampleReading:"Umi ga kirei desu.", exampleMeaning:"The ocean is pretty."},
        {jp:"静か", reading:"shizuka", meaning:"quiet (na-adj)", example:"この島は静かです。", exampleReading:"Kono shima wa shizuka desu.", exampleMeaning:"This island is quiet."},
        {jp:"暑い", reading:"atsui", meaning:"hot (weather)", example:"沖縄は暑いです。", exampleReading:"Okinawa wa atsui desu.", exampleMeaning:"Okinawa is hot."},
        {jp:"寒い", reading:"samui", meaning:"cold (weather)", example:"冬は寒いです。", exampleReading:"Fuyu wa samui desu.", exampleMeaning:"Winter is cold."},
        {jp:"美しい", reading:"utsukushii", meaning:"beautiful", example:"美しい景色ですね。", exampleReading:"Utsukushii keshiki desu ne.", exampleMeaning:"What beautiful scenery."},
        {jp:"楽しみ", reading:"tanoshimi", meaning:"looking forward to", example:"旅行が楽しみです。", exampleReading:"Ryokou ga tanoshimi desu.", exampleMeaning:"I'm looking forward to the trip."},
      ],
      grammar:[
        {title:"い-adjectives (present tense)", pattern:"i-adjective + です", meaning:"Adjectives ending in い (before conjugation) are called i-adjectives. They attach directly to です without needing な.", example:"沖縄は暑いです。(Okinawa is hot.)"},
        {title:"な-adjectives (present tense)", pattern:"na-adjective + です／な + Noun", meaning:"Na-adjectives need な when directly describing a noun, but just です on their own at the end of a sentence.", example:"静かです。／静かな島。(Quiet. / A quiet island.)"},
        {title:"Adjective + Noun (modification)", pattern:"i-adj／na-adj+な + Noun", meaning:"Placing an adjective directly before a noun to describe it.", example:"きれいな海。大きい山。(A pretty ocean. A big mountain.)"},
        {title:"好き(な)／嫌い(な) + が", pattern:"Noun + が + 好き／嫌い", meaning:"'Like/dislike ~' — the object of liking/disliking is marked with が, not を.", example:"海が好きです。(I like the ocean.)"},
      ],
      reading:{
        title:"沖縄旅行 (A trip to Okinawa)",
        passage:"来月、沖縄へ旅行に行きます。沖縄はとても暑くて、海がきれいだと聞きました。わたしは海が好きですから、とても楽しみです。静かな島で、ゆっくり休みたいです。天気がよければ、山にも登りたいです。",
        translation:"Next month I'm going on a trip to Okinawa. I've heard that Okinawa is very hot and the ocean is beautiful. Since I like the ocean, I'm really looking forward to it. I want to relax slowly on a quiet island. If the weather is good, I'd also like to climb a mountain.",
        questions:[
          {q:"沖縄はどんな所だと聞きましたか。", options:["寒くて静か","暑くて海がきれい","小さくてつまらない","雨が多い"], answer:1},
          {q:"筆者はなぜ楽しみにしていますか。", options:["山が好きだから","海が好きだから","静かが嫌いだから","暑いのが嫌いだから"], answer:1},
        ]
      },
      listening:[{jp:"沖縄の海は本当にきれいですね。", translation:"Okinawa's ocean is really beautiful, isn't it.", question:"What is being described as beautiful?", options:["The mountain","The ocean","The sky","The flowers"], answer:1}],
      quiz:[
        {q:"「静か」は何形容詞ですか。", options:["い形容詞","な形容詞","動詞","名詞"], answer:1},
        {q:"沖縄は暑い＿＿＿。（い形容詞＋です） に入るのは？", options:["です","な","に","で"], answer:0},
        {q:"きれい＿＿＿海。（な形容詞＋名詞） に入るのは？", options:["な","い","の","だ"], answer:0},
        {q:"海＿＿＿好きです。（対象を表す） に入るのは？", options:["が","を","に","へ"], answer:0},
        {q:"「美しい」の意味は？", options:["ugly","beautiful","small","quiet"], answer:1},
        {q:"「暑い」の反対語は？", options:["寒い","大きい","小さい","静か"], answer:0},
      ]
    },
    {
      id:"n5-l6", title:"Lesson 6: A Day in Robert's Life", section:"core",
      kanji:[
        {char:"食", on:"ショク", kun:"た.べる", meaning:"eat, food", strokes:9},
        {char:"飲", on:"イン", kun:"の.む", meaning:"to drink", strokes:12},
        {char:"見", on:"ケン", kun:"み.る", meaning:"to see, look", strokes:7},
        {char:"行", on:"コウ", kun:"い.く", meaning:"to go", strokes:6},
        {char:"来", on:"ライ", kun:"く.る", meaning:"to come", strokes:7},
        {char:"出", on:"シュツ", kun:"で.る", meaning:"to exit, put out", strokes:5},
        {char:"入", on:"ニュウ", kun:"はい.る", meaning:"to enter", strokes:2},
        {char:"買", on:"バイ", kun:"か.う", meaning:"to buy", strokes:12},
      ],
      vocab:[
        {jp:"起きる", reading:"okiru", meaning:"to wake up, get up", example:"毎朝七時に起きます。", exampleReading:"Maiasa shichiji ni okimasu.", exampleMeaning:"I wake up at 7 every morning."},
        {jp:"寝る", reading:"neru", meaning:"to sleep, go to bed", example:"十一時に寝ます。", exampleReading:"Juuichiji ni nemasu.", exampleMeaning:"I go to bed at 11."},
        {jp:"働く", reading:"hataraku", meaning:"to work", example:"会社で働いています。", exampleReading:"Kaisha de hataraite imasu.", exampleMeaning:"I work at a company."},
        {jp:"休む", reading:"yasumu", meaning:"to rest, take a break/day off", example:"日曜日は休みます。", exampleReading:"Nichiyoubi wa yasumimasu.", exampleMeaning:"I rest on Sundays."},
        {jp:"忙しい", reading:"isogashii", meaning:"busy", example:"平日は忙しいです。", exampleReading:"Heijitsu wa isogashii desu.", exampleMeaning:"Weekdays are busy."},
        {jp:"楽", reading:"raku", meaning:"comfortable, easy (na-adj)", example:"週末は楽です。", exampleReading:"Shuumatsu wa raku desu.", exampleMeaning:"Weekends are relaxed."},
        {jp:"駅", reading:"eki", meaning:"station", example:"駅まで歩きます。", exampleReading:"Eki made arukimasu.", exampleMeaning:"I walk to the station."},
        {jp:"歩く", reading:"aruku", meaning:"to walk", example:"公園を歩いています。", exampleReading:"Kouen o aruite imasu.", exampleMeaning:"I'm walking through the park."},
      ],
      grammar:[
        {title:"The て-form", pattern:"Verb → て-form (e.g. 食べて, 見て, 行って)", meaning:"One of the most important verb forms in Japanese — a connector form used to link actions, make requests, and build many other grammar patterns. Formation depends on the verb's dictionary-form ending.", example:"起きて、食べて、行きます。(I wake up, eat, and go.)"},
        {title:"～てください (please do)", pattern:"Verb(て-form) + ください", meaning:"A polite request — 'please do ~'.", example:"ここに座ってください。(Please sit here.)"},
        {title:"～ています (ongoing action)", pattern:"Verb(て-form) + います", meaning:"Describes an action in progress — 'is ~ing'.", example:"今、働いています。(I'm working right now.)"},
        {title:"～てもいいです／～てはいけません", pattern:"Verb(て-form) + もいいです／はいけません", meaning:"Granting permission ('may do') or stating prohibition ('must not do').", example:"ここで休んでもいいです。ここで寝てはいけません。"},
      ],
      reading:{
        title:"ロバートさんの一日 (A day in Robert's life)",
        passage:"ロバートさんは毎朝六時半に起きて、シャワーを浴びます。それから朝ご飯を食べて、会社へ行きます。会社で九時から六時まで働いています。今、電話で話しています。夜は早く寝てください、と医者に言われました。",
        translation:"Robert wakes up at 6:30 every morning and takes a shower. After that, he eats breakfast and goes to the office. He works at the office from 9 to 6. Right now, he's talking on the phone. He was told by the doctor, \"Please go to bed early at night.\"",
        questions:[
          {q:"ロバートさんは何時に起きますか。", options:["六時","六時半","七時","八時"], answer:1},
          {q:"今、ロバートさんは何をしていますか。", options:["寝ています","働いています","電話で話しています","食べています"], answer:2},
        ]
      },
      listening:[{jp:"すみません、ここに座ってもいいですか。", translation:"Excuse me, may I sit here?", question:"What is being asked?", options:["Permission to sit","Where the exit is","What time it is","If they can eat here"], answer:0}],
      quiz:[
        {q:"「食べる」の て形 は？", options:["食べて","食べます","食べた","食べない"], answer:0},
        {q:"ここに座って＿＿＿。（お願い） に入るのは？", options:["ください","います","もいい","はいけません"], answer:0},
        {q:"今、働いて＿＿＿。（進行中） に入るのは？", options:["います","ください","もいい","はいけません"], answer:0},
        {q:"ここで寝て＿＿＿。（禁止） に入るのは？", options:["はいけません","もいいです","ください","います"], answer:0},
        {q:"「起きる」の意味は？", options:["to sleep","to wake up","to work","to rest"], answer:1},
        {q:"「忙しい」の反対語は？", options:["楽","寒い","高い","新しい"], answer:0},
      ]
    },
    {
      id:"n5-l7", title:"Lesson 7: Family Picture", section:"core",
      kanji:[
        {char:"人", on:"ジン・ニン", kun:"ひと", meaning:"person", strokes:2},
        {char:"男", on:"ダン", kun:"おとこ", meaning:"man", strokes:7},
        {char:"女", on:"ジョ", kun:"おんな", meaning:"woman", strokes:3},
        {char:"子", on:"シ", kun:"こ", meaning:"child", strokes:3},
        {char:"父", on:"フ", kun:"ちち", meaning:"father", strokes:4},
        {char:"母", on:"ボ", kun:"はは", meaning:"mother", strokes:5},
        {char:"友", on:"ユウ", kun:"とも", meaning:"friend", strokes:4},
        {char:"名", on:"メイ", kun:"な", meaning:"name", strokes:6},
      ],
      vocab:[
        {jp:"家族", reading:"kazoku", meaning:"family", example:"わたしの家族は四人です。", exampleReading:"Watashi no kazoku wa yonin desu.", exampleMeaning:"My family has four people."},
        {jp:"兄弟", reading:"kyoudai", meaning:"siblings", example:"兄弟がいますか。", exampleReading:"Kyoudai ga imasu ka.", exampleMeaning:"Do you have siblings?"},
        {jp:"あげる", reading:"ageru", meaning:"to give (to someone else)", example:"妹にプレゼントをあげます。", exampleReading:"Imouto ni purezento o agemasu.", exampleMeaning:"I'll give my younger sister a present."},
        {jp:"くれる", reading:"kureru", meaning:"to give (to me/my in-group)", example:"父が時計をくれました。", exampleReading:"Chichi ga tokei o kuremashita.", exampleMeaning:"My father gave me a watch."},
        {jp:"もらう", reading:"morau", meaning:"to receive", example:"母から手紙をもらいました。", exampleReading:"Haha kara tegami o moraimashita.", exampleMeaning:"I received a letter from my mother."},
        {jp:"結婚する", reading:"kekkon suru", meaning:"to get married", example:"来年結婚します。", exampleReading:"Rainen kekkon shimasu.", exampleMeaning:"I'll get married next year."},
        {jp:"似ている", reading:"niteiru", meaning:"to resemble, look alike", example:"父と兄は似ています。", exampleReading:"Chichi to ani wa nite imasu.", exampleMeaning:"My father and older brother look alike."},
        {jp:"写真", reading:"shashin", meaning:"photo", example:"家族の写真です。", exampleReading:"Kazoku no shashin desu.", exampleMeaning:"It's a family photo."},
      ],
      grammar:[
        {title:"あげる／くれる／もらう (giving & receiving)", pattern:"Aさんに + Noun + を + あげる／くれる／もらう", meaning:"Japanese distinguishes direction of giving: あげる (I give to someone), くれる (someone gives to me), もらう (I receive from someone).", example:"友達に本をあげました。友達が本をくれました。友達から本をもらいました。"},
        {title:"～ている (resulting state)", pattern:"Verb(て-form) + いる", meaning:"With certain verbs (結婚する, 似る, 知る), ～ている describes a resulting state rather than an ongoing action.", example:"兄は結婚しています。(My brother is married.)"},
        {title:"Verb stem + に行く", pattern:"Verb(ます-stem) + に + 行く／来る", meaning:"'Go/come in order to do ~' — expresses purpose of movement.", example:"写真を撮りに公園へ行きます。(I go to the park to take photos.)"},
        {title:"Counting people", pattern:"一人、二人、三人、四人...", meaning:"People are counted with 人 (にん), except one and two people, which use special readings ひとり and ふたり.", example:"家族は四人です。兄弟は二人います。"},
      ],
      reading:{
        title:"家族の写真 (A family photo)",
        passage:"これはわたしの家族の写真です。父と母と兄とわたしです。兄は去年結婚しました。兄は父に似ています。この写真は、去年の誕生日に父がくれました。とても大切な写真です。",
        translation:"This is a photo of my family. There's my father, mother, older brother, and me. My older brother got married last year. My older brother resembles my father. This photo, my father gave to me on my birthday last year. It's a very precious photo.",
        questions:[
          {q:"兄は誰に似ていますか。", options:["母","父","わたし","誰にも似ていない"], answer:1},
          {q:"この写真は誰がくれましたか。", options:["母","兄","父","友達"], answer:2},
        ]
      },
      listening:[{jp:"兄は去年結婚しました。今は妻と二人で住んでいます。", translation:"My older brother got married last year. Now he lives with his wife.", question:"What is true about the older brother?", options:["He is still single","He got married last year","He lives alone","He has children"], answer:1}],
      quiz:[
        {q:"友達に本を＿＿＿。（自分から相手へ） に入るのは？", options:["あげました","くれました","もらいました","いました"], answer:0},
        {q:"父が時計を＿＿＿。（相手から自分へ） に入るのは？", options:["あげました","くれました","もらいました","いました"], answer:1},
        {q:"兄は結婚して＿＿＿。（状態） に入るのは？", options:["います","ください","ながら","たい"], answer:0},
        {q:"写真を撮り＿＿＿公園へ行きます。（目的） に入るのは？", options:["に","を","で","へ"], answer:0},
        {q:"「兄弟」の意味は？", options:["parents","siblings","children","relatives"], answer:1},
        {q:"家族は四＿＿＿です。（人を数える） に入るのは？", options:["人","匹","個","台"], answer:0},
      ]
    },
    {
      id:"n5-l8", title:"Lesson 8: Barbecue", section:"core",
      kanji:[
        {char:"肉", on:"ニク", kun:"—", meaning:"meat", strokes:6},
        {char:"魚", on:"ギョ", kun:"さかな", meaning:"fish", strokes:11},
        {char:"米", on:"ベイ・マイ", kun:"こめ", meaning:"rice (uncooked)", strokes:6},
        {char:"茶", on:"チャ", kun:"—", meaning:"tea", strokes:9},
        {char:"飯", on:"ハン", kun:"めし", meaning:"cooked rice, meal", strokes:12},
        {char:"皿", on:"—", kun:"さら", meaning:"plate, dish", strokes:5},
        {char:"味", on:"ミ", kun:"あじ", meaning:"taste, flavor", strokes:8},
        {char:"甘", on:"カン", kun:"あま.い", meaning:"sweet", strokes:5},
      ],
      vocab:[
        {jp:"果物", reading:"kudamono", meaning:"fruit", example:"果物が好きです。", exampleReading:"Kudamono ga suki desu.", exampleMeaning:"I like fruit."},
        {jp:"野菜", reading:"yasai", meaning:"vegetables", example:"野菜を食べましょう。", exampleReading:"Yasai o tabemashou.", exampleMeaning:"Let's eat vegetables."},
        {jp:"料理", reading:"ryouri", meaning:"cooking, dish", example:"料理を作ります。", exampleReading:"Ryouri o tsukurimasu.", exampleMeaning:"I'll make a dish."},
        {jp:"美味しい", reading:"oishii", meaning:"delicious", example:"このお肉は美味しいです。", exampleReading:"Kono oniku wa oishii desu.", exampleMeaning:"This meat is delicious."},
        {jp:"辛い", reading:"karai", meaning:"spicy", example:"このソースは辛いです。", exampleReading:"Kono soosu wa karai desu.", exampleMeaning:"This sauce is spicy."},
        {jp:"注文", reading:"chuumon", meaning:"order (at a restaurant)", example:"注文をお願いします。", exampleReading:"Chuumon o onegaishimasu.", exampleMeaning:"I'd like to order, please."},
        {jp:"準備", reading:"junbi", meaning:"preparation", example:"バーベキューの準備をします。", exampleReading:"Baabekyuu no junbi o shimasu.", exampleMeaning:"I'll prepare for the barbecue."},
        {jp:"焼く", reading:"yaku", meaning:"to grill", example:"肉を焼きます。", exampleReading:"Niku o yakimasu.", exampleMeaning:"I'll grill the meat."},
      ],
      grammar:[
        {title:"Short forms (plain form) — the dictionary form", pattern:"Verb dictionary form: 食べる／行く／する etc.", meaning:"So far you've learned the polite ます-form. The plain/short form (dictionary form, ない-form, た-form) is used in casual speech with friends and family, and inside many grammar patterns.", example:"食べます→食べる、行きます→行く、しません→しない"},
        {title:"Short forms in casual speech", pattern:"Plain form + (no です/ます)", meaning:"With close friends, Japanese speakers drop です/ます entirely and use plain forms directly.", example:"これ、美味しい！(This is delicious!) 一緒に行く？(Want to go together?)"},
        {title:"～と思います (I think that ~)", pattern:"Plain form + と思います", meaning:"Quotes one's own thought or opinion.", example:"このお肉は美味しいと思います。(I think this meat is delicious.)"},
        {title:"～と言っていました (reported speech)", pattern:"Plain form + と言っていました", meaning:"Reports what someone else said.", example:"田中さんは来ると言っていました。(Tanaka said they would come.)"},
      ],
      reading:{
        title:"バーベキュー (Barbecue)",
        passage:"週末、公園でバーベキューをしました。友達が野菜と肉を持ってきてくれました。わたしは魚を焼きました。とても美味しいと思います。田中さんは「来年もやりたい」と言っていました。楽しい一日でした。",
        translation:"On the weekend, we had a barbecue at the park. A friend brought vegetables and meat. I grilled fish. I think it was very delicious. Tanaka said, \"I want to do this again next year.\" It was a fun day.",
        questions:[
          {q:"友達は何を持ってきましたか。", options:["魚とお茶","野菜と肉","果物だけ","何も持ってこなかった"], answer:1},
          {q:"田中さんは何と言っていましたか。", options:["もうやりたくない","来年もやりたい","疲れた","美味しくなかった"], answer:1},
        ]
      },
      listening:[{jp:"田中さんはもうすぐ来ると言っていました。", translation:"Tanaka said they would arrive soon.", question:"What did Tanaka say?", options:["They're not coming","They will arrive soon","They already arrived","They forgot"], answer:1}],
      quiz:[
        {q:"「食べる」の辞書形（普通形）は？", options:["食べる","食べます","食べて","食べた"], answer:0},
        {q:"美味しい＿＿＿思います。（意見） に入るのは？", options:["と","を","が","に"], answer:0},
        {q:"田中さんは来る＿＿＿言っていました。（伝聞） に入るのは？", options:["と","を","で","へ"], answer:0},
        {q:"「野菜」の意味は？", options:["fruit","vegetables","meat","fish"], answer:1},
        {q:"友達と話すとき、普通形＿＿＿丁寧形、どちらを使いますか。", options:["普通形","丁寧形","どちらも使わない","分からない"], answer:0},
        {q:"「準備」の意味は？", options:["order","preparation","taste","meal"], answer:1},
      ]
    },
    {
      id:"n5-l9", title:"Lesson 9: Kabuki", section:"core",
      kanji:[
        {char:"音", on:"オン", kun:"おと", meaning:"sound", strokes:9},
        {char:"楽", on:"ガク", kun:"たの.しい", meaning:"music, fun", strokes:13},
        {char:"歌", on:"カ", kun:"うた", meaning:"song", strokes:14},
        {char:"絵", on:"カイ", kun:"え", meaning:"picture", strokes:12},
        {char:"写", on:"シャ", kun:"うつ.す", meaning:"copy, photograph", strokes:5},
        {char:"真", on:"シン", kun:"ま", meaning:"true", strokes:10},
        {char:"遊", on:"ユウ", kun:"あそ.ぶ", meaning:"to play", strokes:12},
        {char:"伝", on:"デン", kun:"つた.わる", meaning:"to transmit, tradition", strokes:6},
      ],
      vocab:[
        {jp:"趣味", reading:"shumi", meaning:"hobby", example:"趣味は何ですか。", exampleReading:"Shumi wa nan desu ka.", exampleMeaning:"What is your hobby?"},
        {jp:"伝統", reading:"dentou", meaning:"tradition", example:"歌舞伎は日本の伝統です。", exampleReading:"Kabuki wa Nihon no dentou desu.", exampleMeaning:"Kabuki is a Japanese tradition."},
        {jp:"舞台", reading:"butai", meaning:"stage", example:"舞台がきれいでした。", exampleReading:"Butai ga kirei deshita.", exampleMeaning:"The stage was beautiful."},
        {jp:"音楽", reading:"ongaku", meaning:"music", example:"音楽を聞くのが好きです。", exampleReading:"Ongaku o kiku no ga suki desu.", exampleMeaning:"I like listening to music."},
        {jp:"見る", reading:"miru", meaning:"to see, watch", example:"歌舞伎を見に行きました。", exampleReading:"Kabuki o mi ni ikimashita.", exampleMeaning:"I went to see kabuki."},
        {jp:"面白い", reading:"omoshiroi", meaning:"interesting, fun", example:"とても面白かったです。", exampleReading:"Totemo omoshirokatta desu.", exampleMeaning:"It was very interesting."},
        {jp:"難しい", reading:"muzukashii", meaning:"difficult", example:"言葉が少し難しかったです。", exampleReading:"Kotoba ga sukoshi muzukashikatta desu.", exampleMeaning:"The language was a little difficult."},
        {jp:"初めて", reading:"hajimete", meaning:"for the first time", example:"初めて歌舞伎を見ました。", exampleReading:"Hajimete kabuki o mimashita.", exampleMeaning:"I saw kabuki for the first time."},
      ],
      grammar:[
        {title:"Qualifying nouns with verbs (relative clauses)", pattern:"Verb(plain form) + Noun", meaning:"A verb in plain form placed directly before a noun describes/modifies that noun — like an English relative clause ('the movie that I watched').", example:"昨日見た映画は面白かったです。(The movie I watched yesterday was interesting.)"},
        {title:"Past short forms", pattern:"Verb plain past: 見た／食べた／した", meaning:"The casual past tense, used in casual speech and inside relative clauses/quotes.", example:"歌舞伎を見た。(I watched kabuki. — casual)"},
        {title:"～んです (explaining a situation)", pattern:"Plain form + んです", meaning:"Adds an explanatory nuance — 'the thing is, ~' — often used to give background or ask about a situation.", example:"どうして遅れたんですか。(Why were you late? [asking for an explanation])"},
        {title:"～なら (if that's the case)", pattern:"Noun／Plain form + なら", meaning:"'If [that topic/condition] is the case, then ~' — responds to something just mentioned.", example:"歌舞伎が好きなら、この舞台劇もおすすめです。(If you like kabuki, I recommend this stage play too.)"},
      ],
      reading:{
        title:"初めての歌舞伎 (My first kabuki)",
        passage:"先週、初めて歌舞伎を見に行きました。友達が予約してくれた席はとてもよかったです。言葉は少し難しかったんですが、舞台はとても美しかったです。歌舞伎が好きなら、来月の公演もおすすめです、と友達が言っていました。",
        translation:"Last week, I went to see kabuki for the first time. The seat my friend booked was very good. The language was a bit difficult, but the stage was very beautiful. My friend said, \"If you like kabuki, I recommend next month's performance too.\"",
        questions:[
          {q:"筆者は歌舞伎について何が難しかったと言っていますか。", options:["席","舞台","言葉","値段"], answer:2},
          {q:"友達は何と言っていましたか。", options:["もう見なくていい","来月の公演もおすすめだ","歌舞伎はつまらない","高すぎる"], answer:1},
        ]
      },
      listening:[{jp:"昨日見た映画、とても面白かったです。", translation:"The movie I watched yesterday was very interesting.", question:"What is being described as interesting?", options:["A book","The movie watched yesterday","A song","A kabuki performance"], answer:1}],
      quiz:[
        {q:"昨日見た＿＿＿は面白かったです。（動詞＋名詞） に入る例として正しいのは？", options:["映画","映画を","映画が","映画に"], answer:0},
        {q:"「初めて」の意味は？", options:["again","for the first time","never","always"], answer:1},
        {q:"どうして遅れた＿＿＿か。（説明を求める） に入るのは？", options:["んです","なら","と","へ"], answer:0},
        {q:"歌舞伎が好き＿＿＿、これもおすすめです。（〜という場合は） に入るのは？", options:["なら","んです","ながら","そう"], answer:0},
        {q:"「難しい」の反対語は？", options:["簡単","面白い","伝統","舞台"], answer:0},
        {q:"「伝統」の意味は？", options:["stage","tradition","music","hobby"], answer:1},
      ]
    },
    {
      id:"n5-l10", title:"Lesson 10: Winter Vacation Plans", section:"core",
      kanji:[
        {char:"年", on:"ネン", kun:"とし", meaning:"year", strokes:6},
        {char:"月", on:"ゲツ・ガツ", kun:"つき", meaning:"month, moon", strokes:4},
        {char:"日", on:"ニチ・ジツ", kun:"ひ・か", meaning:"day, sun", strokes:4},
        {char:"時", on:"ジ", kun:"とき", meaning:"time, hour", strokes:10},
        {char:"週", on:"シュウ", kun:"—", meaning:"week", strokes:11},
        {char:"曜", on:"ヨウ", kun:"—", meaning:"day of the week", strokes:18},
        {char:"午", on:"ゴ", kun:"—", meaning:"noon", strokes:4},
        {char:"今", on:"コン", kun:"いま", meaning:"now", strokes:4},
      ],
      vocab:[
        {jp:"今日", reading:"kyou", meaning:"today", example:"今日は月曜日です。", exampleReading:"Kyou wa getsuyoubi desu.", exampleMeaning:"Today is Monday."},
        {jp:"明日", reading:"ashita", meaning:"tomorrow", example:"明日は休みです。", exampleReading:"Ashita wa yasumi desu.", exampleMeaning:"Tomorrow is a day off."},
        {jp:"冬休み", reading:"fuyuyasumi", meaning:"winter vacation", example:"冬休みに旅行します。", exampleReading:"Fuyuyasumi ni ryokou shimasu.", exampleMeaning:"I'll travel during winter vacation."},
        {jp:"時間", reading:"jikan", meaning:"time", example:"時間がありません。", exampleReading:"Jikan ga arimasen.", exampleMeaning:"I don't have time."},
        {jp:"何時", reading:"nanji", meaning:"what time", example:"今何時ですか。", exampleReading:"Ima nanji desu ka.", exampleMeaning:"What time is it now?"},
        {jp:"電車", reading:"densha", meaning:"train", example:"電車のほうが速いです。", exampleReading:"Densha no hou ga hayai desu.", exampleMeaning:"The train is faster."},
        {jp:"バス", reading:"basu", meaning:"bus", example:"バスより電車が便利です。", exampleReading:"Basu yori densha ga benri desu.", exampleMeaning:"The train is more convenient than the bus."},
        {jp:"速い", reading:"hayai", meaning:"fast", example:"新幹線は速いです。", exampleReading:"Shinkansen wa hayai desu.", exampleMeaning:"The shinkansen is fast."},
      ],
      grammar:[
        {title:"Comparison between two items", pattern:"AはBより + Adjective／Aのほうが + Adjective", meaning:"'A is more ~ than B' — より marks the thing being compared against.", example:"電車のほうがバスより速いです。(The train is faster than the bus.)"},
        {title:"Comparison among three or more", pattern:"～の中で + Noun/Question + が一番 + Adjective", meaning:"'Among ~, ~ is the most ~' — superlative comparison.", example:"冬休みの中で、正月が一番好きです。(Among winter vacation, I like New Year's the most.)"},
        {title:"Adjective/Noun + の (nominalizer)", pattern:"Adjective + の", meaning:"Turns an adjective phrase into a noun-like phrase — 'the ~ one'.", example:"速いのが好きです。(I like the fast one.)"},
        {title:"～のに (even though / for the purpose of)", pattern:"Plain form + のに", meaning:"Can mean 'even though' (contrast) or 'in order to / for ~ing' (purpose), depending on context.", example:"駅まで行くのに三十分かかります。(It takes 30 minutes to get to the station.)"},
      ],
      reading:{
        title:"冬休みの予定 (Winter vacation plans)",
        passage:"今年の冬休みは、家族で旅行に行く予定です。電車のほうがバスより速いですから、新幹線で行きます。冬休みの中で、正月が一番楽しみです。駅まで行くのに、三十分ぐらいかかります。",
        translation:"This year's winter vacation, we plan to go on a trip as a family. Since the train is faster than the bus, we'll go by shinkansen. Among winter vacation, I'm looking forward to New Year's the most. It takes about 30 minutes to get to the station.",
        questions:[
          {q:"なぜ新幹線で行きますか。", options:["安いから","速いから","近いから","楽しいから"], answer:1},
          {q:"駅までどのぐらいかかりますか。", options:["十分","二十分","三十分","一時間"], answer:2},
        ]
      },
      listening:[{jp:"新幹線のほうが飛行機より安いですよ。", translation:"The shinkansen is cheaper than the airplane, you know.", question:"What is being compared?", options:["Speed of train vs bus","Price of shinkansen vs airplane","Size of two cities","Weather in two seasons"], answer:1}],
      quiz:[
        {q:"電車のほうがバス＿＿＿速いです。（比較） に入るのは？", options:["より","で","に","を"], answer:0},
        {q:"冬休みの中で正月が＿＿＿好きです。（最上級） に入るのは？", options:["一番","より","のに","ほど"], answer:0},
        {q:"速い＿＿＿好きです。（形容詞の名詞化） に入るのは？", options:["の","こと","もの","ところ"], answer:0},
        {q:"駅まで行く＿＿＿三十分かかります。（〜するために） に入るのは？", options:["のに","なら","ので","から"], answer:0},
        {q:"「速い」の反対語は？", options:["遅い","高い","安い","近い"], answer:0},
        {q:"「時間」の読み方は？", options:["じかん","なんじ","じかい","とき"], answer:0},
      ]
    },
    {
      id:"n5-l11", title:"Lesson 11: After the Vacation", section:"core",
      kanji:[
        {char:"学", on:"ガク", kun:"まな.ぶ", meaning:"study, learning", strokes:8},
        {char:"校", on:"コウ", kun:"—", meaning:"school", strokes:10},
        {char:"先", on:"セン", kun:"さき", meaning:"previous, ahead", strokes:6},
        {char:"生", on:"セイ", kun:"い.きる", meaning:"life, birth, student", strokes:5},
        {char:"本", on:"ホン", kun:"もと", meaning:"book, origin", strokes:5},
        {char:"読", on:"ドク", kun:"よ.む", meaning:"to read", strokes:14},
        {char:"書", on:"ショ", kun:"か.く", meaning:"to write", strokes:10},
        {char:"語", on:"ゴ", kun:"かた.る", meaning:"language, word", strokes:14},
      ],
      vocab:[
        {jp:"学校", reading:"gakkou", meaning:"school", example:"冬休みが終わって、学校が始まりました。", exampleReading:"Fuyuyasumi ga owatte, gakkou ga hajimarimashita.", exampleMeaning:"Winter vacation ended and school started."},
        {jp:"宿題", reading:"shukudai", meaning:"homework", example:"宿題がたくさんあります。", exampleReading:"Shukudai ga takusan arimasu.", exampleMeaning:"I have a lot of homework."},
        {jp:"試験", reading:"shiken", meaning:"exam", example:"来週試験があります。", exampleReading:"Raishuu shiken ga arimasu.", exampleMeaning:"There is an exam next week."},
        {jp:"忘れる", reading:"wasureru", meaning:"to forget", example:"宿題を忘れました。", exampleReading:"Shukudai o wasuremashita.", exampleMeaning:"I forgot my homework."},
        {jp:"終わる", reading:"owaru", meaning:"to end, finish", example:"授業は三時に終わります。", exampleReading:"Jugyou wa sanji ni owarimasu.", exampleMeaning:"Class ends at 3."},
        {jp:"始まる", reading:"hajimaru", meaning:"to begin, start", example:"新学期が始まりました。", exampleReading:"Shingakki ga hajimarimashita.", exampleMeaning:"The new semester has begun."},
        {jp:"教室", reading:"kyoushitsu", meaning:"classroom", example:"教室で勉強します。", exampleReading:"Kyoushitsu de benkyou shimasu.", exampleMeaning:"I study in the classroom."},
        {jp:"辞書", reading:"jisho", meaning:"dictionary", example:"辞書を使います。", exampleReading:"Jisho o tsukaimasu.", exampleMeaning:"I use a dictionary."},
      ],
      grammar:[
        {title:"～てしまう (completion / regret)", pattern:"Verb(て-form) + しまう", meaning:"Expresses that an action is completed fully, often with a nuance of regret when unintentional.", example:"宿題を忘れてしまいました。(I ended up forgetting my homework.)"},
        {title:"～始める (to start doing)", pattern:"Verb(ます-stem) + 始める", meaning:"'Start ~ing' — marks the beginning of an action.", example:"日本語を勉強し始めました。(I started studying Japanese.)"},
        {title:"Noun A や Noun B (and, non-exhaustive)", pattern:"NounA + や + NounB", meaning:"'~ and ~ [among other things]' — lists a few representative examples, unlike と which lists everything.", example:"教室に本や辞書があります。(There are things like books and dictionaries in the classroom, among others.)"},
        {title:"も (even, emphatic)", pattern:"Noun + も", meaning:"When attached to an extreme example, も means 'even' rather than just 'also'.", example:"宿題が多すぎて、週末も勉強しました。(There was so much homework that I even studied on the weekend.)"},
      ],
      reading:{
        title:"休みの後で (After the vacation)",
        passage:"冬休みが終わって、今日から学校が始まりました。久しぶりに友達に会えて嬉しかったです。でも、宿題を忘れてしまいました！来週から新しい勉強を始めます。教室には本や辞書がたくさんあります。試験のために、週末も勉強するつもりです。",
        translation:"Winter vacation ended, and school started today. I was happy to see my friends again after a while. But, I ended up forgetting my homework! Starting next week, we'll begin new studies. There are lots of things like books and dictionaries in the classroom. For the exam, I plan to study even on the weekend.",
        questions:[
          {q:"筆者は何を忘れてしまいましたか。", options:["辞書","宿題","本","試験"], answer:1},
          {q:"筆者はいつまで勉強するつもりですか。", options:["平日だけ","週末も","今日だけ","勉強しない"], answer:1},
        ]
      },
      listening:[{jp:"すみません、宿題を忘れてしまいました。", translation:"I'm sorry, I ended up forgetting my homework.", question:"What happened?", options:["Homework was finished early","Homework was forgotten","Homework was too easy","There was no homework"], answer:1}],
      quiz:[
        {q:"宿題を忘れて＿＿＿。（後悔） に入るのは？", options:["しまいました","始めました","もいいです","くれました"], answer:0},
        {q:"日本語を勉強し＿＿＿。（〜し始める） に入るのは？", options:["始めました","しまいました","てください","ています"], answer:0},
        {q:"教室に本＿＿＿辞書があります。（例を挙げる） に入るのは？", options:["や","と","も","か"], answer:0},
        {q:"週末＿＿＿勉強しました。（強調：〜さえ） に入るのは？", options:["も","が","を","は"], answer:0},
        {q:"「忘れる」の反対に近い意味は？", options:["覚える","終わる","始まる","書く"], answer:0},
        {q:"「試験」の意味は？", options:["homework","exam","dictionary","classroom"], answer:1},
      ]
    },
    {
      id:"n5-l12", title:"Lesson 12: How Are You Feeling?", section:"core",
      kanji:[
        {char:"体", on:"タイ", kun:"からだ", meaning:"body", strokes:7},
        {char:"力", on:"リョク", kun:"ちから", meaning:"power, strength", strokes:2},
        {char:"医", on:"イ", kun:"—", meaning:"medicine, doctor", strokes:7},
        {char:"者", on:"シャ", kun:"もの", meaning:"person (suffix)", strokes:8},
        {char:"痛", on:"ツウ", kun:"いた.い", meaning:"pain", strokes:12},
        {char:"熱", on:"ネツ", kun:"あつ.い", meaning:"fever, heat", strokes:15},
        {char:"病", on:"ビョウ", kun:"やまい", meaning:"illness", strokes:10},
        {char:"院", on:"イン", kun:"—", meaning:"institution", strokes:10},
      ],
      vocab:[
        {jp:"元気", reading:"genki", meaning:"healthy, energetic", example:"元気ですか。", exampleReading:"Genki desu ka.", exampleMeaning:"Are you doing well?"},
        {jp:"病気", reading:"byouki", meaning:"illness", example:"病気で休みました。", exampleReading:"Byouki de yasumimashita.", exampleMeaning:"I took a day off due to illness."},
        {jp:"病院", reading:"byouin", meaning:"hospital", example:"病院へ行きました。", exampleReading:"Byouin e ikimashita.", exampleMeaning:"I went to the hospital."},
        {jp:"医者", reading:"isha", meaning:"doctor", example:"医者に相談します。", exampleReading:"Isha ni soudan shimasu.", exampleMeaning:"I'll consult a doctor."},
        {jp:"頭が痛い", reading:"atama ga itai", meaning:"to have a headache", example:"頭が痛いです。", exampleReading:"Atama ga itai desu.", exampleMeaning:"I have a headache."},
        {jp:"熱がある", reading:"netsu ga aru", meaning:"to have a fever", example:"少し熱があります。", exampleReading:"Sukoshi netsu ga arimasu.", exampleMeaning:"I have a slight fever."},
        {jp:"薬", reading:"kusuri", meaning:"medicine", example:"薬を飲みます。", exampleReading:"Kusuri o nomimasu.", exampleMeaning:"I'll take medicine."},
        {jp:"大丈夫", reading:"daijoubu", meaning:"okay, fine", example:"もう大丈夫です。", exampleReading:"Mou daijoubu desu.", exampleMeaning:"I'm okay now."},
      ],
      grammar:[
        {title:"～てほしい (want someone to do)", pattern:"Verb(て-form) + ほしい", meaning:"Expresses that the speaker wants another person to do something.", example:"早く元気になってほしいです。(I want you to get better soon.)"},
        {title:"かもしれない (might)", pattern:"Plain form + かもしれない", meaning:"Expresses a weak possibility — 'might be ~'.", example:"風邪かもしれません。(It might be a cold.)"},
        {title:"はずだ (should be, expect)", pattern:"Plain form + はずだ", meaning:"Expresses a strong expectation based on reasoning or evidence — 'it should be the case that ~'.", example:"薬を飲んだから、明日は元気になるはずです。(Since I took medicine, I should feel better tomorrow.)"},
        {title:"～より (simple comparison particle)", pattern:"NounB + より + Adjective", meaning:"A simpler review of より on its own, marking what something is being compared against.", example:"今日は昨日より体調がいいです。(Today my condition is better than yesterday.)"},
      ],
      reading:{
        title:"体調はどうですか (How are you feeling?)",
        passage:"今朝から頭が痛くて、少し熱があります。風邪かもしれません。薬を飲みましたから、明日は今日より元気になるはずです。友達が「早く元気になってほしい」とメールをくれました。今日はゆっくり休みます。",
        translation:"Since this morning I've had a headache and a slight fever. It might be a cold. Since I took medicine, tomorrow I should be feeling better than today. A friend sent me an email saying, \"I want you to get better soon.\" Today I'll rest well.",
        questions:[
          {q:"筆者はどんな症状がありますか。", options:["お腹が痛い","頭が痛くて熱がある","足が痛い","何もない"], answer:1},
          {q:"友達は何と言っていましたか。", options:["病院へ行け","早く元気になってほしい","薬を飲むな","心配していない"], answer:1},
        ]
      },
      listening:[{jp:"薬を飲んだから、明日は元気になるはずです。", translation:"Since I took medicine, I should be feeling better tomorrow.", question:"What is expected?", options:["Feeling worse tomorrow","Feeling better tomorrow","No change","Going to the hospital"], answer:1}],
      quiz:[
        {q:"早く元気になって＿＿＿。（相手にしてほしいこと） に入るのは？", options:["ほしいです","はずです","かもしれません","しまいました"], answer:0},
        {q:"風邪＿＿＿しれません。（弱い可能性） に入るのは？", options:["かも","はず","のに","より"], answer:0},
        {q:"明日は元気になる＿＿＿です。（強い予想） に入るのは？", options:["はず","かも","のに","ほど"], answer:0},
        {q:"今日は昨日＿＿＿体調がいいです。（比較） に入るのは？", options:["より","のに","はず","かも"], answer:0},
        {q:"「大丈夫」の意味は？", options:["sick","okay/fine","painful","tired"], answer:1},
        {q:"「熱がある」の意味は？", options:["to have a headache","to have a fever","to be tired","to be fine"], answer:1},
      ]
    },
{
      id:"n5-l13", title:"Food & Dining", section:"bonus",
      kanji:[
        {char:"肉", on:"ニク", kun:"—", meaning:"meat", strokes:6},
        {char:"魚", on:"ギョ", kun:"さかな", meaning:"fish", strokes:11},
        {char:"米", on:"ベイ・マイ", kun:"こめ", meaning:"rice (uncooked)", strokes:6},
        {char:"茶", on:"チャ", kun:"—", meaning:"tea", strokes:9},
        {char:"飯", on:"ハン", kun:"めし", meaning:"cooked rice, meal", strokes:12},
        {char:"皿", on:"—", kun:"さら", meaning:"plate, dish", strokes:5},
        {char:"味", on:"ミ", kun:"あじ", meaning:"taste, flavor", strokes:8},
        {char:"甘", on:"カン", kun:"あま.い", meaning:"sweet", strokes:5},
      ],
      vocab:[
        {jp:"果物", reading:"kudamono", meaning:"fruit", example:"果物が好きです。", exampleReading:"Kudamono ga suki desu.", exampleMeaning:"I like fruit."},
        {jp:"野菜", reading:"yasai", meaning:"vegetables", example:"野菜を食べましょう。", exampleReading:"Yasai o tabemashou.", exampleMeaning:"Let's eat vegetables."},
        {jp:"料理", reading:"ryouri", meaning:"cooking, dish", example:"料理を作ります。", exampleReading:"Ryouri o tsukurimasu.", exampleMeaning:"I'll make a dish."},
        {jp:"美味しい", reading:"oishii", meaning:"delicious", example:"このケーキは美味しいです。", exampleReading:"Kono keeki wa oishii desu.", exampleMeaning:"This cake is delicious."},
        {jp:"辛い", reading:"karai", meaning:"spicy", example:"カレーが辛いです。", exampleReading:"Karee ga karai desu.", exampleMeaning:"The curry is spicy."},
        {jp:"甘い", reading:"amai", meaning:"sweet", example:"このチョコは甘いです。", exampleReading:"Kono choko wa amai desu.", exampleMeaning:"This chocolate is sweet."},
        {jp:"注文", reading:"chuumon", meaning:"order (at a restaurant)", example:"注文をお願いします。", exampleReading:"Chuumon o onegaishimasu.", exampleMeaning:"I'd like to order, please."},
        {jp:"ご馳走", reading:"gochisou", meaning:"a feast, treat", example:"今日はご馳走ですね。", exampleReading:"Kyou wa gochisou desu ne.", exampleMeaning:"What a feast today, isn't it."},
      ],
      grammar:[
        {title:"～んです (explanatory)", pattern:"Plain form + んです", meaning:"Explains a reason or circumstance, softer and more conversational than plain です.", example:"頭が痛いんです。(It's that I have a headache.)"},
        {title:"～すぎる (too much)", pattern:"i-adj/verb stem + すぎる", meaning:"Expresses an excessive degree — 'too ~'.", example:"辛すぎます。(It's too spicy.)"},
        {title:"～ことができる (can do)", pattern:"Verb(dict form) + ことができる", meaning:"Expresses ability — 'can do ~'.", example:"箸を使うことができます。(I can use chopsticks.)"},
      ],
      reading:{
        title:"レストランで (At a restaurant)",
        passage:"今日、友達と新しいレストランへ行きました。わたしは魚料理を注文しました。とても美味しかったですが、少し辛すぎました。友達は甘いデザートも頼みました。楽しい食事でした。",
        translation:"Today I went to a new restaurant with a friend. I ordered a fish dish. It was very delicious, but a little too spicy. My friend also ordered a sweet dessert. It was an enjoyable meal.",
        questions:[
          {q:"わたしは何を注文しましたか。", options:["肉料理","魚料理","野菜料理","デザート"], answer:1},
          {q:"料理の味はどうでしたか。", options:["甘すぎた","辛すぎた","味がなかった","冷たかった"], answer:1},
        ]
      },
      listening:[{jp:"このスープ、ちょっと味が薄いですね。", translation:"This soup's flavor is a bit weak, isn't it.", question:"What is being commented on?", options:["The soup is too spicy","The soup's flavor is weak","The soup is too hot","The soup is too expensive"], answer:1}],
      quiz:[
        {q:"「魚」の読み方は？", options:["さかな","にく","こめ","ちゃ"], answer:0},
        {q:"「美味しい」の意味は？", options:["bad tasting","delicious","spicy","sweet"], answer:1},
        {q:"この料理は辛＿＿＿。（too spicy）", options:["すぎます","そうです","かもしれません","でしょう"], answer:0},
        {q:"「注文」の意味は？", options:["payment","order","recipe","taste"], answer:1},
        {q:"箸を使うことが＿＿＿ます。（can do）", options:["でき","あり","なり","し"], answer:0},
        {q:"「甘い」の反対語は？", options:["辛い","美味しい","冷たい","熱い"], answer:0},
      ]
    },
    {
      id:"n5-l14", title:"Clothing & Shopping", section:"bonus",
      kanji:[
        {char:"着", on:"チャク", kun:"き.る", meaning:"wear, arrive", strokes:12},
        {char:"服", on:"フク", kun:"—", meaning:"clothes", strokes:8},
        {char:"靴", on:"カ", kun:"くつ", meaning:"shoes", strokes:13},
        {char:"色", on:"ショク", kun:"いろ", meaning:"color", strokes:6},
        {char:"形", on:"ケイ", kun:"かたち", meaning:"shape", strokes:7},
        {char:"数", on:"スウ", kun:"かず", meaning:"number", strokes:13},
        {char:"量", on:"リョウ", kun:"—", meaning:"amount, quantity", strokes:12},
        {char:"品", on:"ヒン", kun:"しな", meaning:"goods, item", strokes:9},
      ],
      vocab:[
        {jp:"服", reading:"fuku", meaning:"clothes", example:"新しい服を買います。", exampleReading:"Atarashii fuku o kaimasu.", exampleMeaning:"I'll buy new clothes."},
        {jp:"靴", reading:"kutsu", meaning:"shoes", example:"靴を試着します。", exampleReading:"Kutsu o shichaku shimasu.", exampleMeaning:"I'll try on the shoes."},
        {jp:"帽子", reading:"boushi", meaning:"hat", example:"帽子をかぶります。", exampleReading:"Boushi o kaburimasu.", exampleMeaning:"I'll wear a hat."},
        {jp:"大きさ", reading:"ookisa", meaning:"size", example:"大きさが合いません。", exampleReading:"Ookisa ga aimasen.", exampleMeaning:"The size doesn't fit."},
        {jp:"試着", reading:"shichaku", meaning:"trying on (clothes)", example:"試着してもいいですか。", exampleReading:"Shichaku shite mo ii desu ka.", exampleMeaning:"May I try this on?"},
        {jp:"割引", reading:"waribiki", meaning:"discount", example:"割引がありますか。", exampleReading:"Waribiki ga arimasu ka.", exampleMeaning:"Is there a discount?"},
        {jp:"値段", reading:"nedan", meaning:"price", example:"値段を確認します。", exampleReading:"Nedan o kakunin shimasu.", exampleMeaning:"I'll check the price."},
        {jp:"店員", reading:"ten'in", meaning:"store clerk", example:"店員に聞きます。", exampleReading:"Ten'in ni kikimasu.", exampleMeaning:"I'll ask the store clerk."},
      ],
      grammar:[
        {title:"～たり～たりする", pattern:"Verb(た-form)たり + Verb(た-form)たりする", meaning:"Lists representative actions among several — 'do things like ~ and ~'.", example:"買い物をしたり、映画を見たりします。(I do things like shopping and watching movies.)"},
        {title:"～前に (before)", pattern:"Verb(dict form)／Noun+の + 前に", meaning:"'Before doing ~'.", example:"買う前に試着します。(I try it on before buying.)"},
        {title:"～ばいい (should do)", pattern:"Verb(ば-form) + いい", meaning:"Suggests the best course of action — 'you should ~'.", example:"大きいサイズを選べばいいです。(You should choose the larger size.)"},
      ],
      reading:{
        title:"洋服を買う (Buying clothes)",
        passage:"週末、デパートへ買い物に行きました。かわいい服を見つけましたが、少し高かったです。試着してから、店員さんに聞きました。「もう少し小さいサイズはありますか。」割引があったので、安く買うことができました。",
        translation:"On the weekend I went shopping at the department store. I found a cute piece of clothing, but it was a bit expensive. After trying it on, I asked the store clerk, \"Do you have a slightly smaller size?\" There was a discount, so I was able to buy it cheaply.",
        questions:[
          {q:"服は最初どうでしたか。", options:["安かった","高かった","汚かった","小さすぎた"], answer:1},
          {q:"店員に何を聞きましたか。", options:["値段","小さいサイズがあるか","営業時間","場所"], answer:1},
        ]
      },
      listening:[{jp:"すみません、これより大きいサイズはありますか。", translation:"Excuse me, is there a bigger size than this?", question:"What is being asked?", options:["A discount","A bigger size","The color","The price"], answer:1}],
      quiz:[
        {q:"「靴」の意味は？", options:["clothes","shoes","hat","color"], answer:1},
        {q:"買い物をし＿＿＿映画を見たりします。（〜たり〜たり）", options:["たり","ながら","てから","ばいい"], answer:0},
        {q:"「割引」の意味は？", options:["price","discount","size","color"], answer:1},
        {q:"大きいサイズを選べ＿＿＿です。（〜すればいい）", options:["ば","たら","ながら","のに"], answer:0},
        {q:"「試着」の意味は？", options:["to buy","to try on","to return","to pay"], answer:1},
        {q:"「色」の読み方は？", options:["いろ","かたち","かず","しな"], answer:0},
      ]
    },
    {
      id:"n5-l15", title:"Body & Health (Bonus Vocabulary)", section:"bonus",
      kanji:[
        {char:"体", on:"タイ", kun:"からだ", meaning:"body", strokes:7},
        {char:"力", on:"リョク", kun:"ちから", meaning:"power, strength", strokes:2},
        {char:"医", on:"イ", kun:"—", meaning:"medicine, doctor", strokes:7},
        {char:"者", on:"シャ", kun:"もの", meaning:"person (suffix)", strokes:8},
        {char:"痛", on:"ツウ", kun:"いた.い", meaning:"pain", strokes:12},
        {char:"熱", on:"ネツ", kun:"あつ.い", meaning:"fever, heat", strokes:15},
        {char:"病", on:"ビョウ", kun:"やまい", meaning:"illness", strokes:10},
        {char:"院", on:"イン", kun:"—", meaning:"institution", strokes:10},
      ],
      vocab:[
        {jp:"元気", reading:"genki", meaning:"healthy, energetic", example:"元気ですか。", exampleReading:"Genki desu ka.", exampleMeaning:"Are you doing well?"},
        {jp:"病気", reading:"byouki", meaning:"illness", example:"病気で休みました。", exampleReading:"Byouki de yasumimashita.", exampleMeaning:"I took a day off due to illness."},
        {jp:"病院", reading:"byouin", meaning:"hospital", example:"病院へ行きました。", exampleReading:"Byouin e ikimashita.", exampleMeaning:"I went to the hospital."},
        {jp:"医者", reading:"isha", meaning:"doctor", example:"医者に相談します。", exampleReading:"Isha ni soudan shimasu.", exampleMeaning:"I'll consult a doctor."},
        {jp:"薬局", reading:"yakkyoku", meaning:"pharmacy", example:"薬局で薬を買います。", exampleReading:"Yakkyoku de kusuri o kaimasu.", exampleMeaning:"I'll buy medicine at the pharmacy."},
        {jp:"怪我", reading:"kega", meaning:"injury", example:"怪我をしました。", exampleReading:"Kega o shimashita.", exampleMeaning:"I got injured."},
        {jp:"休憩", reading:"kyuukei", meaning:"rest, break", example:"少し休憩します。", exampleReading:"Sukoshi kyuukei shimasu.", exampleMeaning:"I'll rest a bit."},
        {jp:"体調", reading:"taichou", meaning:"physical condition", example:"体調が悪いです。", exampleReading:"Taichou ga warui desu.", exampleMeaning:"I don't feel well."},
      ],
      grammar:[
        {title:"～なくてもいい (don't have to)", pattern:"Verb(ない-stem) + くてもいい", meaning:"Expresses that something is not necessary.", example:"薬を飲まなくてもいいです。(You don't have to take medicine.)"},
        {title:"～そうにない (doesn't look like)", pattern:"Verb(ます-stem) + そうにない", meaning:"Something seems unlikely to happen.", example:"熱は下がりそうにないです。(The fever doesn't look like it's going down.)"},
        {title:"～みたいだ (seems like)", pattern:"Noun／Plain form + みたいだ", meaning:"A casual way to express conjecture based on observation.", example:"風邪みたいです。(It seems like a cold.)"},
      ],
      reading:{
        title:"体調が悪い日 (A day of feeling unwell)",
        passage:"今朝から頭が痛くて、熱もあります。風邪みたいです。病院へ行きましたが、薬を飲まなくてもいいと言われました。ゆっくり休めば、すぐに元気になりそうです。今日は仕事を休んで、家で休憩します。",
        translation:"Since this morning I've had a headache and a fever too. It seems like a cold. I went to the hospital, but I was told I don't need to take medicine. If I rest well, I'll probably get better soon. Today I'll take a day off work and rest at home.",
        questions:[
          {q:"医者は何と言いましたか。", options:["薬を飲みなさい","薬を飲まなくてもいい","入院しなさい","すぐ治らない"], answer:1},
          {q:"今日、筆者は何をしますか。", options:["仕事に行く","家で休む","病院に泊まる","旅行する"], answer:1},
        ]
      },
      listening:[{jp:"熱はまだ下がりそうにないですね。", translation:"The fever still doesn't look like it's going down, does it.", question:"What's happening with the fever?", options:["It's already gone","It's still not going down","It's getting worse quickly","It never existed"], answer:1}],
      quiz:[
        {q:"「痛い」の意味は？", options:["happy","painful","healthy","tired"], answer:1},
        {q:"薬を飲ま＿＿＿いいです。（〜する必要がない）", options:["なくても","そうにない","みたいだ","すぎる"], answer:0},
        {q:"「病院」の意味は？", options:["pharmacy","hospital","school","office"], answer:1},
        {q:"熱は下がり＿＿＿。（〜しそうにない）", options:["そうにない","なくてもいい","みたいだ","すぎる"], answer:0},
        {q:"「元気」の意味は？", options:["sick","healthy/energetic","tired","painful"], answer:1},
        {q:"風邪＿＿＿です。（〜のようだ、カジュアル）", options:["みたいだ","なくてもいい","そうにない","すぎる"], answer:0},
      ]
    },
    {
      id:"n5-l16", title:"Hobbies & Free Time", section:"bonus",
      kanji:[
        {char:"音", on:"オン", kun:"おと", meaning:"sound", strokes:9},
        {char:"楽", on:"ガク", kun:"たの.しい", meaning:"music, fun", strokes:13},
        {char:"歌", on:"カ", kun:"うた", meaning:"song", strokes:14},
        {char:"絵", on:"カイ", kun:"え", meaning:"picture", strokes:12},
        {char:"写", on:"シャ", kun:"うつ.す", meaning:"copy, photograph", strokes:5},
        {char:"真", on:"シン", kun:"ま", meaning:"true", strokes:10},
        {char:"遊", on:"ユウ", kun:"あそ.ぶ", meaning:"to play", strokes:12},
        {char:"泳", on:"エイ", kun:"およ.ぐ", meaning:"to swim", strokes:8},
      ],
      vocab:[
        {jp:"趣味", reading:"shumi", meaning:"hobby", example:"趣味は何ですか。", exampleReading:"Shumi wa nan desu ka.", exampleMeaning:"What is your hobby?"},
        {jp:"音楽", reading:"ongaku", meaning:"music", example:"音楽を聞きます。", exampleReading:"Ongaku o kikimasu.", exampleMeaning:"I listen to music."},
        {jp:"映画", reading:"eiga", meaning:"movie", example:"映画を見ます。", exampleReading:"Eiga o mimasu.", exampleMeaning:"I watch movies."},
        {jp:"絵", reading:"e", meaning:"picture, painting", example:"絵を描きます。", exampleReading:"E o kakimasu.", exampleMeaning:"I draw pictures."},
        {jp:"写真", reading:"shashin", meaning:"photo", example:"写真を撮ります。", exampleReading:"Shashin o torimasu.", exampleMeaning:"I take photos."},
        {jp:"旅行", reading:"ryokou", meaning:"travel", example:"旅行が好きです。", exampleReading:"Ryokou ga suki desu.", exampleMeaning:"I like traveling."},
        {jp:"運動", reading:"undou", meaning:"exercise", example:"毎日運動します。", exampleReading:"Mainichi undou shimasu.", exampleMeaning:"I exercise every day."},
        {jp:"楽しみ", reading:"tanoshimi", meaning:"looking forward to", example:"旅行が楽しみです。", exampleReading:"Ryokou ga tanoshimi desu.", exampleMeaning:"I'm looking forward to the trip."},
      ],
      grammar:[
        {title:"～のが好きです (like doing)", pattern:"Verb(dict form) + のが好きです", meaning:"Expresses liking an activity.", example:"泳ぐのが好きです。(I like swimming.)"},
        {title:"～が上手／下手です", pattern:"Noun／Verb(dict)+の + が上手／下手です", meaning:"Describes skill level at something.", example:"歌が上手です。(I'm good at singing.)"},
        {title:"～つもりです (intend to)", pattern:"Verb(dict form) + つもりです", meaning:"Expresses intention.", example:"週末に写真を撮るつもりです。(I intend to take photos on the weekend.)"},
      ],
      reading:{
        title:"わたしの趣味 (My hobby)",
        passage:"わたしの趣味は写真を撮ることです。週末はよく公園へ行って、花や景色の写真を撮ります。音楽を聞くのも好きで、よく歌います。歌はあまり上手ではありませんが、とても楽しいです。今度、友達と旅行に行くとき、たくさん写真を撮るつもりです。",
        translation:"My hobby is taking photos. On weekends I often go to the park and take photos of flowers and scenery. I also like listening to music and often sing. I'm not very good at singing, but it's a lot of fun. Next time I go traveling with a friend, I intend to take a lot of photos.",
        questions:[
          {q:"わたしの趣味は何ですか。", options:["音楽を聞くこと","写真を撮ること","歌うこと","旅行"], answer:1},
          {q:"歌についてどう言っていますか。", options:["とても上手だ","あまり上手ではない","嫌いだ","一度も歌ったことがない"], answer:1},
        ]
      },
      listening:[{jp:"泳ぐのが好きで、週に二回プールに行きます。", translation:"I like swimming, and I go to the pool twice a week.", question:"What does the speaker like?", options:["Running","Swimming","Singing","Photography"], answer:1}],
      quiz:[
        {q:"「趣味」の意味は？", options:["work","hobby","school","family"], answer:1},
        {q:"泳ぐ＿＿＿好きです。（〜することが）", options:["のが","のを","ことに","ために"], answer:0},
        {q:"「写真」の読み方は？", options:["しゃしん","おんがく","うんどう","しゅみ"], answer:0},
        {q:"歌が＿＿＿です。（得意）", options:["上手","つもり","すぎ","そう"], answer:0},
        {q:"「絵」の意味は？", options:["music","picture","photo","song"], answer:1},
        {q:"写真を撮る＿＿＿です。（意図）", options:["つもり","ばかり","ながら","ことができる"], answer:0},
      ]
    },
    {
      id:"n5-l17", title:"Emotions & Describing People", section:"bonus",
      kanji:[
        {char:"好", on:"コウ", kun:"す.き", meaning:"to like", strokes:6},
        {char:"嫌", on:"ケン", kun:"きら.い", meaning:"to dislike", strokes:13},
        {char:"心", on:"シン", kun:"こころ", meaning:"heart, mind", strokes:4},
        {char:"配", on:"ハイ", kun:"くば.る", meaning:"to distribute, worry", strokes:10},
        {char:"静", on:"セイ", kun:"しず.か", meaning:"quiet", strokes:14},
        {char:"騒", on:"ソウ", kun:"さわ.ぐ", meaning:"noisy", strokes:18},
        {char:"優", on:"ユウ", kun:"やさ.しい", meaning:"gentle, kind", strokes:17},
        {char:"親", on:"シン", kun:"おや", meaning:"parent, close", strokes:16},
      ],
      vocab:[
        {jp:"好き", reading:"suki", meaning:"like, fond of", example:"日本が好きです。", exampleReading:"Nihon ga suki desu.", exampleMeaning:"I like Japan."},
        {jp:"嫌い", reading:"kirai", meaning:"dislike", example:"虫が嫌いです。", exampleReading:"Mushi ga kirai desu.", exampleMeaning:"I dislike bugs."},
        {jp:"心配", reading:"shinpai", meaning:"worry", example:"心配しないでください。", exampleReading:"Shinpai shinaide kudasai.", exampleMeaning:"Please don't worry."},
        {jp:"安心", reading:"anshin", meaning:"relief, peace of mind", example:"安心しました。", exampleReading:"Anshin shimashita.", exampleMeaning:"I felt relieved."},
        {jp:"静か", reading:"shizuka", meaning:"quiet", example:"図書館は静かです。", exampleReading:"Toshokan wa shizuka desu.", exampleMeaning:"The library is quiet."},
        {jp:"親切", reading:"shinsetsu", meaning:"kind", example:"親切な人ですね。", exampleReading:"Shinsetsu na hito desu ne.", exampleMeaning:"What a kind person."},
        {jp:"優しい", reading:"yasashii", meaning:"gentle, kind", example:"優しい先生です。", exampleReading:"Yasashii sensei desu.", exampleMeaning:"A kind teacher."},
        {jp:"嬉しい", reading:"ureshii", meaning:"happy, glad", example:"会えて嬉しいです。", exampleReading:"Aete ureshii desu.", exampleMeaning:"I'm glad to meet you."},
      ],
      grammar:[
        {title:"～ばかり (just did)", pattern:"Verb(た-form) + ばかり", meaning:"'Just did ~' — the action finished very recently.", example:"来たばかりです。(I just arrived.)"},
        {title:"～ようだ (seems)", pattern:"Plain form + ようだ", meaning:"Conjecture based on what's observed.", example:"嬉しいようですね。(You seem happy.)"},
        {title:"～のに (although)", pattern:"Plain form + のに", meaning:"'Although, even though' — often implies a complaint or surprise.", example:"静かなのに眠れません。(Even though it's quiet, I can't sleep.)"},
      ],
      reading:{
        title:"優しい先生 (A kind teacher)",
        passage:"わたしの学校の先生はとても優しいです。学生が心配しているとき、いつも親切に話を聞いてくれます。教室はいつも静かで、勉強しやすいです。今日、テストの結果を見て、とても嬉しかったです。先生のおかげで、日本語が好きになりました。",
        translation:"My school's teacher is very kind. When students are worried, they always kindly listen. The classroom is always quiet and easy to study in. Today, I saw my test results and was very happy. Thanks to the teacher, I've come to like Japanese.",
        questions:[
          {q:"先生はどんな人ですか。", options:["厳しい","優しい","嫌い","静か"], answer:1},
          {q:"筆者はなぜ嬉しかったですか。", options:["先生に褒められた","テストの結果を見た","休みだった","友達に会った"], answer:1},
        ]
      },
      listening:[{jp:"静かなのに、全然眠れませんでした。", translation:"Even though it was quiet, I couldn't sleep at all.", question:"What's the situation?", options:["It was noisy and couldn't sleep","It was quiet but still couldn't sleep","It was quiet and slept well","It was noisy and slept well"], answer:1}],
      quiz:[
        {q:"「優しい」の意味は？", options:["strict","gentle/kind","noisy","scary"], answer:1},
        {q:"来た＿＿＿です。（〜したところ）", options:["ばかり","のに","ようだ","つもり"], answer:0},
        {q:"「心配」の意味は？", options:["happiness","worry","quiet","kindness"], answer:1},
        {q:"静かな＿＿＿眠れません。（〜けれど）", options:["のに","ばかり","ようだ","ながら"], answer:0},
        {q:"「嬉しい」の意味は？", options:["sad","happy","angry","tired"], answer:1},
        {q:"嬉しい＿＿＿ですね。（見た目から）", options:["ようだ","ばかり","のに","すぎる"], answer:0},
      ]
    },
    {
      id:"n5-l18", title:"Counting Objects & Numbers Review", section:"bonus",
      kanji:[
        {char:"枚", on:"マイ", kun:"—", meaning:"counter for flat objects", strokes:8},
        {char:"冊", on:"サツ", kun:"—", meaning:"counter for books", strokes:5},
        {char:"匹", on:"ヒツ", kun:"—", meaning:"counter for small animals", strokes:4},
        {char:"台", on:"ダイ", kun:"—", meaning:"counter for machines", strokes:5},
        {char:"杯", on:"ハイ", kun:"—", meaning:"counter for cups", strokes:8},
        {char:"個", on:"コ", kun:"—", meaning:"general counter", strokes:10},
        {char:"回", on:"カイ", kun:"まわ.る", meaning:"times, frequency", strokes:6},
        {char:"番", on:"バン", kun:"—", meaning:"number, order", strokes:12},
      ],
      vocab:[
        {jp:"一枚", reading:"ichimai", meaning:"one (flat object)", example:"紙を一枚ください。", exampleReading:"Kami o ichimai kudasai.", exampleMeaning:"Please give me one sheet of paper."},
        {jp:"二冊", reading:"nisatsu", meaning:"two (books)", example:"本を二冊買いました。", exampleReading:"Hon o nisatsu kaimashita.", exampleMeaning:"I bought two books."},
        {jp:"三匹", reading:"sanbiki", meaning:"three (small animals)", example:"猫が三匹います。", exampleReading:"Neko ga sanbiki imasu.", exampleMeaning:"There are three cats."},
        {jp:"四台", reading:"yondai", meaning:"four (machines)", example:"車が四台あります。", exampleReading:"Kuruma ga yondai arimasu.", exampleMeaning:"There are four cars."},
        {jp:"五杯", reading:"gohai", meaning:"five (cups)", example:"お茶を五杯飲みました。", exampleReading:"Ocha o gohai nomimashita.", exampleMeaning:"I drank five cups of tea."},
        {jp:"六個", reading:"rokko", meaning:"six (general items)", example:"りんごが六個あります。", exampleReading:"Ringo ga rokko arimasu.", exampleMeaning:"There are six apples."},
        {jp:"一回", reading:"ikkai", meaning:"one time", example:"一回だけ食べました。", exampleReading:"Ikkai dake tabemashita.", exampleMeaning:"I ate it only once."},
        {jp:"一番", reading:"ichiban", meaning:"number one, most", example:"これが一番好きです。", exampleReading:"Kore ga ichiban suki desu.", exampleMeaning:"I like this the most."},
      ],
      grammar:[
        {title:"Counters (助数詞)", pattern:"Noun + Number + Counter", meaning:"Japanese uses different counting words depending on the type of object.", example:"猫が二匹います。(There are two cats.)"},
        {title:"～で一番 (the most ~)", pattern:"Noun + で一番 + Adjective", meaning:"Superlative — 'the most ~ in/of ~'.", example:"クラスで一番背が高いです。(The tallest in the class.)"},
        {title:"～ずつ (each, apiece)", pattern:"Number+Counter + ずつ", meaning:"Distributing an equal amount to each.", example:"一人二個ずつ食べます。(Each person eats two each.)"},
      ],
      reading:{
        title:"数え方 (How to count)",
        passage:"日本語には、物によって違う数え方があります。紙は「まい」で数えます。本は「さつ」、猫や犬は「ひき」で数えます。テーブルの上にりんごが六個あります。クラスで、わたしは背が一番高いです。みんなにりんごを一個ずつあげました。",
        translation:"In Japanese, there are different ways of counting depending on the object. Paper is counted with \"mai.\" Books are counted with \"satsu,\" and cats and dogs with \"hiki.\" There are six apples on the table. In the class, I am the tallest. I gave everyone one apple each.",
        questions:[
          {q:"猫はどう数えますか。", options:["まい","さつ","ひき","こ"], answer:2},
          {q:"クラスで一番背が高いのは誰ですか。", options:["友達","先生","わたし","分からない"], answer:2},
        ]
      },
      listening:[{jp:"すみません、コーヒーを二杯お願いします。", translation:"Excuse me, two coffees please.", question:"What is being ordered?", options:["One coffee","Two coffees","Two teas","Two waters"], answer:1}],
      quiz:[
        {q:"本を数えるとき使うのは？", options:["まい","さつ","ひき","だい"], answer:1},
        {q:"クラスで一番＿＿＿。（最上級）", options:["高いです","高いそうです","高そうです","高すぎます"], answer:0},
        {q:"猫を数えるときは？", options:["まい","さつ","ひき","こ"], answer:2},
        {q:"一人二個＿＿＿食べます。（それぞれ）", options:["ずつ","ぐらい","など","しか"], answer:0},
        {q:"紙を数えるときは？", options:["まい","さつ","ひき","だい"], answer:0},
        {q:"「一番」の意味は？", options:["second","number one/most","last","none"], answer:1},
      ]
    },
    {
      id:"n5-l19", title:"Time, Calendar & Age", section:"bonus",
      kanji:[
        {char:"昨", on:"サク", kun:"—", meaning:"yesterday- (prefix)", strokes:9},
        {char:"明", on:"メイ", kun:"あか.るい", meaning:"bright, next (明日)", strokes:8},
        {char:"来", on:"ライ", kun:"く.る", meaning:"to come, next (来年)", strokes:7},
        {char:"毎", on:"マイ", kun:"—", meaning:"every", strokes:6},
        {char:"歳", on:"サイ", kun:"—", meaning:"years old (age counter)", strokes:13},
        {char:"誕", on:"タン", kun:"—", meaning:"birth (誕生日)", strokes:15},
        {char:"週", on:"シュウ", kun:"—", meaning:"week", strokes:11},
        {char:"間", on:"カン", kun:"あいだ", meaning:"interval, between", strokes:12},
      ],
      vocab:[
        {jp:"誕生日", reading:"tanjoubi", meaning:"birthday", example:"誕生日はいつですか。", exampleReading:"Tanjoubi wa itsu desu ka.", exampleMeaning:"When is your birthday?"},
        {jp:"年齢", reading:"nenrei", meaning:"age", example:"年齢を聞くのは失礼な時もあります。", exampleReading:"Nenrei o kiku no wa shitsurei na toki mo arimasu.", exampleMeaning:"Asking someone's age can sometimes be rude."},
        {jp:"何歳", reading:"nansai", meaning:"how old", example:"何歳ですか。", exampleReading:"Nansai desu ka.", exampleMeaning:"How old are you?"},
        {jp:"二十歳", reading:"hatachi", meaning:"20 years old (special reading)", example:"来月二十歳になります。", exampleReading:"Raigetsu hatachi ni narimasu.", exampleMeaning:"I'll turn 20 next month."},
        {jp:"今年", reading:"kotoshi", meaning:"this year", example:"今年は忙しいです。", exampleReading:"Kotoshi wa isogashii desu.", exampleMeaning:"This year is busy."},
        {jp:"来年", reading:"rainen", meaning:"next year", example:"来年、日本へ行きます。", exampleReading:"Rainen, Nihon e ikimasu.", exampleMeaning:"Next year, I'll go to Japan."},
        {jp:"先月", reading:"sengetsu", meaning:"last month", example:"先月、引っ越しました。", exampleReading:"Sengetsu, hikkoshimashita.", exampleMeaning:"I moved last month."},
        {jp:"来週", reading:"raishuu", meaning:"next week", example:"来週会いましょう。", exampleReading:"Raishuu aimashou.", exampleMeaning:"Let's meet next week."},
      ],
      grammar:[
        {title:"The age counter ～歳", pattern:"Number + 歳（さい）", meaning:"Used to state age. Most numbers attach regularly, but a few have irregular readings — most famously 二十歳 (はたち, 20 years old), which doesn't use さい's usual pattern at all.", example:"二十五歳です。(I'm 25 years old.) 二十歳です。(I'm 20 years old — hatachi, not nijussai.)"},
        {title:"Calendar words: 今／来／先 + time unit", pattern:"今／来／先 + 年／月／週／日", meaning:"These three prefixes combine with time units to mean 'this/next/last ~'. Note 明日/昨日 (tomorrow/yesterday) are irregular and don't follow this exact pattern.", example:"今年 (this year), 来月 (next month), 先週 (last week)."},
        {title:"Asking age politely", pattern:"何歳ですか（casual）／おいくつですか（polite）", meaning:"おいくつですか is the more polite way to ask someone's age, often used with elders or in formal contexts.", example:"失礼ですが、おいくつですか。(Excuse me, but may I ask your age?)"},
      ],
      reading:{
        title:"たんじょうび (Birthday)",
        passage:"来週、わたしの誕生日です。二十歳になります。今年は家族と友達をレストランに招待するつもりです。先月からずっと楽しみにしていました。来年は大学を卒業しますから、今年の誕生日は特別です。",
        translation:"Next week is my birthday. I'll turn 20. This year, I plan to invite family and friends to a restaurant. I've been looking forward to it since last month. Next year I'll graduate from university, so this year's birthday is special.",
        questions:[
          {q:"誕生日に何歳になりますか。", options:["十八歳","十九歳","二十歳","二十一歳"], answer:2},
          {q:"来年、何がありますか。", options:["結婚","卒業","引っ越し","旅行"], answer:1},
        ]
      },
      listening:[{jp:"お誕生日、おめでとうございます。何歳になりましたか。", translation:"Happy birthday! How old did you turn?", question:"What is being asked?", options:["Where they live","Their age","Their job","Their name"], answer:1}],
      quiz:[
        {q:"「二十歳」の読み方は？", options:["にじゅっさい","はたち","にじっさい","にじゅうさい"], answer:1},
        {q:"「来年」の意味は？", options:["this year","next year","last year","every year"], answer:1},
        {q:"「おいくつですか」はどんな聞き方ですか。", options:["カジュアル","丁寧","失礼","子供っぽい"], answer:1},
        {q:"「先月」の意味は？", options:["this month","next month","last month","every month"], answer:2},
        {q:"「誕生日」の読み方は？", options:["たんじょうび","ねんれい","なんさい","こんげつ"], answer:0},
        {q:"「毎」の意味は？", options:["next","every","last","this"], answer:1},
      ]
    },
    {
      id:"n5-l20", title:"Body, Colors, Animals & Nature", section:"bonus",
      kanji:[
        {char:"目", on:"モク", kun:"め", meaning:"eye", strokes:5},
        {char:"耳", on:"ジ", kun:"みみ", meaning:"ear", strokes:6},
        {char:"口", on:"コウ", kun:"くち", meaning:"mouth", strokes:3},
        {char:"手", on:"シュ", kun:"て", meaning:"hand", strokes:4},
        {char:"足", on:"ソク", kun:"あし", meaning:"foot, leg", strokes:7},
        {char:"顔", on:"ガン", kun:"かお", meaning:"face", strokes:18},
        {char:"頭", on:"トウ", kun:"あたま", meaning:"head", strokes:16},
        {char:"鼻", on:"ビ", kun:"はな", meaning:"nose", strokes:14},
      ],
      vocab:[
        {jp:"赤い", reading:"akai", meaning:"red", example:"赤い花がきれいです。", exampleReading:"Akai hana ga kirei desu.", exampleMeaning:"The red flower is pretty."},
        {jp:"青い", reading:"aoi", meaning:"blue", example:"空が青いです。", exampleReading:"Sora ga aoi desu.", exampleMeaning:"The sky is blue."},
        {jp:"黄色い", reading:"kiiroi", meaning:"yellow", example:"黄色いバナナ。", exampleReading:"Kiiroi banana.", exampleMeaning:"A yellow banana."},
        {jp:"白い", reading:"shiroi", meaning:"white", example:"白い猫がいます。", exampleReading:"Shiroi neko ga imasu.", exampleMeaning:"There is a white cat."},
        {jp:"黒い", reading:"kuroi", meaning:"black", example:"黒い靴を買いました。", exampleReading:"Kuroi kutsu o kaimashita.", exampleMeaning:"I bought black shoes."},
        {jp:"犬", reading:"inu", meaning:"dog", example:"犬を飼っています。", exampleReading:"Inu o katte imasu.", exampleMeaning:"I keep a dog (as a pet)."},
        {jp:"猫", reading:"neko", meaning:"cat", example:"猫が好きです。", exampleReading:"Neko ga suki desu.", exampleMeaning:"I like cats."},
        {jp:"鳥", reading:"tori", meaning:"bird", example:"鳥が飛んでいます。", exampleReading:"Tori ga tonde imasu.", exampleMeaning:"A bird is flying."},
      ],
      grammar:[
        {title:"Body-part idioms", pattern:"Body word + が/を + Adjective/Verb", meaning:"Japanese has many set expressions using body parts that don't translate literally — worth learning as fixed phrases.", example:"お腹がすきました。(lit. 'stomach became empty' — I'm hungry.) 頭がいいです。(lit. 'head is good' — smart.)"},
        {title:"Color adjectives: い-adjective vs plain noun", pattern:"赤い／青い／黄色い／白い／黒い (i-adjectives) vs ピンク／グレー (nouns, need の or じゃありません)", meaning:"The core basic colors (red, blue, yellow, white, black, etc.) are native i-adjectives, but many colors borrowed from other languages (pink, gray, etc.) behave as nouns instead.", example:"赤いかばん (a red bag) vs ピンクのかばん (a pink bag — needs の)."},
        {title:"Counting animals: 匹 vs 頭", pattern:"匹（ひき）for small animals; 頭（とう）for large animals", meaning:"Small animals (cats, dogs, fish, insects) use 匹; large animals (cows, horses, elephants) use 頭 instead.", example:"猫が二匹います。(Two cats.) 馬が一頭います。(One horse.)"},
      ],
      reading:{
        title:"わたしのペット (My pet)",
        passage:"わたしは白い猫を飼っています。目が青くて、とてもかわいいです。毎朝、顔を洗ってから、猫にご飯をあげます。猫は耳がいいですから、わたしの足音を聞くと、すぐに来ます。",
        translation:"I keep a white cat. Its eyes are blue, and it's very cute. Every morning, after I wash my face, I give the cat food. Since the cat has good hearing (ears), when it hears my footsteps, it comes right away.",
        questions:[
          {q:"猫の目は何色ですか。", options:["赤","青","黄色","黒"], answer:1},
          {q:"猫はなぜすぐに来ますか。", options:["目がいいから","耳がいいから","鼻がいいから","足が速いから"], answer:1},
        ]
      },
      listening:[{jp:"あの黒い犬、とてもかわいいですね。", translation:"That black dog is very cute, isn't it.", question:"What color is the dog?", options:["White","Black","Brown","Yellow"], answer:1}],
      quiz:[
        {q:"「耳」の意味は？", options:["eye","ear","nose","mouth"], answer:1},
        {q:"猫を数えるときの単位は？", options:["頭","匹","羽","台"], answer:1},
        {q:"「頭がいい」の意味は？", options:["headache","smart","tall","strong"], answer:1},
        {q:"ピンクのかばん — なぜ「の」が必要ですか。", options:["ピンクは形容詞だから","ピンクは名詞だから","文法の間違い","必要ない"], answer:1},
        {q:"「白い」の意味は？", options:["black","white","red","blue"], answer:1},
        {q:"「鼻」の読み方は？", options:["はな","くち","あし","かお"], answer:0},
      ]
    },
    {
      id:"n5-l21", title:"Weather, Transportation & Directions", section:"bonus",
      kanji:[
        {char:"雪", on:"セツ", kun:"ゆき", meaning:"snow", strokes:11},
        {char:"風", on:"フウ", kun:"かぜ", meaning:"wind", strokes:9},
        {char:"涼", on:"リョウ", kun:"すず.しい", meaning:"cool", strokes:11},
        {char:"車", on:"シャ", kun:"くるま", meaning:"car, vehicle", strokes:7},
        {char:"道", on:"ドウ", kun:"みち", meaning:"road, way", strokes:12},
        {char:"線", on:"セン", kun:"—", meaning:"line, route", strokes:15},
        {char:"急", on:"キュウ", kun:"いそ.ぐ", meaning:"urgent, express (急行)", strokes:9},
        {char:"各", on:"カク", kun:"おのおの", meaning:"each (各駅=local train)", strokes:6},
      ],
      vocab:[
        {jp:"天気", reading:"tenki", meaning:"weather", example:"今日の天気はどうですか。", exampleReading:"Kyou no tenki wa dou desu ka.", exampleMeaning:"How's the weather today?"},
        {jp:"晴れ", reading:"hare", meaning:"sunny, clear skies", example:"明日は晴れでしょう。", exampleReading:"Ashita wa hare deshou.", exampleMeaning:"Tomorrow will probably be sunny."},
        {jp:"バス停", reading:"basu tei", meaning:"bus stop", example:"バス停はあそこです。", exampleReading:"Basu tei wa asoko desu.", exampleMeaning:"The bus stop is over there."},
        {jp:"切符", reading:"kippu", meaning:"ticket", example:"切符を買いました。", exampleReading:"Kippu o kaimashita.", exampleMeaning:"I bought a ticket."},
        {jp:"乗り換え", reading:"norikae", meaning:"transfer (trains/buses)", example:"次の駅で乗り換えます。", exampleReading:"Tsugi no eki de norikaemasu.", exampleMeaning:"I'll transfer at the next station."},
        {jp:"まっすぐ", reading:"massugu", meaning:"straight ahead", example:"まっすぐ行ってください。", exampleReading:"Massugu itte kudasai.", exampleMeaning:"Please go straight."},
        {jp:"曲がる", reading:"magaru", meaning:"to turn", example:"次の角を右に曲がってください。", exampleReading:"Tsugi no kado o migi ni magatte kudasai.", exampleMeaning:"Please turn right at the next corner."},
        {jp:"急行", reading:"kyuukou", meaning:"express train", example:"急行に乗りましょう。", exampleReading:"Kyuukou ni norimashou.", exampleMeaning:"Let's take the express train."},
      ],
      grammar:[
        {title:"Describing weather", pattern:"天気は + Adjective／Noun + です／でしょう", meaning:"Combines with adjectives and でしょう (probably) to describe or predict weather.", example:"明日は雨でしょう。(Tomorrow will probably be rainy.)"},
        {title:"Giving directions", pattern:"まっすぐ行く／右・左に曲がる／～番目の角", meaning:"Core direction-giving phrases: go straight, turn right/left, the Nth corner.", example:"二番目の角を左に曲がってください。(Please turn left at the second corner.)"},
        {title:"Transportation particles review", pattern:"～に乗る（board）／～から降りる（get off）／～で行く（go by）", meaning:"に marks what you board, から marks what you get off of, で marks the means of transport.", example:"電車に乗って、次の駅で降ります。バスで行きます。"},
      ],
      reading:{
        title:"駅までの道 (The way to the station)",
        passage:"今日は天気が悪くて、風が強いです。雪も少し降っています。駅まで歩くのは大変ですから、バスに乗ります。バス停はこの道をまっすぐ行って、二番目の角を右に曲がった所にあります。駅で急行に乗り換えます。",
        translation:"Today the weather is bad and the wind is strong. It's also snowing a little. Since walking to the station is hard, I'll take the bus. The bus stop is straight down this road, at the place where you turn right at the second corner. I'll transfer to the express train at the station.",
        questions:[
          {q:"今日の天気はどうですか。", options:["晴れ","風が強くて雪が降っている","暑い","涼しい"], answer:1},
          {q:"バス停はどこにありますか。", options:["一番目の角","二番目の角を右に曲がった所","駅の中","家の前"], answer:1},
        ]
      },
      listening:[{jp:"次の角を左に曲がると、駅が見えます。", translation:"If you turn left at the next corner, you'll see the station.", question:"What is being explained?", options:["Weather forecast","Directions to the station","A train schedule","A ticket price"], answer:1}],
      quiz:[
        {q:"「まっすぐ」の意味は？", options:["turn","straight ahead","stop","behind"], answer:1},
        {q:"バスに＿＿＿ます。（乗る対象を表す） に入るのは？", options:["に","を","で","から"], answer:0},
        {q:"次の駅で＿＿＿ます。（降りる） に入るのは？", options:["降り","乗り","曲がり","歩き"], answer:0},
        {q:"「切符」の意味は？", options:["map","ticket","bus stop","station"], answer:1},
        {q:"「雪」の読み方は？", options:["ゆき","かぜ","あめ","はれ"], answer:0},
        {q:"「急行」の意味は？", options:["local train","express train","bus","taxi"], answer:1},
      ]
    },
    {
      id:"n5-l22", title:"House, Technology & Daily Objects", section:"bonus",
      kanji:[
        {char:"家", on:"カ", kun:"いえ", meaning:"house, home", strokes:10},
        {char:"室", on:"シツ", kun:"—", meaning:"room", strokes:9},
        {char:"窓", on:"ソウ", kun:"まど", meaning:"window", strokes:11},
        {char:"器", on:"キ", kun:"うつわ", meaning:"vessel, device (食器)", strokes:15},
        {char:"機", on:"キ", kun:"—", meaning:"machine (機械, 飛行機)", strokes:16},
        {char:"械", on:"カイ", kun:"—", meaning:"machinery (機械)", strokes:11},
        {char:"使", on:"シ", kun:"つか.う", meaning:"to use", strokes:8},
        {char:"開", on:"カイ", kun:"あ.ける", meaning:"to open", strokes:12},
      ],
      vocab:[
        {jp:"部屋", reading:"heya", meaning:"room", example:"部屋を掃除します。", exampleReading:"Heya o souji shimasu.", exampleMeaning:"I'll clean the room."},
        {jp:"窓", reading:"mado", meaning:"window", example:"窓を開けてください。", exampleReading:"Mado o akete kudasai.", exampleMeaning:"Please open the window."},
        {jp:"テレビ", reading:"terebi", meaning:"television", example:"テレビを見ます。", exampleReading:"Terebi o mimasu.", exampleMeaning:"I'll watch TV."},
        {jp:"パソコン", reading:"pasokon", meaning:"personal computer", example:"パソコンで仕事をします。", exampleReading:"Pasokon de shigoto o shimasu.", exampleMeaning:"I work on the computer."},
        {jp:"スマホ", reading:"sumaho", meaning:"smartphone", example:"スマホを忘れました。", exampleReading:"Sumaho o wasuremashita.", exampleMeaning:"I forgot my smartphone."},
        {jp:"インターネット", reading:"intaanetto", meaning:"internet", example:"インターネットで調べます。", exampleReading:"Intaanetto de shirabemasu.", exampleMeaning:"I'll look it up on the internet."},
        {jp:"アプリ", reading:"apuri", meaning:"app", example:"新しいアプリをダウンロードします。", exampleReading:"Atarashii apuri o daunroodo shimasu.", exampleMeaning:"I'll download a new app."},
        {jp:"パスワード", reading:"pasuwaado", meaning:"password", example:"パスワードを忘れました。", exampleReading:"Pasuwaado o wasuremashita.", exampleMeaning:"I forgot my password."},
      ],
      grammar:[
        {title:"Household existence review", pattern:"部屋に + Noun + が + あります", meaning:"Reinforces existence sentences from earlier lessons, applied to household objects.", example:"部屋にテレビとパソコンがあります。(There's a TV and a computer in the room.)"},
        {title:"Katakana loanwords for technology", pattern:"スマホ／アプリ／インターネット／パスワード etc.", meaning:"Modern technology vocabulary is overwhelmingly katakana loanwords — recognizing these is often easier than expected once you know the katakana chart, since many resemble their English source words.", example:"パソコン is short for パーソナルコンピューター (personal computer)."},
        {title:"～を使う (to use)", pattern:"Noun + を + 使う", meaning:"The basic verb for 'to use' — very frequent with technology and daily objects.", example:"毎日スマホを使います。(I use my smartphone every day.)"},
      ],
      reading:{
        title:"わたしの部屋 (My room)",
        passage:"わたしの部屋は小さいですが、窓が大きくて明るいです。机の上にパソコンとスマホがあります。毎日インターネットを使って、ニュースを読みます。新しいアプリで日本語も勉強しています。",
        translation:"My room is small, but the window is big and it's bright. On the desk there's a computer and a smartphone. I use the internet every day to read the news. I'm also studying Japanese with a new app.",
        questions:[
          {q:"部屋はどんな部屋ですか。", options:["大きくて暗い","小さいが明るい","大きくて明るい","小さくて暗い"], answer:1},
          {q:"何で日本語を勉強していますか。", options:["本","テレビ","アプリ","先生"], answer:2},
        ]
      },
      listening:[{jp:"すみません、パスワードを忘れてしまいました。", translation:"Excuse me, I've forgotten my password.", question:"What is the problem?", options:["Lost phone","Forgotten password","Broken computer","No internet"], answer:1}],
      quiz:[
        {q:"「窓」の意味は？", options:["door","window","wall","room"], answer:1},
        {q:"部屋にテレビ＿＿＿あります。（存在） に入るのは？", options:["が","を","に","へ"], answer:0},
        {q:"「スマホ」は何の略ですか。", options:["スマートホーム","スマートフォン","スマイルホン","分からない"], answer:1},
        {q:"毎日スマホを＿＿＿ます。（使う） に入るのは？", options:["使い","開き","作り","持ち"], answer:0},
        {q:"「アプリ」の意味は？", options:["password","app","internet","computer"], answer:1},
        {q:"「家」の読み方は？", options:["いえ","へや","まど","し つ"], answer:0},
      ]
    },
    {
      id:"n5-l23", title:"Countries, Nationalities & Question Words", section:"bonus",
      kanji:[
        {char:"世", on:"セ・セイ", kun:"—", meaning:"world, generation (世界)", strokes:5},
        {char:"界", on:"カイ", kun:"—", meaning:"boundary, world (世界)", strokes:9},
        {char:"中", on:"チュウ", kun:"なか", meaning:"middle, China (中国)", strokes:4},
        {char:"韓", on:"カン", kun:"—", meaning:"Korea (韓国)", strokes:12},
        {char:"米", on:"ベイ", kun:"こめ", meaning:"rice, America (米国)", strokes:6},
        {char:"英", on:"エイ", kun:"—", meaning:"England, English (英語)", strokes:8},
        {char:"何", on:"カ", kun:"なに・なん", meaning:"what", strokes:7},
        {char:"誰", on:"スイ", kun:"だれ", meaning:"who", strokes:15},
      ],
      vocab:[
        {jp:"日本", reading:"nihon", meaning:"Japan", example:"日本に住んでいます。", exampleReading:"Nihon ni sunde imasu.", exampleMeaning:"I live in Japan."},
        {jp:"アメリカ", reading:"amerika", meaning:"America", example:"アメリカから来ました。", exampleReading:"Amerika kara kimashita.", exampleMeaning:"I came from America."},
        {jp:"イギリス", reading:"igirisu", meaning:"the UK", example:"イギリス人の友達がいます。", exampleReading:"Igirisu jin no tomodachi ga imasu.", exampleMeaning:"I have a British friend."},
        {jp:"中国", reading:"chuugoku", meaning:"China", example:"中国語を勉強しています。", exampleReading:"Chuugokugo o benkyou shite imasu.", exampleMeaning:"I'm studying Chinese."},
        {jp:"韓国", reading:"kankoku", meaning:"Korea", example:"韓国料理が好きです。", exampleReading:"Kankoku ryouri ga suki desu.", exampleMeaning:"I like Korean food."},
        {jp:"～人", reading:"~jin", meaning:"nationality suffix (person of ~)", example:"日本人です。フランス人です。", exampleReading:"Nihonjin desu. Furansujin desu.", exampleMeaning:"I'm Japanese. I'm French."},
        {jp:"世界", reading:"sekai", meaning:"world", example:"世界中を旅行したいです。", exampleReading:"Sekaijuu o ryokou shitai desu.", exampleMeaning:"I want to travel the whole world."},
        {jp:"外国", reading:"gaikoku", meaning:"foreign country", example:"外国で働いています。", exampleReading:"Gaikoku de hataraite imasu.", exampleMeaning:"I work abroad."},
      ],
      grammar:[
        {title:"Nationality with ～人", pattern:"Country name + 人", meaning:"Attach 人 (じん) to a country name to say someone's nationality.", example:"日本人、アメリカ人、中国人、韓国人、イギリス人"},
        {title:"Question word review", pattern:"何／誰／どこ／いつ／どう／どうして／どちら／いくら／いくつ", meaning:"A comprehensive review of the core N5 question words: what/who/where/when/how/why/which(of two)/how much/how many.", example:"これは何ですか。誰ですか。どこですか。いつですか。どうしてですか。"},
        {title:"出身 for asking origin", pattern:"Noun + の出身です／出身はどこですか", meaning:"Reviews 出身 from Lesson 1, now paired with country vocabulary.", example:"アメリカの出身です。(I'm from America.)"},
      ],
      reading:{
        title:"世界の友達 (Friends from around the world)",
        passage:"わたしのクラスには、いろいろな国の学生がいます。田中さんは日本人で、マリアさんはアメリカ人です。リーさんは中国出身で、キムさんは韓国出身です。みんな違う国から来ましたが、いい友達です。将来、世界中を旅行したいです。",
        translation:"My class has students from various countries. Tanaka is Japanese, and Maria is American. Lee is from China, and Kim is from Korea. Everyone came from different countries, but we're good friends. In the future, I want to travel the whole world.",
        questions:[
          {q:"マリアさんはどこの国の人ですか。", options:["日本","アメリカ","中国","韓国"], answer:1},
          {q:"リーさんはどこの出身ですか。", options:["日本","アメリカ","中国","韓国"], answer:2},
        ]
      },
      listening:[{jp:"すみません、ご出身はどちらですか。", translation:"Excuse me, where are you from?", question:"What is being asked?", options:["Name","Age","Origin/hometown","Job"], answer:2}],
      quiz:[
        {q:"「世界」の意味は？", options:["country","world","nationality","language"], answer:1},
        {q:"日本＿＿＿です。（国籍を表す） に入るのは？", options:["人","国","語","出身"], answer:0},
        {q:"「誰」の意味は？", options:["what","who","where","when"], answer:1},
        {q:"「外国」の意味は？", options:["own country","foreign country","world","nationality"], answer:1},
        {q:"「何」の読み方（単独で使う場合）は？", options:["なに","だれ","どこ","いつ"], answer:0},
        {q:"「イギリス」はどの国ですか。", options:["America","the UK","China","Korea"], answer:1},
      ]
    },
    {
      id:"n5-l24", title:"Useful Particles, Conjunctions & Expressions", section:"bonus",
      kanji:[
        {char:"理", on:"リ", kun:"—", meaning:"logic, reason (理由)", strokes:11},
        {char:"由", on:"ユウ", kun:"—", meaning:"reason, cause (理由)", strokes:5},
        {char:"対", on:"タイ", kun:"—", meaning:"versus, opposite", strokes:7},
        {char:"続", on:"ゾク", kun:"つづ.く", meaning:"to continue", strokes:13},
      ],
      vocab:[
        {jp:"そして", reading:"soshite", meaning:"and then, and", example:"朝ご飯を食べます。そして、学校へ行きます。", exampleReading:"Asagohan o tabemasu. Soshite, gakkou e ikimasu.", exampleMeaning:"I eat breakfast. And then, I go to school."},
        {jp:"でも", reading:"demo", meaning:"but, however", example:"忙しいです。でも、楽しいです。", exampleReading:"Isogashii desu. Demo, tanoshii desu.", exampleMeaning:"I'm busy. But it's fun."},
        {jp:"それから", reading:"sorekara", meaning:"after that", example:"宿題をします。それから、寝ます。", exampleReading:"Shukudai o shimasu. Sorekara, nemasu.", exampleMeaning:"I'll do homework. After that, I'll sleep."},
        {jp:"だから", reading:"dakara", meaning:"so, therefore", example:"雨です。だから、家にいます。", exampleReading:"Ame desu. Dakara, ie ni imasu.", exampleMeaning:"It's raining. So, I'm staying home."},
        {jp:"ので", reading:"node", meaning:"because (softer than から)", example:"忙しいので、行けません。", exampleReading:"Isogashii node, ikemasen.", exampleMeaning:"Because I'm busy, I can't go."},
        {jp:"じゃあ", reading:"jaa", meaning:"well then", example:"じゃあ、また明日。", exampleReading:"Jaa, mata ashita.", exampleMeaning:"Well then, see you tomorrow."},
        {jp:"ところで", reading:"tokorode", meaning:"by the way", example:"ところで、明日は何をしますか。", exampleReading:"Tokorode, ashita wa nani o shimasu ka.", exampleMeaning:"By the way, what are you doing tomorrow?"},
        {jp:"理由", reading:"riyuu", meaning:"reason", example:"理由を教えてください。", exampleReading:"Riyuu o oshiete kudasai.", exampleMeaning:"Please tell me the reason."},
      ],
      grammar:[
        {title:"Sentence-final ね and よ", pattern:"Sentence + ね（seeking agreement）／よ（asserting new info）", meaning:"ね is added when you expect the listener to agree or share the feeling ('right?', 'isn't it'). よ is added when telling the listener something they don't already know ('you know', for emphasis).", example:"いい天気ですね。(Nice weather, isn't it — expecting agreement.) 雨が降りますよ！(It's going to rain, you know! — new information.)"},
        {title:"ので vs から (both mean 'because')", pattern:"Plain form + ので／から", meaning:"から is more direct and can sound blunt in formal contexts; ので is softer and more polite, often preferred when giving excuses or reasons to someone you should be polite to.", example:"すみません、体調が悪いので、休みます。(Sorry, since I'm not feeling well, I'll take the day off — polite.)"},
        {title:"Conjunctions overview", pattern:"そして (and then) ／ でも (but) ／ それから (after that) ／ だから (so)", meaning:"These connect separate sentences (unlike と/や which connect words within one sentence). そして and それから both mean 'and then' but それから has a stronger sense of sequence.", example:"勉強します。でも、疲れました。だから、休みます。"},
      ],
      reading:{
        title:"今日の一日 (Today, briefly)",
        passage:"今日は忙しかったです。朝早く起きました。そして、会社へ行きました。会議がたくさんありました。でも、いい一日でした。それから、友達とご飯を食べました。楽しかったですね。じゃあ、また明日書きます。",
        translation:"Today was busy. I woke up early. And then, I went to the office. There were a lot of meetings. But it was a good day. After that, I ate with a friend. It was fun, wasn't it. Well then, I'll write again tomorrow.",
        questions:[
          {q:"「でも、いい一日でした」の「でも」はどんな意味ですか。", options:["and then","but","so","by the way"], answer:1},
          {q:"筆者は今日、誰とご飯を食べましたか。", options:["家族","同僚","友達","一人"], answer:2},
        ]
      },
      listening:[{jp:"忙しいので、今日は早く帰ります。", translation:"Since I'm busy, I'll go home early today.", question:"Why will they go home early?", options:["They're sick","They're busy","It's raining","No reason given"], answer:1}],
      quiz:[
        {q:"「ね」と「よ」の違いは？", options:["同じ意味","ねは同意を求める、よは新情報を伝える","よは丁寧、ねは失礼","違いはない"], answer:1},
        {q:"「ので」と「から」、より丁寧なのはどちらですか。", options:["から","ので","同じ","どちらも失礼"], answer:1},
        {q:"「でも」の意味は？", options:["and then","but","so","by the way"], answer:1},
        {q:"「だから」の意味は？", options:["but","so/therefore","after that","by the way"], answer:1},
        {q:"「ところで」の意味は？", options:["therefore","by the way","and then","because"], answer:1},
        {q:"「理由」の意味は？", options:["result","reason","question","answer"], answer:1},
      ]
    },
    {
      id:"n5-culture-1", title:"Japanese Culture & Etiquette", section:"culture",
      kanji:[
        {char:"礼", on:"レイ", kun:"—", meaning:"bow, courtesy, thanks", strokes:5},
        {char:"儀", on:"ギ", kun:"—", meaning:"manners, ceremony (礼儀)", strokes:15},
        {char:"敬", on:"ケイ", kun:"うやま.う", meaning:"respect (敬語)", strokes:12},
        {char:"贈", on:"ゾウ", kun:"おく.る", meaning:"to give a gift", strokes:18},
      ],
      vocab:[
        {jp:"お辞儀", reading:"ojigi", meaning:"bowing", example:"日本人はよくお辞儀をします。", exampleReading:"Nihonjin wa yoku ojigi o shimasu.", exampleMeaning:"Japanese people bow often."},
        {jp:"敬語", reading:"keigo", meaning:"honorific/polite language", example:"敬語はまだ難しいです。", exampleReading:"Keigo wa mada muzukashii desu.", exampleMeaning:"Honorific language is still difficult for me."},
        {jp:"靴を脱ぐ", reading:"kutsu o nugu", meaning:"to take off one's shoes", example:"家に入る前に靴を脱ぎます。", exampleReading:"Ie ni hairu mae ni kutsu o nugimasu.", exampleMeaning:"I take off my shoes before entering the house."},
        {jp:"お土産", reading:"omiyage", meaning:"souvenir, gift (esp. from travel)", example:"旅行のお土産を買いました。", exampleReading:"Ryokou no omiyage o kaimashita.", exampleMeaning:"I bought a souvenir from the trip."},
        {jp:"いただきます", reading:"itadakimasu", meaning:"said before eating (a set expression)", example:"「いただきます」と言ってから食べます。", exampleReading:"\"Itadakimasu\" to itte kara tabemasu.", exampleMeaning:"I say \"itadakimasu\" before eating."},
        {jp:"ご馳走様でした", reading:"gochisousama deshita", meaning:"said after finishing a meal", example:"食べ終わったら「ご馳走様でした」と言います。", exampleReading:"Tabeowattara \"gochisousama deshita\" to iimasu.", exampleMeaning:"When you finish eating, you say \"gochisousama deshita\"."},
        {jp:"マナー", reading:"manaa", meaning:"manners", example:"電車の中でのマナーを守りましょう。", exampleReading:"Densha no naka de no manaa o mamorimashou.", exampleMeaning:"Let's follow proper manners on the train."},
        {jp:"祝日", reading:"shukujitsu", meaning:"national holiday", example:"来週は祝日です。", exampleReading:"Raishuu wa shukujitsu desu.", exampleMeaning:"Next week is a national holiday."},
      ],
      grammar:[
        {title:"Bowing (お辞儀)", pattern:"A small nod for casual greetings, a deeper bow for formal thanks or apologies", meaning:"Bowing accompanies greetings, thanks, apologies, and goodbyes. The depth and duration generally signal the level of formality or gratitude/apology — you don't need to master exact angles as a learner, but returning a bow (even a small nod) is polite.", example:"A shopkeeper bows when you enter and leave — a slight nod back is a natural response."},
        {title:"Removing shoes (靴を脱ぐ)", pattern:"Take off shoes when entering a home, and many traditional restaurants, temples, and ryokan", meaning:"There's almost always a raised entryway (玄関, genkan) where shoes come off and slippers may be provided. Watch what others do if you're unsure — it's a very consistent custom.", example:"玄関で靴を脱いでから、家に上がります。(You take off your shoes at the entryway before stepping up into the house.)"},
        {title:"Gift-giving culture (お土産)", pattern:"Bringing a small gift when visiting someone, or bringing souvenirs back for coworkers/friends after travel", meaning:"It's common and appreciated to bring a small, often edible, gift when visiting someone's home, and to bring back お土産 for colleagues after a trip — usually local snacks from the place you visited.", example:"旅行から帰って、会社にお土産を持っていきました。"},
        {title:"Dining phrases: いただきます and ご馳走様でした", pattern:"いただきます before eating; ご馳走様でした after eating", meaning:"These two set phrases bookend a meal — roughly 'I gratefully receive this' before, and 'thank you for the feast' after. They're used even eating alone, as a small expression of gratitude for the food.", example:"手を合わせて「いただきます」と言います。"},
      ],
      reading:{
        title:"友達の家で (At a friend's house)",
        passage:"今日、日本人の友達の家に招待されました。玄関で靴を脱いでから、家に入りました。小さいお土産を持っていきました。友達のお母さんに敬語で話しました。ご飯を食べる前に「いただきます」と言いました。とても楽しい一日でした。",
        translation:"Today I was invited to my Japanese friend's house. After taking off my shoes at the entryway, I entered the house. I brought a small souvenir/gift. I spoke to my friend's mother using honorific language. Before eating, I said \"itadakimasu.\" It was a very fun day.",
        questions:[
          {q:"家に入る前に何をしましたか。", options:["お辞儀した","靴を脱いだ","手を洗った","電話した"], answer:1},
          {q:"友達のお母さんとどうやって話しましたか。", options:["カジュアルに","敬語で","英語で","話さなかった"], answer:1},
        ]
      },
      listening:[{jp:"すみません、これ、つまらないものですが、どうぞ。", translation:"Excuse me, this is a small thing, but please [take it] — a common humble phrase when giving a gift.", question:"What is happening in this exchange?", options:["Asking for directions","Giving a gift humbly","Apologizing","Ordering food"], answer:1}],
      quiz:[
        {q:"日本の家に入る前に、何をしますか。", options:["お辞儀する","靴を脱ぐ","手を洗う","何もしない"], answer:1},
        {q:"「いただきます」はいつ言いますか。", options:["食べる前","食べた後","寝る前","起きた後"], answer:0},
        {q:"「お土産」の意味は？", options:["gift for a birthday","souvenir/travel gift","wedding present","apology gift"], answer:1},
        {q:"「敬語」の意味は？", options:["casual speech","honorific/polite language","slang","written language only"], answer:1},
        {q:"「ご馳走様でした」はいつ言いますか。", options:["食べる前","食べた後","料理を作る前","買い物の後"], answer:1},
        {q:"「祝日」の意味は？", options:["weekday","national holiday","weekend","exam day"], answer:1},
      ]
    },
    {
      id:"n5-practical-1", title:"Practical Japanese: Everyday Situations", section:"practical",
      kanji:[
        {char:"局", on:"キョク", kun:"—", meaning:"office, bureau (郵便局)", strokes:7},
        {char:"銀", on:"ギン", kun:"—", meaning:"silver, bank (銀行)", strokes:14},
        {char:"券", on:"ケン", kun:"—", meaning:"ticket, voucher", strokes:8},
        {char:"両", on:"リョウ", kun:"—", meaning:"both, quantity (両替)", strokes:6},
        {char:"替", on:"タイ", kun:"か.える", meaning:"to exchange (両替)", strokes:12},
        {char:"空", on:"クウ", kun:"そら", meaning:"sky, empty (空港)", strokes:8},
        {char:"港", on:"コウ", kun:"みなと", meaning:"harbor, port (空港)", strokes:12},
        {char:"助", on:"ジョ", kun:"たす.ける", meaning:"to help", strokes:7},
      ],
      vocab:[
        {jp:"コンビニ", reading:"konbini", meaning:"convenience store", example:"コンビニでお弁当を買います。", exampleReading:"Konbini de obentou o kaimasu.", exampleMeaning:"I'll buy a boxed lunch at the convenience store."},
        {jp:"郵便局", reading:"yuubinkyoku", meaning:"post office", example:"郵便局で切手を買います。", exampleReading:"Yuubinkyoku de kitte o kaimasu.", exampleMeaning:"I'll buy stamps at the post office."},
        {jp:"銀行", reading:"ginkou", meaning:"bank", example:"銀行でお金をおろします。", exampleReading:"Ginkou de okane o oroshimasu.", exampleMeaning:"I'll withdraw money at the bank."},
        {jp:"薬局", reading:"yakkyoku", meaning:"pharmacy", example:"薬局で薬を買いました。", exampleReading:"Yakkyoku de kusuri o kaimashita.", exampleMeaning:"I bought medicine at the pharmacy."},
        {jp:"病院", reading:"byouin", meaning:"hospital", example:"病院で医者に診てもらいます。", exampleReading:"Byouin de isha ni mite moraimasu.", exampleMeaning:"I'll be examined by a doctor at the hospital."},
        {jp:"ホテル", reading:"hoteru", meaning:"hotel", example:"駅前のホテルに泊まります。", exampleReading:"Ekimae no hoteru ni tomarimasu.", exampleMeaning:"I'll stay at the hotel in front of the station."},
        {jp:"空港", reading:"kuukou", meaning:"airport", example:"空港までタクシーで行きます。", exampleReading:"Kuukou made takushii de ikimasu.", exampleMeaning:"I'll go to the airport by taxi."},
        {jp:"両替", reading:"ryougae", meaning:"currency exchange", example:"両替はどこでできますか。", exampleReading:"Ryougae wa doko de dekimasu ka.", exampleMeaning:"Where can I exchange currency?"},
      ],
      grammar:[
        {title:"Asking for help finding a place", pattern:"すみません、～はどこですか", meaning:"The essential all-purpose phrase for asking directions or locations anywhere — shops, stations, restrooms.", example:"すみません、ATMはどこですか。(Excuse me, where is the ATM?)"},
        {title:"Survival request phrases", pattern:"～をください（please give me ~）／～はありますか（do you have ~?）／いくらですか（how much?）", meaning:"Three phrases that cover most transactional situations: requesting something, asking if it's available, and asking the price.", example:"この切符をください。両替はありますか。いくらですか。"},
        {title:"Basic emergency awareness", pattern:"助けてください（please help me）／救急車を呼んでください（please call an ambulance）", meaning:"Simple but important phrases to recognize and be able to say in an emergency, even at N5 level.", example:"助けてください！(Please help me!) 救急車を呼んでください。(Please call an ambulance.)"},
      ],
      reading:{
        title:"今日の用事 (Today's errands)",
        passage:"今日はいろいろな用事がありました。まず、銀行でお金をおろしました。それから、郵便局で手紙を出しました。コンビニでお弁当を買って、公園で食べました。最後に、薬局で頭痛の薬を買いました。忙しい一日でした。",
        translation:"Today I had various errands. First, I withdrew money at the bank. After that, I mailed a letter at the post office. I bought a boxed lunch at the convenience store and ate it at the park. Finally, I bought headache medicine at the pharmacy. It was a busy day.",
        questions:[
          {q:"最初にどこへ行きましたか。", options:["郵便局","銀行","コンビニ","薬局"], answer:1},
          {q:"薬局で何を買いましたか。", options:["お弁当","切手","頭痛の薬","切符"], answer:2},
        ]
      },
      listening:[{jp:"すみません、この辺にATMはありますか。", translation:"Excuse me, is there an ATM around here?", question:"What is being asked?", options:["Directions to a hospital","If there's an ATM nearby","The price of something","Train times"], answer:1}],
      quiz:[
        {q:"「コンビニ」の意味は？", options:["bank","convenience store","hospital","hotel"], answer:1},
        {q:"ATMは＿＿＿ですか。（場所を聞く） に入るのは？", options:["どこ","いくら","いつ","誰"], answer:0},
        {q:"「両替」の意味は？", options:["a loan","currency exchange","a ticket","a receipt"], answer:1},
        {q:"「救急車を呼んでください」はどんな時に使いますか。", options:["買い物のとき","緊急事態のとき","レストランで","学校で"], answer:1},
        {q:"「郵便局」の意味は？", options:["bank","post office","pharmacy","airport"], answer:1},
        {q:"この切符を＿＿＿。（ください の使い方） に入るのは？", options:["ください","います","します","あります"], answer:0},
      ]
    },

    /* ===== INDIA-FOCUSED BONUS LESSONS =====
       Tailored for Indian learners: draws parallels between Hindi and Japanese,
       covers Indian food/culture vocabulary, self-introduction as an Indian,
       and practical situations an Indian learner would encounter in Japan. */
    {
      id:"n5-india-1", title:"Self-Introduction: Introducing India", section:"india",
      kanji:[
        {char:"印", on:"イン", kun:"しるし", meaning:"India (印度), seal, mark", strokes:6},
        {char:"度", on:"ド", kun:"たび", meaning:"degree, India (印度)", strokes:9},
        {char:"住", on:"ジュウ", kun:"す.む", meaning:"to live, reside", strokes:7},
        {char:"町", on:"チョウ", kun:"まち", meaning:"town", strokes:7},
        {char:"市", on:"シ", kun:"いち", meaning:"city, market", strokes:5},
        {char:"仕", on:"シ", kun:"つか.える", meaning:"to serve (仕事)", strokes:5},
        {char:"事", on:"ジ", kun:"こと", meaning:"thing, matter (仕事)", strokes:8},
        {char:"留", on:"リュウ", kun:"と.める", meaning:"to stay (留学)", strokes:10},
      ],
      vocab:[
        {jp:"インド", reading:"Indo", meaning:"India", example:"私はインドから来ました。", exampleReading:"Watashi wa Indo kara kimashita.", exampleMeaning:"I came from India."},
        {jp:"インド人", reading:"Indojin", meaning:"Indian person", example:"私はインド人です。", exampleReading:"Watashi wa Indojin desu.", exampleMeaning:"I am Indian."},
        {jp:"ヒンディー語", reading:"Hindii-go", meaning:"Hindi language", example:"ヒンディー語を話します。", exampleReading:"Hindii-go o hanashimasu.", exampleMeaning:"I speak Hindi."},
        {jp:"留学生", reading:"ryuugakusei", meaning:"international student", example:"日本で留学生です。", exampleReading:"Nihon de ryuugakusei desu.", exampleMeaning:"I am an international student in Japan."},
        {jp:"仕事", reading:"shigoto", meaning:"work, job", example:"ITの仕事をしています。", exampleReading:"IT no shigoto o shite imasu.", exampleMeaning:"I do IT work."},
        {jp:"家族", reading:"kazoku", meaning:"family", example:"家族はインドに住んでいます。", exampleReading:"Kazoku wa Indo ni sunde imasu.", exampleMeaning:"My family lives in India."},
        {jp:"デリー", reading:"Derii", meaning:"Delhi", example:"デリー出身です。", exampleReading:"Derii shusshin desu.", exampleMeaning:"I am from Delhi."},
        {jp:"ムンバイ", reading:"Mumbai", meaning:"Mumbai", example:"ムンバイは大きい町です。", exampleReading:"Mumbai wa ookii machi desu.", exampleMeaning:"Mumbai is a big city."},
      ],
      grammar:[
        {title:"～から来ました (I came from ~)", pattern:"Place + から + 来ました", meaning:"The standard way to tell people where you are from. Every Indian learner will use this in their very first self-introduction in Japan.", example:"インドのデリーから来ました。(Indo no Derii kara kimashita. — I came from Delhi, India.)"},
        {title:"～語を話します (I speak ~)", pattern:"Language name + を + 話します", meaning:"How to say what languages you speak. Useful for Indian learners who often speak multiple languages (Hindi, English, Tamil, etc.).", example:"ヒンディー語と英語を話します。(Hindii-go to eigo o hanashimasu. — I speak Hindi and English.)"},
        {title:"～に住んでいます (I live in ~)", pattern:"Place + に + 住んでいます", meaning:"How to say where you currently live — essential in Japan where you'll often be asked.", example:"東京に住んでいます。(Toukyou ni sunde imasu. — I live in Tokyo.)"},
      ],
      reading:{
        title:"アルジュンさんの自己紹介 (Arjun's self-introduction)",
        passage:"はじめまして。私はアルジュンです。インドのバンガロールから来ました。今、東京に住んでいます。IT会社で仕事をしています。ヒンディー語と英語とタミル語を話します。日本語も少し話せます。日本の食べ物が好きです。特にラーメンが大好きです。よろしくお願いします。",
        translation:"Nice to meet you. I am Arjun. I came from Bangalore, India. Now I live in Tokyo. I work at an IT company. I speak Hindi, English, and Tamil. I can also speak a little Japanese. I like Japanese food. Especially, I love ramen. Pleased to meet you.",
        questions:[
          {q:"アルジュンさんはどこから来ましたか。", options:["デリー","ムンバイ","バンガロール","チェンナイ"], answer:2},
          {q:"アルジュンさんは何語を話しますか。", options:["ヒンディー語だけ","英語だけ","ヒンディー語と英語とタミル語","日本語だけ"], answer:2},
        ]
      },
      listening:[{jp:"インドのどこの出身ですか。", translation:"Where in India are you from?", question:"What is being asked?", options:["What is your name?","Where in India are you from?","What do you do?","How old are you?"], answer:1}],
      quiz:[
        {q:"「インド人」の意味は？", options:["Indian food","Indian person","India","Indian language"], answer:1},
        {q:"インド＿＿＿来ました。 に入るのは？", options:["から","まで","に","で"], answer:0},
        {q:"「留学生」の意味は？", options:["teacher","tourist","international student","office worker"], answer:2},
        {q:"ヒンディー語＿＿＿話します。 に入るのは？", options:["を","は","が","に"], answer:0},
        {q:"「仕事」の意味は？", options:["study","hobby","work","travel"], answer:2},
        {q:"東京＿＿＿住んでいます。 に入るのは？", options:["に","を","で","から"], answer:0},
      ]
    },
    {
      id:"n5-india-2", title:"Indian Food in Japanese", section:"india",
      kanji:[
        {char:"辛", on:"シン", kun:"から.い", meaning:"spicy, hot", strokes:7},
        {char:"豆", on:"トウ・ズ", kun:"まめ", meaning:"bean, pulse", strokes:7},
        {char:"油", on:"ユ", kun:"あぶら", meaning:"oil", strokes:8},
        {char:"焼", on:"ショウ", kun:"や.く", meaning:"to grill, bake", strokes:12},
        {char:"鶏", on:"ケイ", kun:"にわとり", meaning:"chicken", strokes:19},
        {char:"菜", on:"サイ", kun:"な", meaning:"vegetable, greens", strokes:11},
        {char:"匂", on:"—", kun:"にお.い", meaning:"smell, aroma", strokes:4},
        {char:"温", on:"オン", kun:"あたた.かい", meaning:"warm", strokes:12},
      ],
      vocab:[
        {jp:"カレー", reading:"karee", meaning:"curry", example:"インドのカレーはとても辛いです。", exampleReading:"Indo no karee wa totemo karai desu.", exampleMeaning:"Indian curry is very spicy."},
        {jp:"ナン", reading:"nan", meaning:"naan bread", example:"ナンとカレーを食べます。", exampleReading:"Nan to karee o tabemasu.", exampleMeaning:"I eat naan and curry."},
        {jp:"チャイ", reading:"chai", meaning:"chai (masala tea)", example:"毎朝チャイを飲みます。", exampleReading:"Maiasa chai o nomimasu.", exampleMeaning:"I drink chai every morning."},
        {jp:"スパイス", reading:"supaisu", meaning:"spice", example:"インド料理はスパイスが多いです。", exampleReading:"Indo ryouri wa supaisu ga ooi desu.", exampleMeaning:"Indian food has a lot of spices."},
        {jp:"ベジタリアン", reading:"bejitarian", meaning:"vegetarian", example:"私はベジタリアンです。", exampleReading:"Watashi wa bejitarian desu.", exampleMeaning:"I am a vegetarian."},
        {jp:"タンドリーチキン", reading:"tandorii chikin", meaning:"tandoori chicken", example:"タンドリーチキンが好きです。", exampleReading:"Tandorii chikin ga suki desu.", exampleMeaning:"I like tandoori chicken."},
        {jp:"豆", reading:"mame", meaning:"beans, lentils (dal)", example:"インドでは豆をよく食べます。", exampleReading:"Indo de wa mame o yoku tabemasu.", exampleMeaning:"In India, people eat lentils often."},
        {jp:"ラッシー", reading:"rasshii", meaning:"lassi (yogurt drink)", example:"マンゴーラッシーが一番好きです。", exampleReading:"Mangoo rasshii ga ichiban suki desu.", exampleMeaning:"I like mango lassi the best."},
      ],
      grammar:[
        {title:"～は～が好きです (I like ~)", pattern:"Topic は + Object が + 好きです", meaning:"The standard pattern for saying you like something. Key for telling Japanese people about Indian food you love.", example:"私はビリヤニが好きです。(Watashi wa biriyani ga suki desu. — I like biryani.)"},
        {title:"～を食べます／飲みます (eat/drink)", pattern:"Object + を + 食べます／飲みます", meaning:"How to say what you eat or drink — essential for ordering food and discussing dietary needs.", example:"毎日ダールを食べます。(Mainichi daaru o tabemasu. — I eat dal every day.)"},
        {title:"～は～が多い／少ない (has a lot / few)", pattern:"Topic は + Subject が + 多い／少ない", meaning:"Describes quantity — very useful when explaining that Indian food uses lots of spice, or a dish has no meat.", example:"インド料理はスパイスが多いです。(Indo ryouri wa supaisu ga ooi desu. — Indian food has a lot of spices.)"},
      ],
      reading:{
        title:"日本のインド料理レストラン (Indian restaurant in Japan)",
        passage:"昨日、友達と日本のインド料理レストランへ行きました。私はベジタリアンなので、ダールとナンとサラダを注文しました。友達はタンドリーチキンを注文しました。カレーはちょっと辛かったですが、とても美味しかったです。友達は「インド料理はスパイスのいい匂いがしますね」と言いました。食後にマンゴーラッシーを飲みました。甘くて美味しかったです。",
        translation:"Yesterday I went to an Indian restaurant in Japan with a friend. I am vegetarian, so I ordered dal, naan, and salad. My friend ordered tandoori chicken. The curry was a bit spicy, but it was very delicious. My friend said, 'Indian food has a nice spice aroma.' After the meal, I drank a mango lassi. It was sweet and delicious.",
        questions:[
          {q:"なぜダールとナンを注文しましたか。", options:["安いから","ベジタリアンだから","辛いのが好きだから","友達が頼んだから"], answer:1},
          {q:"友達は何を注文しましたか。", options:["ダール","サラダ","タンドリーチキン","ラッシー"], answer:2},
        ]
      },
      listening:[{jp:"すみません、この料理は辛いですか。肉は入っていますか。", translation:"Excuse me, is this dish spicy? Does it contain meat?", question:"What is being asked?", options:["The price of the dish","If the dish is spicy and contains meat","How to make the dish","When the restaurant closes"], answer:1}],
      quiz:[
        {q:"「ベジタリアン」の意味は？", options:["spicy food lover","vegetarian","chef","carnivore"], answer:1},
        {q:"カレー＿＿＿好きです。 に入るのは？", options:["が","を","は","に"], answer:0},
        {q:"「ナン」は日本語で何ですか。", options:["rice","naan bread","chopsticks","soup"], answer:1},
        {q:"「チャイ」の意味は？", options:["coffee","green tea","masala tea","juice"], answer:2},
        {q:"インド料理はスパイスが＿＿＿です。（たくさん）", options:["多い","少ない","ない","高い"], answer:0},
        {q:"毎朝チャイを＿＿＿ます。（to drink）", options:["飲み","食べ","作り","見"], answer:0},
      ]
    },
    {
      id:"n5-india-3", title:"Hindi–Japanese Language Bridges", section:"india",
      kanji:[
        {char:"似", on:"ジ", kun:"に.る", meaning:"to resemble, similar", strokes:7},
        {char:"同", on:"ドウ", kun:"おな.じ", meaning:"same", strokes:6},
        {char:"違", on:"イ", kun:"ちが.う", meaning:"different, wrong", strokes:13},
        {char:"音", on:"オン", kun:"おと", meaning:"sound", strokes:9},
        {char:"意", on:"イ", kun:"—", meaning:"meaning, intention", strokes:13},
        {char:"文", on:"ブン", kun:"ふみ", meaning:"sentence, writing", strokes:4},
        {char:"言", on:"ゲン", kun:"い.う", meaning:"to say", strokes:7},
        {char:"覚", on:"カク", kun:"おぼ.える", meaning:"to memorize", strokes:12},
      ],
      vocab:[
        {jp:"似ている", reading:"nite iru", meaning:"to be similar", example:"ヒンディー語と日本語は語順が似ています。", exampleReading:"Hindii-go to Nihon-go wa gojun ga nite imasu.", exampleMeaning:"Hindi and Japanese have similar word order."},
        {jp:"語順", reading:"gojun", meaning:"word order", example:"SOVの語順は同じです。", exampleReading:"SOV no gojun wa onaji desu.", exampleMeaning:"The SOV word order is the same."},
        {jp:"助詞", reading:"joshi", meaning:"particle (grammar)", example:"日本語の助詞はヒンディー語の後置詞に似ています。", exampleReading:"Nihon-go no joshi wa Hindii-go no kouchishi ni nite imasu.", exampleMeaning:"Japanese particles are similar to Hindi postpositions."},
        {jp:"発音", reading:"hatsuon", meaning:"pronunciation", example:"日本語の発音はヒンディー語に似ている音が多いです。", exampleReading:"Nihon-go no hatsuon wa Hindii-go ni nite iru oto ga ooi desu.", exampleMeaning:"Japanese pronunciation has many sounds similar to Hindi."},
        {jp:"母音", reading:"boin", meaning:"vowel", example:"日本語の母音は五つあります：あ、い、う、え、お。", exampleReading:"Nihon-go no boin wa itsutsu arimasu: a, i, u, e, o.", exampleMeaning:"Japanese has five vowels: a, i, u, e, o."},
        {jp:"簡単", reading:"kantan", meaning:"easy, simple", example:"インド人にとって発音は簡単です。", exampleReading:"Indojin ni totte hatsuon wa kantan desu.", exampleMeaning:"Pronunciation is easy for Indians."},
        {jp:"覚える", reading:"oboeru", meaning:"to memorize", example:"毎日五つの単語を覚えます。", exampleReading:"Mainichi itsutsu no tango o oboemasu.", exampleMeaning:"I memorize five words every day."},
        {jp:"敬語", reading:"keigo", meaning:"honorific/polite language", example:"敬語はヒンディー語にもあります。", exampleReading:"Keigo wa Hindii-go ni mo arimasu.", exampleMeaning:"Honorific language also exists in Hindi."},
      ],
      grammar:[
        {title:"Hindi–Japanese SOV similarity", pattern:"Subject + Object + Verb (same as Hindi)", meaning:"Both Hindi and Japanese follow Subject–Object–Verb order. In Hindi you say 'मैं पानी पीता हूँ' (I water drink), and in Japanese it's 「私は水を飲みます」(watashi wa mizu o nomimasu). This is a huge advantage — your natural Hindi sentence instinct already matches Japanese!", example:"私はりんごを食べます。= मैं सेब खाता हूँ। (I apple eat. — I eat an apple.)"},
        {title:"Particles ≈ Hindi postpositions", pattern:"は (wa) ≈ तो/ने, を (o) ≈ को, に (ni) ≈ में/को, で (de) ≈ में/से", meaning:"Japanese particles come after nouns, just like Hindi postpositions. This parallel makes Japanese grammar far more intuitive for Hindi speakers than for English speakers.", example:"学校に行きます (gakkou NI ikimasu) ≈ स्कूल में जाता हूँ (school MEIN jaata hun)"},
        {title:"Shared honorific culture", pattern:"です／ます = formal ≈ Hindi आप/जी, plain form ≈ Hindi तुम/तू", meaning:"Both languages have built-in levels of politeness. You already understand why Japanese has formal and casual speech — Hindi does the same with आप (aap) vs तुम (tum) vs तू (tu). The です/ます form is your आप form.", example:"先生、おはようございます。(Formal, like: सर, नमस्ते।) vs おはよう！(Casual, like: ए, हाय！)"},
      ],
      reading:{
        title:"ヒンディー語と日本語 (Hindi and Japanese)",
        passage:"日本語を勉強しているインド人にいいニュースがあります。ヒンディー語と日本語にはたくさんの似ているところがあります。まず、語順が同じです。どちらもSOV（主語＋目的語＋動詞）です。例えば、「私はご飯を食べます」はヒンディー語では「मैं खाना खाता हूँ」です。また、母音の音も似ています。日本語の「あ、い、う、え、お」はヒンディー語の「अ、इ、उ、ए、ओ」とほとんど同じ音です。だから、インド人にとって日本語の発音は比較的簡単です。",
        translation:"There is good news for Indians studying Japanese. Hindi and Japanese have many similarities. First, the word order is the same. Both are SOV (subject + object + verb). For example, 'I eat rice' is 'मैं खाना खाता हूँ' in Hindi. Also, the vowel sounds are similar. Japanese 'a, i, u, e, o' are nearly the same sounds as Hindi 'अ, इ, उ, ए, ओ'. So, pronunciation is relatively easy for Indians.",
        questions:[
          {q:"ヒンディー語と日本語の語順は？", options:["SVO","SOV","VSO","OVS"], answer:1},
          {q:"インド人にとって日本語の何が簡単ですか。", options:["漢字","発音","敬語","語彙"], answer:1},
        ]
      },
      listening:[{jp:"日本語の語順はヒンディー語と同じですよ。だから、文を作るのは意外と簡単です。", translation:"Japanese word order is the same as Hindi. So, making sentences is surprisingly easy.", question:"What is being said?", options:["Japanese is impossible for Indians","Japanese and Hindi have the same word order","Hindi speakers should learn Chinese instead","Japanese has no grammar"], answer:1}],
      quiz:[
        {q:"ヒンディー語と日本語の語順は？", options:["SVO","SOV","VSO","Different"], answer:1},
        {q:"「似ている」の意味は？", options:["different","difficult","similar","easy"], answer:2},
        {q:"日本語の母音はいくつありますか。", options:["3つ","5つ","7つ","10つ"], answer:1},
        {q:"日本語の助詞はヒンディー語の何に似ていますか。", options:["動詞","前置詞","後置詞","形容詞"], answer:2},
        {q:"「覚える」の意味は？", options:["to forget","to memorize","to write","to read"], answer:1},
        {q:"「簡単」の意味は？", options:["difficult","expensive","easy","interesting"], answer:2},
      ]
    },
    {
      id:"n5-india-4", title:"Festivals & Family: India ↔ Japan", section:"india",
      kanji:[
        {char:"祭", on:"サイ", kun:"まつり", meaning:"festival", strokes:11},
        {char:"花", on:"カ", kun:"はな", meaning:"flower", strokes:7},
        {char:"光", on:"コウ", kun:"ひかり", meaning:"light", strokes:6},
        {char:"祈", on:"キ", kun:"いの.る", meaning:"to pray", strokes:8},
        {char:"神", on:"シン・ジン", kun:"かみ", meaning:"god, divine", strokes:9},
        {char:"親", on:"シン", kun:"おや", meaning:"parent", strokes:16},
        {char:"兄", on:"ケイ", kun:"あに", meaning:"older brother", strokes:5},
        {char:"姉", on:"シ", kun:"あね", meaning:"older sister", strokes:8},
      ],
      vocab:[
        {jp:"お祭り", reading:"omatsuri", meaning:"festival", example:"日本のお祭りはインドのお祭りに似ています。", exampleReading:"Nihon no omatsuri wa Indo no omatsuri ni nite imasu.", exampleMeaning:"Japanese festivals are similar to Indian festivals."},
        {jp:"ディワリ", reading:"Diwari", meaning:"Diwali", example:"ディワリは光のお祭りです。", exampleReading:"Diwari wa hikari no omatsuri desu.", exampleMeaning:"Diwali is the festival of lights."},
        {jp:"ホーリー", reading:"Hoorii", meaning:"Holi", example:"ホーリーは色のお祭りです。", exampleReading:"Hoorii wa iro no omatsuri desu.", exampleMeaning:"Holi is the festival of colors."},
        {jp:"花火", reading:"hanabi", meaning:"fireworks", example:"ディワリにも花火があります。", exampleReading:"Diwari ni mo hanabi ga arimasu.", exampleMeaning:"There are fireworks at Diwali too."},
        {jp:"お正月", reading:"oshougatsu", meaning:"New Year", example:"日本のお正月はインドのお正月と違います。", exampleReading:"Nihon no oshougatsu wa Indo no oshougatsu to chigaimasu.", exampleMeaning:"Japanese New Year is different from Indian New Year."},
        {jp:"家族", reading:"kazoku", meaning:"family", example:"インド人は家族をとても大切にします。", exampleReading:"Indojin wa kazoku o totemo taisetsu ni shimasu.", exampleMeaning:"Indians value family very much."},
        {jp:"お寺", reading:"otera", meaning:"temple (Buddhist)", example:"日本のお寺はとてもきれいです。", exampleReading:"Nihon no otera wa totemo kirei desu.", exampleMeaning:"Japanese temples are very beautiful."},
        {jp:"神社", reading:"jinja", meaning:"shrine (Shinto)", example:"お正月に神社へ行きます。", exampleReading:"Oshougatsu ni jinja e ikimasu.", exampleMeaning:"I go to the shrine at New Year."},
      ],
      grammar:[
        {title:"～も～があります (~ also has ~)", pattern:"Place/thing + にも + Noun + があります", meaning:"Used to draw comparisons — 'there is also ~ in ~'. Perfect for comparing Indian and Japanese cultural parallels.", example:"インドにも花火があります。(Indo ni mo hanabi ga arimasu. — India also has fireworks.)"},
        {title:"～と違います (different from ~)", pattern:"A は B と + 違います", meaning:"How to express that something is different. Useful for comparing cultures: 'Japanese X is different from Indian X.'", example:"日本のお正月はインドのお正月と違います。(Nihon no oshougatsu wa Indo no oshougatsu to chigaimasu.)"},
        {title:"～を大切にします (to value ~)", pattern:"Object + を + 大切にします", meaning:"Expresses valuing or cherishing something — a concept deeply shared between Indian and Japanese cultures.", example:"家族を大切にします。(Kazoku o taisetsu ni shimasu. — I value/cherish my family.)"},
      ],
      reading:{
        title:"日本とインドのお祭り (Festivals of Japan and India)",
        passage:"日本にもインドにもたくさんのお祭りがあります。インドのディワリは光のお祭りです。家にランプをつけて、花火を見て、お菓子を食べます。日本にも似たお祭りがあります。お盆には家族のためにランタンを灯します。ホーリーは色のお祭りですが、日本には似たものがありません。でも、日本の花見は桜の花を楽しむお祭りで、とてもきれいです。インドでも日本でも、お祭りの時は家族が集まります。これは同じです。",
        translation:"Both Japan and India have many festivals. India's Diwali is the festival of lights. People light lamps at home, watch fireworks, and eat sweets. Japan has similar festivals too. During Obon, lanterns are lit for family. Holi is the festival of colors, but Japan doesn't have anything similar. However, Japan's hanami is a festival enjoying cherry blossoms, and it's very beautiful. In both India and Japan, families gather during festivals. This is the same.",
        questions:[
          {q:"ディワリはどんなお祭りですか。", options:["色のお祭り","光のお祭り","花のお祭り","食べ物のお祭り"], answer:1},
          {q:"日本とインドのお祭りで同じことは何ですか。", options:["同じ日にする","同じ食べ物を食べる","家族が集まる","色を使う"], answer:2},
        ]
      },
      listening:[{jp:"インドのディワリは日本のお盆に少し似ていますね。どちらも家族が大切です。", translation:"India's Diwali is a little similar to Japan's Obon. In both, family is important.", question:"What is being compared?", options:["Indian food and Japanese food","Diwali and Obon","Holi and Hanami","Schools in India and Japan"], answer:1}],
      quiz:[
        {q:"「ディワリ」は何のお祭りですか。", options:["色","光","花","食べ物"], answer:1},
        {q:"「お寺」と「神社」の違いは？", options:["同じもの","お寺は仏教、神社は神道","お寺は神道、神社は仏教","どちらもキリスト教"], answer:1},
        {q:"インド＿＿＿も花火があります。 に入るのは？", options:["に","で","と","を"], answer:0},
        {q:"「家族を大切にする」の意味は？", options:["to introduce family","to value family","to have a big family","to leave family"], answer:1},
        {q:"日本のお正月はインドのお正月と＿＿＿ます。", options:["違い","似てい","同じでし","食べ"], answer:0},
        {q:"「花火」の意味は？", options:["flower arrangement","fireworks","bonfire","candle"], answer:1},
      ]
    },
    {
      id:"n5-india-5", title:"Daily Life: India vs Japan", section:"india",
      kanji:[
        {char:"朝", on:"チョウ", kun:"あさ", meaning:"morning", strokes:12},
        {char:"夜", on:"ヤ", kun:"よる", meaning:"night", strokes:8},
        {char:"乗", on:"ジョウ", kun:"の.る", meaning:"to ride", strokes:9},
        {char:"電", on:"デン", kun:"—", meaning:"electricity", strokes:13},
        {char:"車", on:"シャ", kun:"くるま", meaning:"car, vehicle", strokes:7},
        {char:"静", on:"セイ", kun:"しず.か", meaning:"quiet", strokes:14},
        {char:"並", on:"ヘイ", kun:"なら.ぶ", meaning:"to line up", strokes:8},
        {char:"靴", on:"カ", kun:"くつ", meaning:"shoes", strokes:13},
      ],
      vocab:[
        {jp:"電車", reading:"densha", meaning:"train", example:"日本では電車に乗ります。", exampleReading:"Nihon de wa densha ni norimasu.", exampleMeaning:"In Japan, you ride the train."},
        {jp:"時間通り", reading:"jikandoori", meaning:"on time", example:"日本の電車は時間通りに来ます。", exampleReading:"Nihon no densha wa jikandoori ni kimasu.", exampleMeaning:"Japanese trains come on time."},
        {jp:"並ぶ", reading:"narabu", meaning:"to line up, queue", example:"日本人はきちんと並びます。", exampleReading:"Nihonjin wa kichinto narabimasu.", exampleMeaning:"Japanese people line up properly."},
        {jp:"靴を脱ぐ", reading:"kutsu o nugu", meaning:"to take off shoes", example:"家に入る前に靴を脱ぎます。", exampleReading:"Ie ni hairu mae ni kutsu o nugimasu.", exampleMeaning:"You take off shoes before entering a house."},
        {jp:"静か", reading:"shizuka", meaning:"quiet", example:"電車の中は静かです。", exampleReading:"Densha no naka wa shizuka desu.", exampleMeaning:"Inside the train is quiet."},
        {jp:"お辞儀", reading:"ojigi", meaning:"bowing", example:"日本人はお辞儀をします。インド人はナマステをします。", exampleReading:"Nihonjin wa ojigi o shimasu. Indojin wa namasute o shimasu.", exampleMeaning:"Japanese people bow. Indians do namaste."},
        {jp:"ナマステ", reading:"namasute", meaning:"namaste (Indian greeting)", example:"「ナマステ」はインドの挨拶です。", exampleReading:"'Namasute' wa Indo no aisatsu desu.", exampleMeaning:"'Namaste' is an Indian greeting."},
        {jp:"礼儀正しい", reading:"reigi tadashii", meaning:"polite, well-mannered", example:"日本人もインド人も礼儀正しいです。", exampleReading:"Nihonjin mo Indojin mo reigi tadashii desu.", exampleMeaning:"Both Japanese and Indian people are polite."},
      ],
      grammar:[
        {title:"～前に (before ~)", pattern:"Verb(dict form) + 前に", meaning:"Describes doing something before another action — e.g. 'take off shoes before entering'. Indians already do this at home and temples, so the concept is familiar.", example:"家に入る前に靴を脱ぎます。(Ie ni hairu mae ni kutsu o nugimasu. — Take off shoes before entering the house.)"},
        {title:"～も～も (both ~ and ~)", pattern:"A + も + B + も", meaning:"Links two things that share the same quality — perfect for drawing cultural parallels between India and Japan.", example:"日本人もインド人も礼儀正しいです。(Nihonjin mo Indojin mo reigi tadashii desu. — Both Japanese and Indians are polite.)"},
        {title:"～の中は (inside ~ is)", pattern:"Noun + の中 + は + Adj + です", meaning:"Describes the state inside a place. Useful for talking about cultural norms in Japan.", example:"電車の中は静かです。(Densha no naka wa shizuka desu. — It's quiet inside the train.)"},
      ],
      reading:{
        title:"東京の一日 (A day in Tokyo)",
        passage:"アミットさんはインドのプネー出身です。今、東京に住んでいます。朝七時に起きて、八時に駅まで歩きます。日本の電車はいつも時間通りに来ます。これはインドと違います。電車の中はとても静かです。皆、携帯電話で話しません。会社に着いたら、皆にお辞儀をします。インドでは「ナマステ」と言いますが、日本では頭を下げます。昼ごはんにインド料理のお弁当を食べます。同僚は「いい匂いですね」と言います。夜、家に帰ったら、靴を脱いでから入ります。これはインドと同じです。",
        translation:"Amit is from Pune, India. He lives in Tokyo now. He wakes up at 7 AM and walks to the station at 8. Japanese trains always come on time. This is different from India. Inside the train is very quiet. Nobody talks on their phones. When he arrives at work, he bows to everyone. In India you say 'namaste,' but in Japan you lower your head. For lunch, he eats an Indian food bento. His colleagues say 'it smells nice.' At night, when he comes home, he takes off his shoes before entering. This is the same as in India.",
        questions:[
          {q:"日本の電車はどうですか。", options:["いつも遅れる","とても静か","とてもうるさい","とても高い"], answer:1},
          {q:"靴を脱ぐことはインドと日本で？", options:["全然違う","日本だけ","インドだけ","同じ"], answer:3},
        ]
      },
      listening:[{jp:"日本では電車の中で携帯電話で話しません。静かにしてください。", translation:"In Japan, you don't talk on your phone on the train. Please be quiet.", question:"What is the rule?", options:["No eating on the train","No phone calls on the train","No sitting on the train","No reading on the train"], answer:1}],
      quiz:[
        {q:"「時間通り」の意味は？", options:["late","on time","early","slowly"], answer:1},
        {q:"家に入る＿＿＿に靴を脱ぎます。 に入るのは？", options:["前","後","中","上"], answer:0},
        {q:"日本人＿＿＿インド人＿＿＿礼儀正しいです。", options:["も...も","と...と","は...は","が...が"], answer:0},
        {q:"「お辞儀」の意味は？", options:["handshake","bowing","namaste","waving"], answer:1},
        {q:"「静か」の意味は？", options:["noisy","busy","quiet","fast"], answer:2},
        {q:"電車の中で携帯電話で＿＿＿。", options:["話します","話しません","食べます","寝ます"], answer:1},
      ]
    },
    {
      id:"n5-india-6", title:"Hobbies: Cricket, Bollywood & Yoga", section:"india",
      kanji:[
        {char:"映", on:"エイ", kun:"うつ.す", meaning:"to reflect, project (映画)", strokes:9},
        {char:"画", on:"ガ", kun:"—", meaning:"picture, painting (映画)", strokes:8},
        {char:"歌", on:"カ", kun:"うた", meaning:"song", strokes:14},
        {char:"踊", on:"ヨウ", kun:"おど.る", meaning:"to dance", strokes:14},
        {char:"体", on:"タイ", kun:"からだ", meaning:"body", strokes:7},
        {char:"健", on:"ケン", kun:"すこ.やか", meaning:"healthy", strokes:11},
        {char:"康", on:"コウ", kun:"—", meaning:"health (健康)", strokes:11},
        {char:"趣", on:"シュ", kun:"おもむき", meaning:"taste, hobby (趣味)", strokes:15},
      ],
      vocab:[
        {jp:"趣味", reading:"shumi", meaning:"hobby", example:"趣味はクリケットです。", exampleReading:"Shumi wa kuriketto desu.", exampleMeaning:"My hobby is cricket."},
        {jp:"クリケット", reading:"kuriketto", meaning:"cricket (sport)", example:"インドではクリケットが一番人気です。", exampleReading:"Indo de wa kuriketto ga ichiban ninki desu.", exampleMeaning:"Cricket is the most popular in India."},
        {jp:"ボリウッド", reading:"Boriuddo", meaning:"Bollywood", example:"ボリウッドの映画が好きです。", exampleReading:"Boriuddo no eiga ga suki desu.", exampleMeaning:"I like Bollywood movies."},
        {jp:"映画", reading:"eiga", meaning:"movie, film", example:"週末に映画を見ます。", exampleReading:"Shuumatsu ni eiga o mimasu.", exampleMeaning:"I watch movies on the weekend."},
        {jp:"ヨガ", reading:"yoga", meaning:"yoga", example:"毎朝ヨガをします。", exampleReading:"Maiasa yoga o shimasu.", exampleMeaning:"I do yoga every morning."},
        {jp:"歌", reading:"uta", meaning:"song", example:"ボリウッドの歌が好きです。", exampleReading:"Boriuddo no uta ga suki desu.", exampleMeaning:"I like Bollywood songs."},
        {jp:"踊り", reading:"odori", meaning:"dance", example:"インドの踊りはきれいです。", exampleReading:"Indo no odori wa kirei desu.", exampleMeaning:"Indian dance is beautiful."},
        {jp:"健康", reading:"kenkou", meaning:"health", example:"ヨガは健康にいいです。", exampleReading:"Yoga wa kenkou ni ii desu.", exampleMeaning:"Yoga is good for health."},
      ],
      grammar:[
        {title:"～が一番 (~ is the most/best)", pattern:"Noun + が + 一番 + Adj", meaning:"Superlative — 'the most ~'. Useful for talking about your favorite things from India.", example:"クリケットが一番人気です。(Kuriketto ga ichiban ninki desu. — Cricket is the most popular.)"},
        {title:"～にいいです (good for ~)", pattern:"Noun + に + いいです", meaning:"Expresses that something is good or beneficial for something.", example:"ヨガは健康にいいです。(Yoga wa kenkou ni ii desu. — Yoga is good for health.)"},
        {title:"趣味は～です (My hobby is ~)", pattern:"趣味は + Noun + です", meaning:"The standard pattern for answering 'What's your hobby?' — one of the most common conversation topics in Japan.", example:"趣味はクリケットと映画です。(Shumi wa kuriketto to eiga desu. — My hobbies are cricket and movies.)"},
      ],
      reading:{
        title:"プリヤさんの趣味 (Priya's hobbies)",
        passage:"プリヤさんはチェンナイ出身です。趣味がたくさんあります。毎朝ヨガをします。ヨガは体にいいです。プリヤさんはボリウッドの映画も大好きです。映画を見ながら、インドの歌を歌います。週末はクリケットの試合を見ます。クリケットはインドで一番人気のスポーツです。日本人の友達にクリケットを教えたいです。日本では野球が人気ですが、クリケットも面白いですよ。",
        translation:"Priya is from Chennai. She has many hobbies. She does yoga every morning. Yoga is good for the body. Priya also loves Bollywood movies. While watching movies, she sings Indian songs. On weekends, she watches cricket matches. Cricket is the most popular sport in India. She wants to teach cricket to her Japanese friends. Baseball is popular in Japan, but cricket is also interesting.",
        questions:[
          {q:"プリヤさんは毎朝何をしますか。", options:["映画を見る","クリケットをする","ヨガをする","歌を歌う"], answer:2},
          {q:"インドで一番人気のスポーツは何ですか。", options:["サッカー","野球","バスケットボール","クリケット"], answer:3},
        ]
      },
      listening:[{jp:"趣味は何ですか。クリケットです。クリケットって何ですか。インドで一番人気のスポーツです。", translation:"What is your hobby? Cricket. What is cricket? It's the most popular sport in India.", question:"What is happening in the conversation?", options:["Ordering food","Explaining cricket to a Japanese person","Buying a cricket bat","Watching a movie"], answer:1}],
      quiz:[
        {q:"「趣味」の意味は？", options:["work","study","hobby","food"], answer:2},
        {q:"ヨガは健康＿＿＿いいです。 に入るのは？", options:["に","が","を","は"], answer:0},
        {q:"クリケットが＿＿＿人気です。（most）", options:["一番","二番","もっと","少し"], answer:0},
        {q:"「映画」の意味は？", options:["music","movie","dance","book"], answer:1},
        {q:"「踊り」の意味は？", options:["song","movie","dance","yoga"], answer:2},
        {q:"趣味は＿＿＿です。（hobby pattern）", options:["クリケット","が","に","を"], answer:0},
      ]
    },
    {
      id:"n5-india-7", title:"Survival Japanese for Indians in Japan", section:"india",
      kanji:[
        {char:"困", on:"コン", kun:"こま.る", meaning:"to be in trouble", strokes:7},
        {char:"探", on:"タン", kun:"さが.す", meaning:"to search for", strokes:11},
        {char:"買", on:"バイ", kun:"か.う", meaning:"to buy", strokes:12},
        {char:"送", on:"ソウ", kun:"おく.る", meaning:"to send", strokes:9},
        {char:"届", on:"—", kun:"とど.ける", meaning:"to deliver", strokes:8},
        {char:"禁", on:"キン", kun:"—", meaning:"forbidden (禁止)", strokes:13},
        {char:"止", on:"シ", kun:"と.める", meaning:"to stop (禁止)", strokes:4},
        {char:"許", on:"キョ", kun:"ゆる.す", meaning:"to allow, permit", strokes:11},
      ],
      vocab:[
        {jp:"ハラール", reading:"haraaru", meaning:"halal", example:"ハラールのレストランはありますか。", exampleReading:"Haraaru no resutoran wa arimasu ka.", exampleMeaning:"Is there a halal restaurant?"},
        {jp:"肉なし", reading:"niku nashi", meaning:"without meat", example:"肉なしの料理をお願いします。", exampleReading:"Niku nashi no ryouri o onegaishimasu.", exampleMeaning:"A dish without meat, please."},
        {jp:"アレルギー", reading:"arerugii", meaning:"allergy", example:"牛乳のアレルギーがあります。", exampleReading:"Gyuunyuu no arerugii ga arimasu.", exampleMeaning:"I have a milk allergy."},
        {jp:"ルピー", reading:"rupii", meaning:"rupee", example:"ルピーを円に両替したいです。", exampleReading:"Rupii o en ni ryougae shitai desu.", exampleMeaning:"I want to exchange rupees for yen."},
        {jp:"大使館", reading:"taishikan", meaning:"embassy", example:"インド大使館はどこですか。", exampleReading:"Indo taishikan wa doko desu ka.", exampleMeaning:"Where is the Indian embassy?"},
        {jp:"SIMカード", reading:"shimu kaado", meaning:"SIM card", example:"SIMカードを買いたいです。", exampleReading:"Shimu kaado o kaitai desu.", exampleMeaning:"I want to buy a SIM card."},
        {jp:"困る", reading:"komaru", meaning:"to be troubled/stuck", example:"道に迷って困っています。", exampleReading:"Michi ni mayotte komatte imasu.", exampleMeaning:"I'm lost and in trouble."},
        {jp:"在留カード", reading:"zairyuu kaado", meaning:"residence card", example:"在留カードを持っています。", exampleReading:"Zairyuu kaado o motte imasu.", exampleMeaning:"I have a residence card."},
      ],
      grammar:[
        {title:"～たいです (I want to ~)", pattern:"Verb(masu stem) + たいです", meaning:"Expresses desire — 'I want to ~'. Essential for shopping, ordering, and requesting services in Japan.", example:"SIMカードを買いたいです。(Shimu kaado o kaitai desu. — I want to buy a SIM card.)"},
        {title:"～なしの～ (~ without ~)", pattern:"Noun + なし + の + Noun", meaning:"Specifies that something is without a particular ingredient. Critical for vegetarians and people with dietary restrictions.", example:"肉なしのカレーをお願いします。(Niku nashi no karee o onegaishimasu. — Curry without meat, please.)"},
        {title:"～て困っています (troubled because ~)", pattern:"Verb(te-form) + 困っています", meaning:"Expresses being troubled or stuck due to a situation. Useful when you need help.", example:"道に迷って困っています。(Michi ni mayotte komatte imasu. — I'm lost and stuck.)"},
      ],
      reading:{
        title:"ラジェーシュさんの初めての日本 (Rajesh's first time in Japan)",
        passage:"ラジェーシュさんは先月インドから日本に来ました。成田空港でまずSIMカードを買いました。それから、ルピーを円に両替しました。ラジェーシュさんはベジタリアンなので、レストランで「肉なしの料理はありますか」といつも聞きます。最初は大変でしたが、今は「ベジタリアンです」と言えば、お店の人が助けてくれます。コンビニのおにぎりは、ツナと梅が多いです。梅のおにぎりは肉なしなので、よく買います。日本語がまだ上手ではありませんが、毎日少しずつ話せるようになっています。",
        translation:"Rajesh came to Japan from India last month. At Narita Airport, he first bought a SIM card. Then he exchanged rupees for yen. Rajesh is vegetarian, so he always asks 'Do you have dishes without meat?' at restaurants. At first it was tough, but now when he says 'I'm vegetarian,' shop staff help him. Convenience store onigiri are often tuna and ume plum. The ume onigiri has no meat, so he buys it often. He's not good at Japanese yet, but he's getting better day by day.",
        questions:[
          {q:"空港で最初に何をしましたか。", options:["両替した","SIMカードを買った","レストランに行った","ホテルに行った"], answer:1},
          {q:"ラジェーシュさんはなぜ梅おにぎりを買いますか。", options:["安いから","肉がないから","美味しいから","大きいから"], answer:1},
        ]
      },
      listening:[{jp:"すみません、私はベジタリアンです。この料理に肉は入っていますか。", translation:"Excuse me, I am a vegetarian. Does this dish contain meat?", question:"What is being asked?", options:["How much is the dish","If the dish has meat","Where the restaurant is","What the dish is called"], answer:1}],
      quiz:[
        {q:"「ハラール」の意味は？", options:["spicy","vegetarian","halal","organic"], answer:2},
        {q:"SIMカードを＿＿＿たいです。（to buy）", options:["買い","食べ","飲み","見"], answer:0},
        {q:"「肉なし」の意味は？", options:["with extra meat","without meat","chicken only","grilled meat"], answer:1},
        {q:"ルピーを円に＿＿＿したいです。", options:["両替","注文","料理","勉強"], answer:0},
        {q:"「困る」の意味は？", options:["to be happy","to be troubled","to be hungry","to be sleepy"], answer:1},
        {q:"「大使館」の意味は？", options:["airport","hospital","embassy","university"], answer:2},
      ]
    },
  ]
};

/* ================= N4 — ELEMENTARY ================= */
NIHONGO_DATA.N4 = {
  name:"N4", title:"Elementary", color:"n4",
  tagline:"Building fluency — plain form, te-form chains, and daily conversation.",
  hours:"300 hrs", kanjiGoal:300, vocabGoal:1500, grammarGoal:90,
  lessons:[
    {
      id:"n4-l1", title:"Describing Things: State Adjectives",
      kanji:[
        {char:"新", on:"シン", kun:"あたら.しい", meaning:"new", strokes:13},
        {char:"古", on:"コ", kun:"ふる.い", meaning:"old", strokes:5},
        {char:"長", on:"チョウ", kun:"なが.い", meaning:"long, chief", strokes:8},
        {char:"短", on:"タン", kun:"みじか.い", meaning:"short", strokes:12},
        {char:"太", on:"タイ", kun:"ふと.い", meaning:"thick, fat", strokes:4},
        {char:"細", on:"サイ", kun:"ほそ.い", meaning:"thin, fine", strokes:11},
        {char:"弱", on:"ジャク", kun:"よわ.い", meaning:"weak", strokes:10},
        {char:"強", on:"キョウ", kun:"つよ.い", meaning:"strong", strokes:11},
      ],
      vocab:[
        {jp:"便利", reading:"benri", meaning:"convenient", example:"このアプリは便利です。", exampleReading:"Kono apuri wa benri desu.", exampleMeaning:"This app is convenient."},
        {jp:"不便", reading:"fuben", meaning:"inconvenient", example:"車がないと不便です。", exampleReading:"Kuruma ga nai to fuben desu.", exampleMeaning:"It's inconvenient without a car."},
        {jp:"大切", reading:"taisetsu", meaning:"important, precious", example:"家族は大切です。", exampleReading:"Kazoku wa taisetsu desu.", exampleMeaning:"Family is important."},
        {jp:"危険", reading:"kiken", meaning:"dangerous", example:"ここは危険です。", exampleReading:"Koko wa kiken desu.", exampleMeaning:"This place is dangerous."},
        {jp:"安全", reading:"anzen", meaning:"safe", example:"この道は安全です。", exampleReading:"Kono michi wa anzen desu.", exampleMeaning:"This road is safe."},
        {jp:"簡単", reading:"kantan", meaning:"simple, easy", example:"この問題は簡単です。", exampleReading:"Kono mondai wa kantan desu.", exampleMeaning:"This problem is easy."},
        {jp:"複雑", reading:"fukuzatsu", meaning:"complicated", example:"手続きが複雑です。", exampleReading:"Tetsuzuki ga fukuzatsu desu.", exampleMeaning:"The procedure is complicated."},
        {jp:"重い", reading:"omoi", meaning:"heavy", example:"このかばんは重いです。", exampleReading:"Kono kaban wa omoi desu.", exampleMeaning:"This bag is heavy."},
      ],
      grammar:[
        {title:"～ている (state/progressive)", pattern:"Verb(て-form) + いる", meaning:"Describes an ongoing action or a resulting state.", example:"彼はめがねをかけています。(He is wearing glasses.)"},
        {title:"い-adjective past: ～かった", pattern:"i-adj (drop い) + かった", meaning:"Past tense of i-adjectives.", example:"昨日は忙しかったです。(Yesterday was busy.)"},
        {title:"な-adjective forms", pattern:"na-adj + だ／な + Noun／じゃなかった", meaning:"Na-adjectives conjugate like nouns: だ(plain), な(before nouns), past negative じゃなかった.", example:"便利じゃなかったです。(It wasn't convenient.)"},
      ],
      reading:{
        title:"新しいアパート (A new apartment)",
        passage:"先週、新しいアパートに引っ越しました。前のアパートは駅から遠くて不便でしたが、今のアパートは駅に近くてとても便利です。部屋は前より少し狭いですが、家賃は安いです。安全な場所なので、安心して住めます。",
        translation:"Last week I moved to a new apartment. The previous apartment was far from the station and inconvenient, but the current apartment is close to the station and very convenient. The room is a little smaller than before, but the rent is cheap. It's a safe area, so I can live with peace of mind.",
        questions:[
          {q:"前のアパートはどうでしたか。", options:["駅から近くて便利","駅から遠くて不便","家賃が高い","とても広い"], answer:1},
          {q:"今のアパートの家賃はどうですか。", options:["高い","安い","分からない","前と同じ"], answer:1},
        ]
      },
      listening:[{jp:"この機械の使い方は簡単ですが、少し重いです。", translation:"This machine is simple to use, but a little heavy.", question:"What is true about the machine?", options:["It's complicated and light","It's simple and heavy","It's complicated and heavy","It's simple and light"], answer:1}],
      quiz:[
        {q:"「便利」の反対語は？", options:["不便","安全","危険","簡単"], answer:0},
        {q:"「重い」の意味は？", options:["light","heavy","thin","thick"], answer:1},
        {q:"昨日は忙し＿＿＿です。 に入るのは？", options:["い","かった","でした","ながら"], answer:1},
        {q:"「危険」の意味は？", options:["safe","dangerous","simple","important"], answer:1},
        {q:"彼はめがねをかけて＿＿＿。 に入るのは？（状態）", options:["ある","いる","おく","みる"], answer:1},
        {q:"「複雑」の反対語に近いのは？", options:["簡単","危険","不便","重い"], answer:0},
      ]
    },
    {
      id:"n4-l2", title:"Work & Study Verbs",
      kanji:[
        {char:"働", on:"ドウ", kun:"はたら.く", meaning:"to work", strokes:13},
        {char:"仕", on:"シ", kun:"つか.える", meaning:"to serve", strokes:5},
        {char:"事", on:"ジ", kun:"こと", meaning:"matter, thing", strokes:8},
        {char:"教", on:"キョウ", kun:"おし.える", meaning:"to teach", strokes:11},
        {char:"習", on:"シュウ", kun:"なら.う", meaning:"to learn", strokes:11},
        {char:"始", on:"シ", kun:"はじ.める", meaning:"to begin", strokes:8},
        {char:"終", on:"シュウ", kun:"お.わる", meaning:"to end", strokes:11},
        {char:"使", on:"シ", kun:"つか.う", meaning:"to use", strokes:8},
      ],
      vocab:[
        {jp:"働く", reading:"hataraku", meaning:"to work", example:"会社で働いています。", exampleReading:"Kaisha de hataraite imasu.", exampleMeaning:"I work at a company."},
        {jp:"仕事", reading:"shigoto", meaning:"job, work", example:"仕事は楽しいです。", exampleReading:"Shigoto wa tanoshii desu.", exampleMeaning:"Work is fun."},
        {jp:"勉強", reading:"benkyou", meaning:"studying", example:"日本語を勉強しています。", exampleReading:"Nihongo o benkyou shite imasu.", exampleMeaning:"I'm studying Japanese."},
        {jp:"教える", reading:"oshieru", meaning:"to teach", example:"英語を教えています。", exampleReading:"Eigo o oshiete imasu.", exampleMeaning:"I teach English."},
        {jp:"習う", reading:"narau", meaning:"to learn (from someone)", example:"ピアノを習っています。", exampleReading:"Piano o naratte imasu.", exampleMeaning:"I'm learning piano."},
        {jp:"始まる", reading:"hajimaru", meaning:"to begin (intransitive)", example:"授業は9時に始まります。", exampleReading:"Jugyou wa kuji ni hajimarimasu.", exampleMeaning:"Class starts at 9."},
        {jp:"終わる", reading:"owaru", meaning:"to end (intransitive)", example:"会議は3時に終わります。", exampleReading:"Kaigi wa sanji ni owarimasu.", exampleMeaning:"The meeting ends at 3."},
        {jp:"使う", reading:"tsukau", meaning:"to use", example:"パソコンを使います。", exampleReading:"Pasokon o tsukaimasu.", exampleMeaning:"I use a computer."},
      ],
      grammar:[
        {title:"～なければならない", pattern:"Verb(ない-stem) + ければならない", meaning:"Expresses obligation — 'must do ~'.", example:"宿題をしなければなりません。(I must do my homework.)"},
        {title:"～てもいい", pattern:"Verb(て-form) + もいい", meaning:"Grants permission — 'may do ~'.", example:"ここに座ってもいいですか。(May I sit here?)"},
        {title:"～てはいけない", pattern:"Verb(て-form) + はいけない", meaning:"Prohibition — 'must not do ~'.", example:"ここで写真を撮ってはいけません。(You mustn't take photos here.)"},
      ],
      reading:{
        title:"アルバイトのルール (Part-time job rules)",
        passage:"このレストランで働くとき、いくつかルールを覚えなければなりません。仕事中はスマホを使ってはいけません。休憩時間は自由に使ってもいいです。仕事は9時に始まって、6時に終わります。新しいことを習うのは大変ですが、楽しいです。",
        translation:"When working at this restaurant, there are a few rules you must remember. You mustn't use your phone during work. You may use your break time freely. Work starts at 9 and ends at 6. Learning new things is hard, but fun.",
        questions:[
          {q:"仕事中、何をしてはいけませんか。", options:["休憩する","スマホを使う","新しいことを習う","話す"], answer:1},
          {q:"仕事は何時に終わりますか。", options:["9時","6時","3時","12時"], answer:1},
        ]
      },
      listening:[{jp:"すみません、ここで写真を撮ってもいいですか。", translation:"Excuse me, may I take a photo here?", question:"What is being asked?", options:["Permission to take a photo","Where the exit is","What time it closes","How much it costs"], answer:0}],
      quiz:[
        {q:"「働く」の意味は？", options:["to study","to work","to teach","to use"], answer:1},
        {q:"宿題をし＿＿＿なりません。（must） に入るのは？", options:["ても","なければ","てはいけ","たい"], answer:1},
        {q:"「教える」の意味は？", options:["to learn","to teach","to begin","to end"], answer:1},
        {q:"ここに座っ＿＿＿いいですか。（may） に入るのは？", options:["ては","なければ","ても","から"], answer:2},
        {q:"「終わる」の反対語は？", options:["始まる","教える","習う","使う"], answer:0},
        {q:"写真を撮っ＿＿＿いけません。（must not） に入るのは？", options:["ては","ても","なければ","たら"], answer:0},
      ]
    },
    {
      id:"n4-l3", title:"Feelings & Health",
      kanji:[
        {char:"病", on:"ビョウ", kun:"やまい", meaning:"illness", strokes:10},
        {char:"院", on:"イン", kun:"—", meaning:"institution", strokes:10},
        {char:"顔", on:"ガン", kun:"かお", meaning:"face", strokes:18},
        {char:"頭", on:"トウ", kun:"あたま", meaning:"head", strokes:16},
        {char:"心", on:"シン", kun:"こころ", meaning:"heart, mind", strokes:4},
        {char:"楽", on:"ラク・ガク", kun:"たの.しい", meaning:"fun, comfortable, music", strokes:13},
        {char:"忙", on:"ボウ", kun:"いそが.しい", meaning:"busy", strokes:6},
        {char:"疲", on:"ヒ", kun:"つか.れる", meaning:"tired", strokes:10},
      ],
      vocab:[
        {jp:"病気", reading:"byouki", meaning:"illness, sickness", example:"病気で休みました。", exampleReading:"Byouki de yasumimashita.", exampleMeaning:"I took a day off due to illness."},
        {jp:"病院", reading:"byouin", meaning:"hospital", example:"病院へ行きました。", exampleReading:"Byouin e ikimashita.", exampleMeaning:"I went to the hospital."},
        {jp:"頭が痛い", reading:"atama ga itai", meaning:"to have a headache", example:"頭が痛いです。", exampleReading:"Atama ga itai desu.", exampleMeaning:"I have a headache."},
        {jp:"心配", reading:"shinpai", meaning:"worry, concern", example:"心配しないでください。", exampleReading:"Shinpai shinaide kudasai.", exampleMeaning:"Please don't worry."},
        {jp:"楽しい", reading:"tanoshii", meaning:"fun, enjoyable", example:"パーティーは楽しかったです。", exampleReading:"Paatii wa tanoshikatta desu.", exampleMeaning:"The party was fun."},
        {jp:"忙しい", reading:"isogashii", meaning:"busy", example:"今週は忙しいです。", exampleReading:"Konshuu wa isogashii desu.", exampleMeaning:"This week is busy."},
        {jp:"疲れる", reading:"tsukareru", meaning:"to get tired", example:"仕事で疲れました。", exampleReading:"Shigoto de tsukaremashita.", exampleMeaning:"I got tired from work."},
        {jp:"元気", reading:"genki", meaning:"healthy, energetic", example:"もう元気になりました。", exampleReading:"Mou genki ni narimashita.", exampleMeaning:"I've already gotten better."},
      ],
      grammar:[
        {title:"～たことがある", pattern:"Verb(た-form) + ことがある", meaning:"Expresses past experience — 'have (ever) done ~'.", example:"富士山に登ったことがあります。(I have climbed Mt. Fuji.)"},
        {title:"～そう (looks like, deeper)", pattern:"Verb(ます-stem)／i-adj stem + そう", meaning:"Visual inference about how something appears, including people's condition.", example:"疲れていそうですね。(You look tired.)"},
        {title:"～かもしれない", pattern:"Plain form + かもしれない", meaning:"Expresses possibility — 'might ~'.", example:"風邪かもしれません。(It might be a cold.)"},
      ],
      reading:{
        title:"体調が悪いとき (When you feel unwell)",
        passage:"今日は朝から頭が痛くて、体がだるいです。熱があるかもしれません。前に同じような症状があったことがありますから、たぶん風邪でしょう。心配なので、これから病院へ行くつもりです。仕事は忙しいですが、今日は休みます。",
        translation:"Since this morning I've had a headache and my body feels sluggish. I might have a fever. I've had similar symptoms before, so it's probably a cold. I'm worried, so I plan to go to the hospital now. Work is busy, but I'll rest today.",
        questions:[
          {q:"筆者は今日何をするつもりですか。", options:["仕事に行く","病院へ行く","旅行する","運動する"], answer:1},
          {q:"筆者はなぜ病気だと思いましたか。", options:["医者に言われた","前に同じ症状があった","友達も病気だ","天気が悪い"], answer:1},
        ]
      },
      listening:[{jp:"大丈夫ですか。顔色が悪いですよ。心配です。", translation:"Are you okay? You look pale. I'm worried.", question:"What did the speaker notice?", options:["The person is happy","The person looks unwell","The person is busy","The person is tired from work"], answer:1}],
      quiz:[
        {q:"「病気」の意味は？", options:["hospital","illness","headache","medicine"], answer:1},
        {q:"富士山に登った＿＿＿があります。（経験） に入るのは？", options:["こと","そう","かもしれない","ながら"], answer:0},
        {q:"「心配」の意味は？", options:["fun","worry","tired","busy"], answer:1},
        {q:"風邪＿＿＿しれません。（might） に入るのは？", options:["こと","そう","かも","だろう"], answer:2},
        {q:"「疲れる」の意味は？", options:["to rest","to get tired","to get sick","to worry"], answer:1},
        {q:"疲れていそう＿＿＿ね。（見た目） に入るのは？", options:["です","だ","な","に"], answer:0},
      ]
    },
    {
      id:"n4-l4", title:"Society & Places in Town",
      kanji:[
        {char:"駅", on:"エキ", kun:"—", meaning:"station", strokes:14},
        {char:"店", on:"テン", kun:"みせ", meaning:"shop", strokes:8},
        {char:"銀", on:"ギン", kun:"—", meaning:"silver", strokes:14},
        {char:"会", on:"カイ", kun:"あ.う", meaning:"meeting, association", strokes:6},
        {char:"社", on:"シャ", kun:"やしろ", meaning:"company, shrine", strokes:7},
        {char:"市", on:"シ", kun:"いち", meaning:"city, market", strokes:5},
        {char:"区", on:"ク", kun:"—", meaning:"ward, district", strokes:4},
        {char:"県", on:"ケン", kun:"—", meaning:"prefecture", strokes:9},
      ],
      vocab:[
        {jp:"銀行", reading:"ginkou", meaning:"bank", example:"銀行でお金をおろします。", exampleReading:"Ginkou de okane o oroshimasu.", exampleMeaning:"I withdraw money at the bank."},
        {jp:"会社", reading:"kaisha", meaning:"company", example:"会社は9時から始まります。", exampleReading:"Kaisha wa kuji kara hajimarimasu.", exampleMeaning:"Work at the company starts from 9."},
        {jp:"市役所", reading:"shiyakusho", meaning:"city hall", example:"市役所で手続きをします。", exampleReading:"Shiyakusho de tetsuzuki o shimasu.", exampleMeaning:"I do paperwork at city hall."},
        {jp:"郵便局", reading:"yuubinkyoku", meaning:"post office", example:"郵便局で切手を買います。", exampleReading:"Yuubinkyoku de kitte o kaimasu.", exampleMeaning:"I buy stamps at the post office."},
        {jp:"警察", reading:"keisatsu", meaning:"police", example:"警察に電話しました。", exampleReading:"Keisatsu ni denwa shimashita.", exampleMeaning:"I called the police."},
        {jp:"図書館", reading:"toshokan", meaning:"library", example:"図書館で本を借ります。", exampleReading:"Toshokan de hon o karimasu.", exampleMeaning:"I borrow books at the library."},
        {jp:"美術館", reading:"bijutsukan", meaning:"art museum", example:"週末に美術館へ行きます。", exampleReading:"Shuumatsu ni bijutsukan e ikimasu.", exampleMeaning:"I'm going to the art museum this weekend."},
        {jp:"引っ越す", reading:"hikkosu", meaning:"to move (residence)", example:"来月引っ越します。", exampleReading:"Raigetsu hikkoshimasu.", exampleMeaning:"I'm moving next month."},
      ],
      grammar:[
        {title:"～に行く／来る (purpose)", pattern:"Verb(ます-stem) + に + 行く／来る", meaning:"'Go/come to do ~' — expresses the purpose of movement.", example:"本を借りに図書館へ行きます。(I go to the library to borrow books.)"},
        {title:"～だろう", pattern:"Plain form + だろう", meaning:"Plain-form equivalent of でしょう — 'probably ~'.", example:"明日は雨だろう。(It'll probably rain tomorrow.)"},
        {title:"～という", pattern:"Noun/Sentence + という + Noun", meaning:"'Called ~' or 'that says ~' — introduces names or reported content.", example:"田中さんという人が来ました。(A person called Tanaka came.)"},
      ],
      reading:{
        title:"引っ越しの手続き (Moving procedures)",
        passage:"来月、新しいアパートに引っ越します。まず市役所へ住所変更に行かなければなりません。それから銀行と郵便局にも新しい住所を伝えに行くつもりです。「グリーンタウン」という新しいアパートは駅から近くて、とても便利だろうと思います。",
        translation:"Next month I'm moving to a new apartment. First, I must go to city hall to change my address. After that, I also plan to go tell the bank and post office my new address. I think a new apartment called 'Green Town' will probably be very convenient since it's close to the station.",
        questions:[
          {q:"まずどこへ行かなければなりませんか。", options:["銀行","郵便局","市役所","警察"], answer:2},
          {q:"新しいアパートの名前は何ですか。", options:["サンシャイン","グリーンタウン","駅前ハイツ","さくらマンション"], answer:1},
        ]
      },
      listening:[{jp:"本を返しに図書館へ行ってきます。", translation:"I'm going to the library to return a book.", question:"Why is the speaker going to the library?", options:["To borrow a book","To return a book","To study","To meet a friend"], answer:1}],
      quiz:[
        {q:"「銀行」の意味は？", options:["post office","bank","library","city hall"], answer:1},
        {q:"本を借り＿＿＿図書館へ行きます。（目的） に入るのは？", options:["に","で","へ","を"], answer:0},
        {q:"「郵便局」の意味は？", options:["police station","art museum","post office","bank"], answer:2},
        {q:"明日は雨＿＿＿。（probably, plain） に入るのは？", options:["でしょう","だろう","かもしれない","そう"], answer:1},
        {q:"「引っ越す」の意味は？", options:["to visit","to move (house)","to travel","to work"], answer:1},
        {q:"田中さん＿＿＿人が来ました。（〜という） に入るのは？", options:["という","との","とは","という"], answer:0},
      ]
    },
    {
      id:"n4-l5", title:"Communication & Connection",
      kanji:[
        {char:"送", on:"ソウ", kun:"おく.る", meaning:"to send", strokes:9},
        {char:"受", on:"ジュ", kun:"う.ける", meaning:"to receive", strokes:8},
        {char:"伝", on:"デン", kun:"つた.える", meaning:"to convey", strokes:6},
        {char:"言", on:"ゲン", kun:"い.う", meaning:"to say, word", strokes:7},
        {char:"意", on:"イ", kun:"—", meaning:"idea, meaning", strokes:13},
        {char:"味", on:"ミ", kun:"あじ", meaning:"taste, meaning", strokes:8},
        {char:"質", on:"シツ", kun:"—", meaning:"quality, matter", strokes:15},
        {char:"問", on:"モン", kun:"と.う", meaning:"to ask, question", strokes:11},
      ],
      vocab:[
        {jp:"送る", reading:"okuru", meaning:"to send", example:"メールを送ります。", exampleReading:"Meeru o okurimasu.", exampleMeaning:"I'll send an email."},
        {jp:"受ける", reading:"ukeru", meaning:"to receive, take (a test)", example:"試験を受けます。", exampleReading:"Shiken o ukemasu.", exampleMeaning:"I'll take the exam."},
        {jp:"伝える", reading:"tsutaeru", meaning:"to convey, tell", example:"気持ちを伝えます。", exampleReading:"Kimochi o tsutaemasu.", exampleMeaning:"I'll convey my feelings."},
        {jp:"意見", reading:"iken", meaning:"opinion", example:"意見を聞かせてください。", exampleReading:"Iken o kikasete kudasai.", exampleMeaning:"Please let me hear your opinion."},
        {jp:"意味", reading:"imi", meaning:"meaning", example:"この言葉の意味が分かりません。", exampleReading:"Kono kotoba no imi ga wakarimasen.", exampleMeaning:"I don't understand the meaning of this word."},
        {jp:"連絡", reading:"renraku", meaning:"contact", example:"後で連絡します。", exampleReading:"Atode renraku shimasu.", exampleMeaning:"I'll contact you later."},
        {jp:"説明", reading:"setsumei", meaning:"explanation", example:"先生が説明してくれました。", exampleReading:"Sensei ga setsumei shite kuremashita.", exampleMeaning:"The teacher explained it for me."},
        {jp:"約束", reading:"yakusoku", meaning:"promise, appointment", example:"友達と約束があります。", exampleReading:"Tomodachi to yakusoku ga arimasu.", exampleMeaning:"I have plans with a friend."},
      ],
      grammar:[
        {title:"～と言う", pattern:"Sentence(plain) + と言う", meaning:"Reports what someone said directly.", example:"彼は「行きたい」と言いました。(He said, \"I want to go.\")"},
        {title:"～そうだ (hearsay)", pattern:"Plain form + そうだ", meaning:"'I heard that ~' — reporting information from another source (different from the appearance ～そう).", example:"明日は雨が降るそうです。(I heard it will rain tomorrow.)"},
        {title:"～ということだ", pattern:"Sentence(plain) + ということだ", meaning:"A more formal way to report hearsay or a conclusion — 'it means that ~ / I heard that ~'.", example:"会議は中止ということだ。(I heard the meeting is canceled.)"},
      ],
      reading:{
        title:"友達へのメッセージ (A message to a friend)",
        passage:"田中さんから連絡がありました。来週の約束について、時間が変わったと言っていました。三時から四時に変更したいということです。わたしは意見がありませんから、田中さんに「大丈夫です」と伝えるつもりです。",
        translation:"I got a message from Tanaka. Regarding next week's plans, he said the time has changed. He said he wants to change it from 3 to 4 o'clock. I don't have any objection, so I plan to tell Tanaka \"That's fine.\"",
        questions:[
          {q:"田中さんは何と言っていましたか。", options:["約束をキャンセルしたい","時間を変更したい","場所を変更したい","来られない"], answer:1},
          {q:"筆者は田中さんに何を伝えるつもりですか。", options:["反対の意見","大丈夫だということ","分からないということ","別の日にしたいこと"], answer:1},
        ]
      },
      listening:[{jp:"すみません、伝言をお願いできますか。", translation:"Excuse me, could I leave a message?", question:"What is the speaker requesting?", options:["To make a call","To leave a message","To send an email","To make an appointment"], answer:1}],
      quiz:[
        {q:"「送る」の意味は？", options:["to receive","to send","to convey","to ask"], answer:1},
        {q:"明日は雨が降る＿＿＿です。（伝聞） に入るのは？", options:["そう","よう","はず","つもり"], answer:0},
        {q:"「意見」の意味は？", options:["meaning","opinion","promise","contact"], answer:1},
        {q:"彼は「行きたい」＿＿＿言いました。 に入るのは？", options:["と","を","に","へ"], answer:0},
        {q:"「約束」の意味は？", options:["explanation","promise/appointment","contact","opinion"], answer:1},
        {q:"「意味」の読み方は？", options:["いけん","いみ","れんらく","せつめい"], answer:1},
      ]
    },
    {
      id:"n4-l6", title:"Travel & Transportation",
      kanji:[
        {char:"旅", on:"リョ", kun:"たび", meaning:"travel, trip", strokes:10},
        {char:"港", on:"コウ", kun:"みなと", meaning:"harbor, port", strokes:12},
        {char:"発", on:"ハツ", kun:"—", meaning:"departure, emit", strokes:9},
        {char:"着", on:"チャク", kun:"き.る・つ.く", meaning:"arrival, wear", strokes:12},
        {char:"予", on:"ヨ", kun:"—", meaning:"beforehand", strokes:4},
        {char:"約", on:"ヤク", kun:"—", meaning:"promise, approx.", strokes:9},
        {char:"案", on:"アン", kun:"—", meaning:"plan, proposal", strokes:10},
        {char:"内", on:"ナイ", kun:"うち", meaning:"inside", strokes:4},
      ],
      vocab:[
        {jp:"旅行", reading:"ryokou", meaning:"travel, trip", example:"夏休みに旅行します。", exampleReading:"Natsuyasumi ni ryokou shimasu.", exampleMeaning:"I'll travel during summer vacation."},
        {jp:"予約", reading:"yoyaku", meaning:"reservation", example:"ホテルを予約しました。", exampleReading:"Hoteru o yoyaku shimashita.", exampleMeaning:"I made a hotel reservation."},
        {jp:"案内", reading:"annai", meaning:"guide, information", example:"観光案内所で聞きました。", exampleReading:"Kankou annaijo de kikimashita.", exampleMeaning:"I asked at the tourist information center."},
        {jp:"出発", reading:"shuppatsu", meaning:"departure", example:"飛行機は9時に出発します。", exampleReading:"Hikouki wa kuji ni shuppatsu shimasu.", exampleMeaning:"The plane departs at 9."},
        {jp:"到着", reading:"touchaku", meaning:"arrival", example:"到着は正午の予定です。", exampleReading:"Touchaku wa shougo no yotei desu.", exampleMeaning:"Arrival is scheduled for noon."},
        {jp:"空港", reading:"kuukou", meaning:"airport", example:"空港まで送ります。", exampleReading:"Kuukou made okurimasu.", exampleMeaning:"I'll drive you to the airport."},
        {jp:"乗る", reading:"noru", meaning:"to ride, board", example:"バスに乗ります。", exampleReading:"Basu ni norimasu.", exampleMeaning:"I'll board the bus."},
        {jp:"降りる", reading:"oriru", meaning:"to get off", example:"次の駅で降ります。", exampleReading:"Tsugi no eki de orimasu.", exampleMeaning:"I'll get off at the next station."},
      ],
      grammar:[
        {title:"～てみる", pattern:"Verb(て-form) + みる", meaning:"'Try doing ~' — attempting something to see the result.", example:"新しい店に行ってみます。(I'll try going to the new shop.)"},
        {title:"～ておく", pattern:"Verb(て-form) + おく", meaning:"Doing something in advance/preparation.", example:"ホテルを予約しておきます。(I'll make a hotel reservation in advance.)"},
        {title:"～てしまう", pattern:"Verb(て-form) + しまう", meaning:"Completing an action, often with a nuance of regret or finality.", example:"パスポートをなくしてしまいました。(I ended up losing my passport.)"},
      ],
      reading:{
        title:"旅行の計画 (Travel plans)",
        passage:"来月、京都へ旅行に行きます。新幹線のチケットはもう予約しておきました。ホテルも予約してみましたが、人気があるので少し高かったです。空港ではなく、東京駅から出発します。京都駅に着いたら、観光案内所で地図をもらうつもりです。",
        translation:"Next month I'm going on a trip to Kyoto. I've already booked the shinkansen tickets in advance. I also tried booking a hotel, but since it's popular it was a bit expensive. I'll depart from Tokyo station, not the airport. Once I arrive at Kyoto station, I plan to get a map at the tourist information center.",
        questions:[
          {q:"どこから出発しますか。", options:["空港","東京駅","京都駅","バス停"], answer:1},
          {q:"京都駅に着いたら何をするつもりですか。", options:["ホテルを予約する","地図をもらう","新幹線に乗る","写真を撮る"], answer:1},
        ]
      },
      listening:[{jp:"次の電車は何時に到着しますか。", translation:"What time does the next train arrive?", question:"What is being asked?", options:["Ticket price","Arrival time of the next train","Where to buy a ticket","Which platform"], answer:1}],
      quiz:[
        {q:"「予約」の意味は？", options:["departure","arrival","reservation","guide"], answer:2},
        {q:"ホテルを予約して＿＿＿。（前もって） に入るのは？", options:["みる","おく","しまう","いる"], answer:1},
        {q:"「到着」の意味は？", options:["departure","arrival","reservation","transfer"], answer:1},
        {q:"パスポートをなくして＿＿＿ました。（後悔） に入るのは？", options:["みる","おく","しまい","いき"], answer:2},
        {q:"「降りる」の意味は？", options:["to board","to get off","to arrive","to depart"], answer:1},
        {q:"新しい店に行って＿＿＿ます。（試す） に入るのは？", options:["おき","しまい","み","いき"], answer:2},
      ]
    },
    {
      id:"n4-l7", title:"Nature & Weather Phenomena",
      kanji:[
        {char:"温", on:"オン", kun:"あたた.かい", meaning:"warm, temperature", strokes:12},
        {char:"度", on:"ド", kun:"たび", meaning:"degree, time(s)", strokes:9},
        {char:"暑", on:"ショ", kun:"あつ.い", meaning:"hot (weather)", strokes:12},
        {char:"寒", on:"カン", kun:"さむ.い", meaning:"cold (weather)", strokes:12},
        {char:"涼", on:"リョウ", kun:"すず.しい", meaning:"cool", strokes:11},
        {char:"晴", on:"セイ", kun:"は.れる", meaning:"clear weather", strokes:12},
        {char:"曇", on:"ドン", kun:"くも.る", meaning:"cloudy", strokes:16},
        {char:"台", on:"タイ", kun:"—", meaning:"platform, typhoon(台風)", strokes:5},
      ],
      vocab:[
        {jp:"気温", reading:"kion", meaning:"air temperature", example:"今日の気温は30度です。", exampleReading:"Kyou no kion wa sanjuu do desu.", exampleMeaning:"Today's temperature is 30 degrees."},
        {jp:"湿度", reading:"shitsudo", meaning:"humidity", example:"夏は湿度が高いです。", exampleReading:"Natsu wa shitsudo ga takai desu.", exampleMeaning:"Humidity is high in summer."},
        {jp:"台風", reading:"taifuu", meaning:"typhoon", example:"台風が近づいています。", exampleReading:"Taifuu ga chikazuite imasu.", exampleMeaning:"A typhoon is approaching."},
        {jp:"地震", reading:"jishin", meaning:"earthquake", example:"昨夜地震がありました。", exampleReading:"Sakuya jishin ga arimashita.", exampleMeaning:"There was an earthquake last night."},
        {jp:"災害", reading:"saigai", meaning:"disaster", example:"自然災害に備えます。", exampleReading:"Shizen saigai ni sonaemasu.", exampleMeaning:"I prepare for natural disasters."},
        {jp:"環境", reading:"kankyou", meaning:"environment", example:"環境を守りましょう。", exampleReading:"Kankyou o mamorimashou.", exampleMeaning:"Let's protect the environment."},
        {jp:"暖かい", reading:"atatakai", meaning:"warm", example:"今日は暖かいです。", exampleReading:"Kyou wa atatakai desu.", exampleMeaning:"It's warm today."},
        {jp:"涼しい", reading:"suzushii", meaning:"cool", example:"秋は涼しくて過ごしやすいです。", exampleReading:"Aki wa suzushikute sugoshiyasui desu.", exampleMeaning:"Autumn is cool and comfortable."},
      ],
      grammar:[
        {title:"～になる (change of state, noun/na-adj)", pattern:"Noun／na-adj + になる", meaning:"Describes a change into a new state.", example:"医者になりたいです。(I want to become a doctor.)"},
        {title:"～くなる (change of state, i-adj)", pattern:"i-adj (drop い) + くなる", meaning:"An i-adjective version of change of state.", example:"最近暑くなりました。(It's gotten hot recently.)"},
        {title:"～出す (begin suddenly)", pattern:"Verb(ます-stem) + 出す", meaning:"Something starts suddenly or abruptly.", example:"急に雨が降り出しました。(It suddenly started raining.)"},
      ],
      reading:{
        title:"台風のニュース (Typhoon news)",
        passage:"今週末、大きい台風が来るそうです。気温も少し下がって、風が強くなるでしょう。天気が急に変わり出すかもしれませんから、傘と懐中電灯を準備しておいたほうがいいです。学校も休みになるかもしれません。",
        translation:"It seems a big typhoon is coming this weekend. The temperature will drop a little too, and the wind will probably get stronger. The weather might suddenly start changing, so it's better to prepare an umbrella and a flashlight in advance. School might also become a day off.",
        questions:[
          {q:"週末、何が来ますか。", options:["地震","台風","雪","洪水"], answer:1},
          {q:"何を準備したほうがいいですか。", options:["水着","傘と懐中電灯","本","切符"], answer:1},
        ]
      },
      listening:[{jp:"最近急に寒くなりましたね。もう冬みたいです。", translation:"It's suddenly gotten cold recently, hasn't it. It's already like winter.", question:"What does the speaker say about the weather?", options:["It got hot suddenly","It got cold suddenly","It's raining a lot","It's very humid"], answer:1}],
      quiz:[
        {q:"「気温」の意味は？", options:["humidity","air temperature","typhoon","disaster"], answer:1},
        {q:"最近暑＿＿＿なりました。 に入るのは？", options:["く","に","で","が"], answer:0},
        {q:"「台風」の意味は？", options:["earthquake","typhoon","flood","drought"], answer:1},
        {q:"急に雨が降り＿＿＿ました。（急に始まる） に入るのは？", options:["出し","おき","みて","しまい"], answer:0},
        {q:"「涼しい」の意味は？", options:["hot","cold","cool","warm"], answer:2},
        {q:"医者＿＿＿なりたいです。 に入るのは？", options:["が","に","で","へ"], answer:1},
      ]
    },
    {
      id:"n4-l8", title:"Business & Working Life",
      kanji:[
        {char:"給", on:"キュウ", kun:"—", meaning:"salary, supply", strokes:12},
        {char:"料", on:"リョウ", kun:"—", meaning:"fee, materials", strokes:10},
        {char:"費", on:"ヒ", kun:"つい.やす", meaning:"expense, cost", strokes:12},
        {char:"税", on:"ゼイ", kun:"—", meaning:"tax", strokes:12},
        {char:"職", on:"ショク", kun:"—", meaning:"occupation", strokes:18},
        {char:"業", on:"ギョウ", kun:"わざ", meaning:"business, industry", strokes:13},
        {char:"経", on:"ケイ", kun:"へ.る", meaning:"pass through, manage", strokes:11},
        {char:"済", on:"サイ", kun:"す.む", meaning:"finish, economy", strokes:11},
      ],
      vocab:[
        {jp:"給料", reading:"kyuuryou", meaning:"salary", example:"給料日は25日です。", exampleReading:"Kyuuryoubi wa nijuugo nichi desu.", exampleMeaning:"Payday is the 25th."},
        {jp:"経済", reading:"keizai", meaning:"economy", example:"経済のニュースを見ます。", exampleReading:"Keizai no nyuusu o mimasu.", exampleMeaning:"I watch economic news."},
        {jp:"職業", reading:"shokugyou", meaning:"occupation", example:"ご職業は何ですか。", exampleReading:"Goshokugyou wa nan desu ka.", exampleMeaning:"What is your occupation?"},
        {jp:"会議", reading:"kaigi", meaning:"meeting", example:"午後から会議があります。", exampleReading:"Gogo kara kaigi ga arimasu.", exampleMeaning:"There's a meeting from the afternoon."},
        {jp:"残業", reading:"zangyou", meaning:"overtime work", example:"今日は残業します。", exampleReading:"Kyou wa zangyou shimasu.", exampleMeaning:"I'll work overtime today."},
        {jp:"休暇", reading:"kyuuka", meaning:"vacation, leave", example:"来週休暇を取ります。", exampleReading:"Raishuu kyuuka o torimasu.", exampleMeaning:"I'll take leave next week."},
        {jp:"契約", reading:"keiyaku", meaning:"contract", example:"新しい契約を結びました。", exampleReading:"Atarashii keiyaku o musubimashita.", exampleMeaning:"I concluded a new contract."},
        {jp:"予定", reading:"yotei", meaning:"plan, schedule", example:"明日の予定を確認します。", exampleReading:"Ashita no yotei o kakunin shimasu.", exampleMeaning:"I'll check tomorrow's schedule."},
      ],
      grammar:[
        {title:"～ばよかった", pattern:"Verb(ば-form) + よかった", meaning:"Expresses regret — 'I should have done ~'.", example:"もっと早く休暇を取ればよかったです。(I should have taken leave earlier.)"},
        {title:"～させる (causative, intro)", pattern:"Verb(ない-stem) + させる", meaning:"The causative form: to make/let someone do something.", example:"部下に資料を準備させます。(I'll have my subordinate prepare the materials.)"},
        {title:"～られる (passive, intro)", pattern:"Verb(ない-stem) + られる", meaning:"The passive form: something is done (to someone).", example:"上司に褒められました。(I was praised by my boss.)"},
      ],
      reading:{
        title:"忙しい一週間 (A busy week)",
        passage:"今週は会議が多くて、毎日残業しました。上司に「よくがんばった」と褒められましたが、少し疲れました。来月は休暇を取る予定です。給料も上がりましたから、旅行の費用に使おうと思います。もっと早く休暇の申請をすればよかったです。",
        translation:"This week I had a lot of meetings and worked overtime every day. My boss praised me, saying \"you worked hard,\" but I got a little tired. I plan to take leave next month. My salary also went up, so I'm thinking of using it for travel expenses. I should have applied for leave earlier.",
        questions:[
          {q:"上司に何と言われましたか。", options:["休みなさい","よくがんばった","もっと働け","残業するな"], answer:1},
          {q:"来月何をする予定ですか。", options:["会議に出る","残業する","休暇を取る","契約を結ぶ"], answer:2},
        ]
      },
      listening:[{jp:"今日は会議があるので、残業になりそうです。", translation:"There's a meeting today, so it looks like I'll be working overtime.", question:"Why will the speaker likely work overtime?", options:["There's a meeting","They're on vacation","The contract ended","Payday is coming"], answer:0}],
      quiz:[
        {q:"「給料」の意味は？", options:["contract","salary","meeting","tax"], answer:1},
        {q:"もっと早く休暇を取れ＿＿＿よかったです。 に入るのは？", options:["ば","たら","ても","なら"], answer:0},
        {q:"「残業」の意味は？", options:["vacation","overtime work","meeting","contract"], answer:1},
        {q:"部下に資料を準備＿＿＿ます。（させる） に入るのは？", options:["させ","され","させられ","して"], answer:0},
        {q:"「契約」の意味は？", options:["contract","tax","salary","economy"], answer:0},
        {q:"上司に褒め＿＿＿ました。（受け身） に入るのは？", options:["させ","られ","させられ","て"], answer:1},
      ]
    },
    {
      id:"n4-l9", title:"Home & Daily Living",
      kanji:[
        {char:"住", on:"ジュウ", kun:"す.む", meaning:"to live, reside", strokes:7},
        {char:"所", on:"ショ", kun:"ところ", meaning:"place", strokes:8},
        {char:"部", on:"ブ", kun:"—", meaning:"part, section", strokes:11},
        {char:"屋", on:"オク", kun:"や", meaning:"roof, shop/room(部屋)", strokes:9},
        {char:"洗", on:"セン", kun:"あら.う", meaning:"to wash", strokes:9},
        {char:"濯", on:"タク", kun:"—", meaning:"rinse, laundry", strokes:17},
        {char:"掃", on:"ソウ", kun:"は.く", meaning:"to sweep", strokes:11},
        {char:"除", on:"ジョ", kun:"のぞ.く", meaning:"to remove", strokes:10},
      ],
      vocab:[
        {jp:"住所", reading:"juusho", meaning:"address", example:"住所を教えてください。", exampleReading:"Juusho o oshiete kudasai.", exampleMeaning:"Please tell me your address."},
        {jp:"部屋", reading:"heya", meaning:"room", example:"部屋を掃除します。", exampleReading:"Heya o souji shimasu.", exampleMeaning:"I'll clean the room."},
        {jp:"台所", reading:"daidokoro", meaning:"kitchen", example:"台所で料理します。", exampleReading:"Daidokoro de ryouri shimasu.", exampleMeaning:"I cook in the kitchen."},
        {jp:"洗濯", reading:"sentaku", meaning:"laundry", example:"毎日洗濯をします。", exampleReading:"Mainichi sentaku o shimasu.", exampleMeaning:"I do laundry every day."},
        {jp:"掃除", reading:"souji", meaning:"cleaning", example:"部屋の掃除が終わりました。", exampleReading:"Heya no souji ga owarimashita.", exampleMeaning:"I finished cleaning the room."},
        {jp:"家賃", reading:"yachin", meaning:"rent", example:"家賃を払います。", exampleReading:"Yachin o haraimasu.", exampleMeaning:"I'll pay the rent."},
        {jp:"近所", reading:"kinjo", meaning:"neighborhood", example:"近所を散歩します。", exampleReading:"Kinjo o sanpo shimasu.", exampleMeaning:"I take a walk around the neighborhood."},
        {jp:"引っ越し", reading:"hikkoshi", meaning:"moving (residence)", example:"来月引っ越しをします。", exampleReading:"Raigetsu hikkoshi o shimasu.", exampleMeaning:"I'll move next month."},
      ],
      grammar:[
        {title:"～（よ）うと思う", pattern:"Verb(volitional form) + と思う", meaning:"Expresses the speaker's intention or plan — 'I'm thinking of ~ing'.", example:"引っ越そうと思います。(I'm thinking of moving.)"},
        {title:"～たばかり", pattern:"Verb(た-form) + ばかり", meaning:"'Just did ~' — the action finished very recently.", example:"掃除したばかりです。(I just cleaned.)"},
        {title:"～間に", pattern:"Verb(dict/ている form)／Noun+の + 間に", meaning:"'While/during ~' — within a certain time frame.", example:"彼女が寝ている間に掃除をします。(I clean while she's sleeping.)"},
      ],
      reading:{
        title:"新しい部屋 (A new room)",
        passage:"先月、新しいアパートに引っ越そうと思って、部屋を探しました。今の部屋は駅から近くて、家賃も安いです。掃除したばかりなので、とてもきれいです。休みの日は、洗濯をしたり、近所を散歩したりします。",
        translation:"Last month, thinking of moving to a new apartment, I looked for a room. My current room is close to the station and the rent is cheap. Since I just cleaned, it's very tidy. On my days off, I do things like laundry and taking walks around the neighborhood.",
        questions:[
          {q:"今の部屋はどうですか。", options:["駅から遠い","家賃が高い","駅から近くて家賃が安い","汚い"], answer:2},
          {q:"休みの日に何をしますか。", options:["仕事","洗濯や散歩","引っ越し","掃除だけ"], answer:1},
        ]
      },
      listening:[{jp:"彼が寝ている間に、部屋を掃除しました。", translation:"While he was sleeping, I cleaned the room.", question:"When did the speaker clean?", options:["After he woke up","While he was sleeping","Before he arrived","He never cleaned"], answer:1}],
      quiz:[
        {q:"「引っ越す」の意味は？", options:["to clean","to move (house)","to wash","to rent"], answer:1},
        {q:"掃除し＿＿＿です。（just did）", options:["たばかり","ようと思う","間に","のに"], answer:0},
        {q:"「家賃」の意味は？", options:["address","rent","neighborhood","laundry"], answer:1},
        {q:"新しい部屋に引っ越そう＿＿＿います。（〜intend to）", options:["と思って","たばかりで","間に","のに"], answer:0},
        {q:"「洗濯」の意味は？", options:["cleaning","laundry","cooking","shopping"], answer:1},
        {q:"彼が寝ている＿＿＿、掃除しました。（〜のうちに）", options:["間に","ばかりに","ように","のに"], answer:0},
      ]
    },
    {
      id:"n4-l10", title:"Food & Cooking",
      kanji:[
        {char:"味", on:"ミ", kun:"あじ", meaning:"taste, flavor", strokes:8},
        {char:"混", on:"コン", kun:"ま.ぜる", meaning:"to mix", strokes:11},
        {char:"焼", on:"ショウ", kun:"や.く", meaning:"to grill, bake", strokes:12},
        {char:"煮", on:"シャ", kun:"に.る", meaning:"to simmer, boil", strokes:12},
        {char:"切", on:"セツ", kun:"き.る", meaning:"to cut", strokes:4},
        {char:"刻", on:"コク", kun:"きざ.む", meaning:"to mince, engrave", strokes:8},
        {char:"冷", on:"レイ", kun:"つめ.たい", meaning:"cold", strokes:7},
        {char:"凍", on:"トウ", kun:"こお.る", meaning:"to freeze", strokes:10},
      ],
      vocab:[
        {jp:"味付け", reading:"ajitsuke", meaning:"seasoning", example:"味付けが濃いです。", exampleReading:"Ajitsuke ga koi desu.", exampleMeaning:"The seasoning is strong."},
        {jp:"焼く", reading:"yaku", meaning:"to grill, bake", example:"魚を焼きます。", exampleReading:"Sakana o yakimasu.", exampleMeaning:"I'll grill the fish."},
        {jp:"煮る", reading:"niru", meaning:"to simmer", example:"野菜を煮ます。", exampleReading:"Yasai o nimasu.", exampleMeaning:"I'll simmer the vegetables."},
        {jp:"切る", reading:"kiru", meaning:"to cut", example:"玉ねぎを切ります。", exampleReading:"Tamanegi o kirimasu.", exampleMeaning:"I'll cut the onion."},
        {jp:"冷凍", reading:"reitou", meaning:"frozen", example:"冷凍食品を買いました。", exampleReading:"Reitou shokuhin o kaimashita.", exampleMeaning:"I bought frozen food."},
        {jp:"材料", reading:"zairyou", meaning:"ingredients", example:"材料を準備します。", exampleReading:"Zairyou o junbi shimasu.", exampleMeaning:"I'll prepare the ingredients."},
        {jp:"レシピ", reading:"reshipi", meaning:"recipe", example:"レシピを見ながら作ります。", exampleReading:"Reshipi o minagara tsukurimasu.", exampleMeaning:"I'll cook while looking at the recipe."},
        {jp:"調味料", reading:"choumiryou", meaning:"seasoning, condiment", example:"調味料を加えます。", exampleReading:"Choumiryou o kuwaemasu.", exampleMeaning:"I'll add seasoning."},
      ],
      grammar:[
        {title:"～ば～ほど", pattern:"Verb(ば-form) + Verb(dict form) + ほど", meaning:"'The more ~, the more ~'.", example:"煮れば煮るほど柔らかくなる。(The more you simmer it, the softer it becomes.)"},
        {title:"～させてもらう", pattern:"Verb(causative-て form) + もらう", meaning:"Humbly asks to do something for one's own benefit.", example:"味見をさせてもらいました。(I was allowed to taste it.)"},
        {title:"～くらい／ぐらい", pattern:"Noun + くらい／ぐらい", meaning:"'About, approximately' — an approximate amount or degree.", example:"一時間くらい煮ます。(Simmer for about an hour.)"},
      ],
      reading:{
        title:"料理教室 (Cooking class)",
        passage:"今日、料理教室に参加しました。先生に味見をさせてもらいましたが、とても美味しかったです。材料を切ってから、一時間くらい煮ます。煮れば煮るほど、味が染み込んで美味しくなるそうです。冷凍した野菜より、新鮮な野菜のほうがいいと教わりました。",
        translation:"Today I participated in a cooking class. The teacher let me taste it, and it was very delicious. After cutting the ingredients, you simmer it for about an hour. I was told that the more you simmer it, the more the flavor soaks in and becomes delicious. I learned that fresh vegetables are better than frozen ones.",
        questions:[
          {q:"先生は筆者に何をさせてくれましたか。", options:["料理を作らせた","味見をさせた","買い物をさせた","掃除をさせた"], answer:1},
          {q:"冷凍野菜と新鮮な野菜はどちらがいいと教わりましたか。", options:["冷凍野菜","新鮮な野菜","どちらも同じ","分からない"], answer:1},
        ]
      },
      listening:[{jp:"煮れば煮るほど、味が良くなりますよ。", translation:"The more you simmer it, the better the flavor becomes.", question:"What does more simmering do?", options:["Makes it worse","Makes the flavor better","Makes it colder","Has no effect"], answer:1}],
      quiz:[
        {q:"「材料」の意味は？", options:["recipe","ingredients","seasoning","taste"], answer:1},
        {q:"味見をさせて＿＿＿。（〜させてもらう）", options:["もらいました","しました","なりました","あります"], answer:0},
        {q:"「冷凍」の意味は？", options:["fresh","frozen","cooked","raw"], answer:1},
        {q:"一時間＿＿＿煮ます。（about）", options:["くらい","しか","だけ","のに"], answer:0},
        {q:"「焼く」の意味は？", options:["to simmer","to grill","to freeze","to cut"], answer:1},
        {q:"煮れば煮る＿＿＿、美味しくなります。（〜すればするほど）", options:["ほど","くらい","ばかり","のに"], answer:0},
      ]
    },
    {
      id:"n4-l11", title:"Emotions & Relationships",
      kanji:[
        {char:"感", on:"カン", kun:"—", meaning:"feeling", strokes:13},
        {char:"情", on:"ジョウ", kun:"—", meaning:"emotion", strokes:11},
        {char:"恋", on:"レン", kun:"こい", meaning:"romantic love", strokes:10},
        {char:"愛", on:"アイ", kun:"—", meaning:"love", strokes:13},
        {char:"悲", on:"ヒ", kun:"かな.しい", meaning:"sad", strokes:12},
        {char:"泣", on:"キュウ", kun:"な.く", meaning:"to cry", strokes:8},
        {char:"笑", on:"ショウ", kun:"わら.う", meaning:"to laugh", strokes:10},
        {char:"怒", on:"ド", kun:"おこ.る", meaning:"to get angry", strokes:9},
      ],
      vocab:[
        {jp:"感情", reading:"kanjou", meaning:"emotion", example:"感情を表に出します。", exampleReading:"Kanjou o omote ni dashimasu.", exampleMeaning:"I show my emotions."},
        {jp:"恋人", reading:"koibito", meaning:"lover, girlfriend/boyfriend", example:"恋人と出かけます。", exampleReading:"Koibito to dekakemasu.", exampleMeaning:"I'll go out with my girlfriend/boyfriend."},
        {jp:"笑う", reading:"warau", meaning:"to laugh", example:"みんなで笑いました。", exampleReading:"Minna de waraimashita.", exampleMeaning:"We all laughed together."},
        {jp:"泣く", reading:"naku", meaning:"to cry", example:"映画を見て泣きました。", exampleReading:"Eiga o mite nakimashita.", exampleMeaning:"I cried watching the movie."},
        {jp:"怒る", reading:"okoru", meaning:"to get angry", example:"先生が怒りました。", exampleReading:"Sensei ga okorimashita.", exampleMeaning:"The teacher got angry."},
        {jp:"仲良し", reading:"nakayoshi", meaning:"good friends, close", example:"二人はとても仲良しです。", exampleReading:"Futari wa totemo nakayoshi desu.", exampleMeaning:"The two of them are very close."},
        {jp:"別れる", reading:"wakareru", meaning:"to break up, part", example:"友達と駅で別れました。", exampleReading:"Tomodachi to eki de wakaremashita.", exampleMeaning:"I parted with my friend at the station."},
        {jp:"付き合う", reading:"tsukiau", meaning:"to date, keep company with", example:"二人は三年付き合っています。", exampleReading:"Futari wa sannen tsukiatte imasu.", exampleMeaning:"The two have been dating for three years."},
      ],
      grammar:[
        {title:"～くせに", pattern:"Plain form + くせに", meaning:"'Even though ~' — carries a critical or reproachful nuance.", example:"忙しいくせに手伝ってくれない。(Even though he's busy [no excuse], he won't help.)"},
        {title:"～てばかりいる", pattern:"Verb(て-form) + ばかりいる", meaning:"'Constantly/only doing ~' — often with a negative nuance.", example:"泣いてばかりいないで。(Don't just keep crying.)"},
        {title:"～ことにする", pattern:"Verb(dict/ない form) + ことにする", meaning:"Expresses a personal decision — 'decide to ~'.", example:"彼と別れることにしました。(I decided to break up with him.)"},
      ],
      reading:{
        title:"友達との関係 (Relationship with a friend)",
        passage:"最近、親友と少しけんかをしました。彼は忙しいくせに、いつも約束を守ってくれます。でも、先週は違いました。わたしは泣いてばかりいないで、直接話すことにしました。話した後、お互いの感情がよく分かって、また仲良しに戻りました。",
        translation:"Recently I had a bit of a fight with my best friend. Even though he's busy, he always keeps his promises. But last week was different. Instead of just crying, I decided to talk to him directly. After talking, we understood each other's feelings well and became good friends again.",
        questions:[
          {q:"筆者はどうすることにしましたか。", options:["泣き続ける","直接話す","無視する","別れる"], answer:1},
          {q:"話した後、二人はどうなりましたか。", options:["もっと仲が悪くなった","仲良しに戻った","何も変わらなかった","別れた"], answer:1},
        ]
      },
      listening:[{jp:"彼女、最近泣いてばかりいて心配です。", translation:"She's been crying all the time recently, and I'm worried.", question:"What is the concern?", options:["She's always laughing","She's always crying","She's always angry","She's always busy"], answer:1}],
      quiz:[
        {q:"「感情」の意味は？", options:["relationship","emotion","promise","argument"], answer:1},
        {q:"泣いて＿＿＿いないで、話しましょう。（〜し続けている、批判的）", options:["ばかり","くせに","ことにして","ように"], answer:0},
        {q:"「別れる」の意味は？", options:["to date","to break up/part","to marry","to meet"], answer:1},
        {q:"忙しい＿＿＿、手伝ってくれない。（〜のに、批判）", options:["くせに","ばかりで","ことにして","ために"], answer:0},
        {q:"「怒る」の意味は？", options:["to laugh","to get angry","to cry","to smile"], answer:1},
        {q:"彼と別れる＿＿＿しました。（決定）", options:["ことに","ばかりに","くせに","ように"], answer:0},
      ]
    },
    {
      id:"n4-l12", title:"Nature & Environment Basics",
      kanji:[
        {char:"湖", on:"コ", kun:"みずうみ", meaning:"lake", strokes:12},
        {char:"島", on:"トウ", kun:"しま", meaning:"island", strokes:10},
        {char:"岸", on:"ガン", kun:"きし", meaning:"shore, coast", strokes:8},
        {char:"波", on:"ハ", kun:"なみ", meaning:"wave", strokes:8},
        {char:"陸", on:"リク", kun:"—", meaning:"land", strokes:11},
        {char:"洋", on:"ヨウ", kun:"—", meaning:"ocean, western", strokes:9},
        {char:"森", on:"シン", kun:"もり", meaning:"forest", strokes:12},
        {char:"林", on:"リン", kun:"はやし", meaning:"woods", strokes:8},
      ],
      vocab:[
        {jp:"湖", reading:"mizuumi", meaning:"lake", example:"湖の周りを歩きます。", exampleReading:"Mizuumi no mawari o arukimasu.", exampleMeaning:"I walk around the lake."},
        {jp:"島", reading:"shima", meaning:"island", example:"小さい島に行きました。", exampleReading:"Chiisai shima ni ikimashita.", exampleMeaning:"I went to a small island."},
        {jp:"海岸", reading:"kaigan", meaning:"coast", example:"海岸を散歩します。", exampleReading:"Kaigan o sanpo shimasu.", exampleMeaning:"I take a walk along the coast."},
        {jp:"波", reading:"nami", meaning:"wave", example:"波が高いです。", exampleReading:"Nami ga takai desu.", exampleMeaning:"The waves are high."},
        {jp:"自然", reading:"shizen", meaning:"nature", example:"自然が豊かな場所です。", exampleReading:"Shizen ga yutaka na basho desu.", exampleMeaning:"It's a place rich in nature."},
        {jp:"森林", reading:"shinrin", meaning:"forest", example:"森林を保護します。", exampleReading:"Shinrin o hogo shimasu.", exampleMeaning:"We protect the forest."},
        {jp:"景色", reading:"keshiki", meaning:"scenery", example:"景色がきれいです。", exampleReading:"Keshiki ga kirei desu.", exampleMeaning:"The scenery is beautiful."},
        {jp:"保護", reading:"hogo", meaning:"protection", example:"動物を保護します。", exampleReading:"Doubutsu o hogo shimasu.", exampleMeaning:"We protect the animals."},
      ],
      grammar:[
        {title:"～おかげで", pattern:"Noun／Plain form + おかげで", meaning:"'Thanks to ~' — a positive result attributed to a cause.", example:"自然保護のおかげで、森が守られています。(Thanks to nature conservation, the forest is protected.)"},
        {title:"～まま", pattern:"Verb(た-form)／Noun+の + まま", meaning:"'Leaving something in a state, as it is'.", example:"窓を開けたまま寝てしまった。(I fell asleep leaving the window open.)"},
        {title:"～として (as ~)", pattern:"Noun + として", meaning:"'In the capacity/role of ~'.", example:"この島は観光地として有名です。(This island is famous as a tourist spot.)"},
      ],
      reading:{
        title:"美しい島 (A beautiful island)",
        passage:"この島は観光地として有名です。海岸には白い波が打ち寄せ、湖の周りには森林が広がっています。自然保護のおかげで、昔の美しい景色がそのまま残っています。窓を開けたまま眠ると、波の音が聞こえて気持ちがいいです。",
        translation:"This island is famous as a tourist spot. White waves wash up on the coast, and forest spreads around the lake. Thanks to nature conservation, the beautiful scenery of the past remains just as it was. If you sleep with the window left open, you can hear the sound of the waves, and it feels great.",
        questions:[
          {q:"この島は何として有名ですか。", options:["農業地","観光地","工業地帯","大都市"], answer:1},
          {q:"なぜ昔の景色が残っていますか。", options:["誰も来ないから","自然保護のおかげで","島が小さいから","お金がないから"], answer:1},
        ]
      },
      listening:[{jp:"窓を開けたまま寝てしまいました。", translation:"I ended up sleeping with the window left open.", question:"What happened?", options:["The window was closed while sleeping","The window was left open while sleeping","The window broke","The window was never opened"], answer:1}],
      quiz:[
        {q:"「海岸」の意味は？", options:["mountain","coast","lake","island"], answer:1},
        {q:"観光地＿＿＿有名です。（〜として）", options:["として","おかげで","まま","ように"], answer:0},
        {q:"「保護」の意味は？", options:["destruction","protection","discovery","pollution"], answer:1},
        {q:"自然保護の＿＿＿、景色が残っています。（〜による良い結果）", options:["おかげで","せいで","ために","まま"], answer:0},
        {q:"「波」の意味は？", options:["island","wave","lake","forest"], answer:1},
        {q:"窓を開けた＿＿＿寝てしまいました。（状態のまま）", options:["まま","として","おかげで","ように"], answer:0},
      ]
    },
  ]
};


/* ================= N3 — INTERMEDIATE ================= */
NIHONGO_DATA.N3 = {
  name:"N3", title:"Intermediate", color:"n3",
  tagline:"The bridge level — abstract vocabulary, nuanced grammar, natural speech.",
  hours:"450 hrs", kanjiGoal:650, vocabGoal:3750, grammarGoal:150,
  lessons:[
    {
      id:"n3-l1", title:"Cause, Effect & Influence",
      kanji:[
        {char:"影", on:"エイ", kun:"かげ", meaning:"shadow, influence", strokes:15},
        {char:"響", on:"キョウ", kun:"ひび.く", meaning:"echo, effect", strokes:20},
        {char:"原", on:"ゲン", kun:"はら", meaning:"origin, plain", strokes:10},
        {char:"因", on:"イン", kun:"よ.る", meaning:"cause", strokes:6},
        {char:"結", on:"ケツ", kun:"むす.ぶ", meaning:"tie, result", strokes:12},
        {char:"果", on:"カ", kun:"は.たす", meaning:"result, fruit", strokes:8},
        {char:"効", on:"コウ", kun:"き.く", meaning:"effect, efficacy", strokes:8},
      ],
      vocab:[
        {jp:"影響", reading:"eikyou", meaning:"influence, effect", example:"環境に影響を与える。", exampleReading:"Kankyou ni eikyou o ataeru.", exampleMeaning:"It affects the environment."},
        {jp:"原因", reading:"gen'in", meaning:"cause", example:"事故の原因を調べる。", exampleReading:"Jiko no gen'in o shiraberu.", exampleMeaning:"To investigate the cause of the accident."},
        {jp:"結果", reading:"kekka", meaning:"result", example:"試験の結果が出た。", exampleReading:"Shiken no kekka ga deta.", exampleMeaning:"The exam results came out."},
        {jp:"効果", reading:"kouka", meaning:"effect, effectiveness", example:"この薬は効果がある。", exampleReading:"Kono kusuri wa kouka ga aru.", exampleMeaning:"This medicine is effective."},
        {jp:"関係", reading:"kankei", meaning:"relationship, connection", example:"二つの事件は関係がある。", exampleReading:"Futatsu no jiken wa kankei ga aru.", exampleMeaning:"The two incidents are related."},
        {jp:"改善", reading:"kaizen", meaning:"improvement", example:"サービスを改善します。", exampleReading:"Saabisu o kaizen shimasu.", exampleMeaning:"We will improve the service."},
        {jp:"悪化", reading:"akka", meaning:"worsening", example:"病状が悪化した。", exampleReading:"Byoujou ga akka shita.", exampleMeaning:"The condition worsened."},
      ],
      grammar:[
        {title:"～によって", pattern:"Noun + によって", meaning:"'By means of / due to ~' — indicates cause, method, or the agent of a passive.", example:"台風によって電車が止まった。(The trains stopped due to the typhoon.)"},
        {title:"～に伴って", pattern:"Noun/Verb(dict) + に伴って", meaning:"'Along with, as ~ progresses' — a change accompanying another.", example:"人口増加に伴って住宅問題が起きた。(Housing problems arose along with population growth.)"},
        {title:"～せいで／おかげで", pattern:"Noun/Plain form + せいで(negative)／おかげで(positive)", meaning:"Attributes a result to a cause — blame (せいで) or credit (おかげで).", example:"雨のせいで試合が中止になった。(The match was canceled because of the rain.)"},
      ],
      reading:{
        title:"睡眠不足の影響 (The effects of lack of sleep)",
        passage:"最近の研究によって、睡眠不足が健康に大きな影響を与えることが分かった。原因は仕事のストレスやスマートフォンの使いすぎだと言われている。睡眠時間が短くなるに伴って、集中力の低下や体調の悪化が見られるようになる。専門家は、生活習慣を改善することで、この問題を防げると述べている。",
        translation:"Recent research has revealed that lack of sleep has a major effect on health. It's said the causes are work stress and overuse of smartphones. As sleep time decreases, a decline in concentration and worsening physical condition begin to appear. Experts state that improving lifestyle habits can prevent this problem.",
        questions:[
          {q:"睡眠不足の原因として挙げられているのは何か。", options:["運動不足","仕事のストレスとスマホの使いすぎ","食生活の乱れ","気候の変化"], answer:1},
          {q:"専門家は何が問題を防ぐと言っているか。", options:["薬を飲むこと","生活習慣の改善","仕事を辞めること","スマホを買い替えること"], answer:1},
        ]
      },
      listening:[{jp:"台風によって、明日の電車は止まる可能性があります。", translation:"Due to the typhoon, tomorrow's trains may stop running.", question:"What might happen tomorrow?", options:["Trains may stop","Schools will close","Flights will be added","Nothing unusual"], answer:0}],
      quiz:[
        {q:"「影響」の意味は？", options:["cause","influence/effect","result","relationship"], answer:1},
        {q:"台風＿＿＿電車が止まった。（〜のせいで／手段） に入るのは？", options:["によって","に伴って","おかげで","として"], answer:0},
        {q:"「悪化」の反対語に近いのは？", options:["改善","効果","原因","結果"], answer:0},
        {q:"雨の＿＿＿試合が中止になった。（マイナスの原因） に入るのは？", options:["おかげで","せいで","ように","として"], answer:1},
        {q:"「結果」の意味は？", options:["cause","result","effect","relation"], answer:1},
        {q:"人口増加に＿＿＿住宅問題が起きた。（〜につれて） に入るのは？", options:["伴って","よって","対して","関して"], answer:0},
      ]
    },
    {
      id:"n3-l2", title:"Society & Modern Issues",
      kanji:[
        {char:"環", on:"カン", kun:"わ", meaning:"ring, surround", strokes:17},
        {char:"境", on:"キョウ", kun:"さかい", meaning:"boundary, environment", strokes:14},
        {char:"複", on:"フク", kun:"—", meaning:"duplicate, complex", strokes:14},
        {char:"雑", on:"ザツ", kun:"—", meaning:"miscellaneous", strokes:14},
        {char:"減", on:"ゲン", kun:"へ.る", meaning:"decrease", strokes:12},
        {char:"増", on:"ゾウ", kun:"ふ.える", meaning:"increase", strokes:14},
        {char:"制", on:"セイ", kun:"—", meaning:"system, control", strokes:8},
      ],
      vocab:[
        {jp:"環境", reading:"kankyou", meaning:"environment", example:"地球環境を守る。", exampleReading:"Chikyuu kankyou o mamoru.", exampleMeaning:"To protect the global environment."},
        {jp:"複雑", reading:"fukuzatsu", meaning:"complicated", example:"手続きが複雑です。", exampleReading:"Tetsuzuki ga fukuzatsu desu.", exampleMeaning:"The procedure is complicated."},
        {jp:"増加", reading:"zouka", meaning:"increase", example:"人口が増加している。", exampleReading:"Jinkou ga zouka shite iru.", exampleMeaning:"The population is increasing."},
        {jp:"減少", reading:"genshou", meaning:"decrease", example:"出生率が減少している。", exampleReading:"Shusshouritsu ga genshou shite iru.", exampleMeaning:"The birth rate is decreasing."},
        {jp:"高齢化", reading:"koureika", meaning:"aging (of a population)", example:"日本は高齢化が進んでいる。", exampleReading:"Nihon wa koureika ga susunde iru.", exampleMeaning:"Aging is progressing in Japan."},
        {jp:"制度", reading:"seido", meaning:"system, institution", example:"新しい制度が始まった。", exampleReading:"Atarashii seido ga hajimatta.", exampleMeaning:"A new system began."},
        {jp:"格差", reading:"kakusa", meaning:"gap, disparity", example:"経済格差が広がっている。", exampleReading:"Keizai kakusa ga hirogatte iru.", exampleMeaning:"The economic gap is widening."},
      ],
      grammar:[
        {title:"～につれて", pattern:"Verb(dict form)/Noun + につれて", meaning:"'As ~ progresses' — describes a gradual, parallel change.", example:"年を取るにつれて、体力が落ちる。(As one ages, physical strength declines.)"},
        {title:"～一方で", pattern:"Plain form + 一方で", meaning:"'On the other hand' — contrasts two aspects of the same topic.", example:"便利になる一方で、環境問題も増えている。(While it becomes more convenient, environmental problems are also increasing.)"},
        {title:"～に対して", pattern:"Noun + に対して", meaning:"'Towards, in response to, in contrast to' ~.", example:"この制度に対して反対意見も多い。(There is also a lot of opposition to this system.)"},
      ],
      reading:{
        title:"高齢化社会の課題 (Challenges of an aging society)",
        passage:"日本では高齢化が進むにつれて、社会保障制度の負担が増加している。若者の人口が減少する一方で、高齢者の数は増え続けている。この問題に対して、政府はさまざまな政策を検討しているが、複雑な事情が絡み合っており、簡単には解決できない。",
        translation:"In Japan, as aging progresses, the burden on the social security system is increasing. While the young population decreases, the number of elderly people continues to increase. In response to this problem, the government is considering various policies, but complicated circumstances are intertwined, so it can't be easily solved.",
        questions:[
          {q:"日本で増加しているのは何か。", options:["若者の人口","高齢者の数","出生率","経済格差だけ"], answer:1},
          {q:"政府はこの問題に対してどうしているか。", options:["何もしていない","政策を検討している","制度を廃止した","若者に任せている"], answer:1},
        ]
      },
      listening:[{jp:"高齢化につれて、医療費の負担が増加しています。", translation:"As the population ages, the burden of medical expenses is increasing.", question:"What is increasing?", options:["The birth rate","Medical expense burden","The young population","Housing costs"], answer:1}],
      quiz:[
        {q:"「増加」の反対語は？", options:["減少","複雑","環境","制度"], answer:0},
        {q:"年を取る＿＿＿、体力が落ちる。（〜と共に） に入るのは？", options:["につれて","一方で","に対して","によって"], answer:0},
        {q:"「高齢化」の意味は？", options:["population growth","aging of population","urbanization","industrialization"], answer:1},
        {q:"便利になる＿＿＿、問題も増えている。（対比） に入るのは？", options:["につれて","一方で","として","ように"], answer:1},
        {q:"「格差」の意味は？", options:["system","gap/disparity","environment","increase"], answer:1},
        {q:"この制度＿＿＿反対意見も多い。 に入るのは？", options:["に対して","によって","につれて","にとって"], answer:0},
      ]
    },
    {
      id:"n3-l3", title:"Emotions & Personal Growth",
      kanji:[
        {char:"我", on:"ガ", kun:"われ", meaning:"self, I", strokes:7},
        {char:"慢", on:"マン", kun:"—", meaning:"pride, laziness, endure", strokes:14},
        {char:"努", on:"ド", kun:"つと.める", meaning:"to endeavor", strokes:7},
        {char:"力", on:"リョク", kun:"ちから", meaning:"power, effort", strokes:2},
        {char:"信", on:"シン", kun:"—", meaning:"trust, believe", strokes:9},
        {char:"頼", on:"ライ", kun:"たよ.る", meaning:"to rely on", strokes:16},
        {char:"悩", on:"ノウ", kun:"なや.む", meaning:"to worry, be troubled", strokes:10},
      ],
      vocab:[
        {jp:"我慢", reading:"gaman", meaning:"patience, endurance", example:"もう少し我慢してください。", exampleReading:"Mou sukoshi gaman shite kudasai.", exampleMeaning:"Please be patient a bit longer."},
        {jp:"努力", reading:"doryoku", meaning:"effort", example:"努力すれば夢が叶う。", exampleReading:"Doryoku sureba yume ga kanau.", exampleMeaning:"If you make an effort, your dream will come true."},
        {jp:"信頼", reading:"shinrai", meaning:"trust", example:"彼は信頼できる人だ。", exampleReading:"Kare wa shinrai dekiru hito da.", exampleMeaning:"He is a trustworthy person."},
        {jp:"悩む", reading:"nayamu", meaning:"to worry, be troubled", example:"進路について悩んでいる。", exampleReading:"Shinro ni tsuite nayande iru.", exampleMeaning:"I'm troubled about my future path."},
        {jp:"成長", reading:"seichou", meaning:"growth", example:"この一年で大きく成長した。", exampleReading:"Kono ichinen de ookiku seichou shita.", exampleMeaning:"I grew a lot this past year."},
        {jp:"自信", reading:"jishin", meaning:"self-confidence", example:"自信を持ってください。", exampleReading:"Jishin o motte kudasai.", exampleMeaning:"Please have confidence."},
        {jp:"諦める", reading:"akirameru", meaning:"to give up", example:"最後まで諦めません。", exampleReading:"Saigo made akiramemasen.", exampleMeaning:"I won't give up until the end."},
      ],
      grammar:[
        {title:"～わけではない", pattern:"Plain form + わけではない", meaning:"Partial negation — 'it's not that ~'.", example:"嫌いなわけではありません。(It's not that I hate it.)"},
        {title:"～ないこともない", pattern:"Verb(ない-form) + こともない", meaning:"Double negative for a soft possibility — 'it's not that I can't/won't ~'.", example:"手伝えないこともないです。(It's not that I can't help.)"},
        {title:"～ばこそ", pattern:"Verb(ば-form) + こそ", meaning:"'Precisely because ~' — emphasizes a reason (literary/formal).", example:"努力すればこそ、成長できる。(It's precisely because you make an effort that you can grow.)"},
      ],
      reading:{
        title:"自信を持つこと (Having confidence)",
        passage:"自分に自信がないわけではないが、新しいことに挑戦するときはいつも悩んでしまう。失敗を恐れて諦めそうになることもあるが、努力すればこそ成長できると信じている。周りの人を信頼して、少しずつ我慢しながら前に進んでいきたい。",
        translation:"It's not that I have no confidence in myself, but I always end up worrying when trying something new. There are times I almost give up out of fear of failure, but I believe that it is precisely because you make an effort that you can grow. I want to trust the people around me and move forward little by little with patience.",
        questions:[
          {q:"筆者は新しいことに挑戦するとき、どうなるか。", options:["自信満々になる","悩んでしまう","すぐ諦める","何も感じない"], answer:1},
          {q:"筆者は何を信じているか。", options:["失敗は怖くない","努力すれば成長できる","諦めることが大切","一人でやるべき"], answer:1},
        ]
      },
      listening:[{jp:"自信がないわけではないんですが、まだ少し不安です。", translation:"It's not that I have no confidence, but I'm still a bit anxious.", question:"How does the speaker feel?", options:["Completely confident","Not confident at all but a bit anxious","Somewhat confident but still a bit anxious","Angry"], answer:2}],
      quiz:[
        {q:"「努力」の意味は？", options:["confidence","effort","trust","worry"], answer:1},
        {q:"嫌いな＿＿＿ではありません。（部分否定） に入るのは？", options:["わけ","こと","もの","はず"], answer:0},
        {q:"「諦める」の意味は？", options:["to try","to give up","to worry","to trust"], answer:1},
        {q:"手伝えない＿＿＿もないです。（二重否定） に入るのは？", options:["こと","わけ","もの","ところ"], answer:0},
        {q:"「信頼」の意味は？", options:["worry","trust","effort","growth"], answer:1},
        {q:"「悩む」の意味は？", options:["to relax","to worry/be troubled","to succeed","to rest"], answer:1},
      ]
    },
    {
      id:"n3-l4", title:"Business & Workplace Communication",
      kanji:[
        {char:"依", on:"イ", kun:"—", meaning:"depend on", strokes:8},
        {char:"頼", on:"ライ", kun:"たの.む", meaning:"to request", strokes:16},
        {char:"担", on:"タン", kun:"にな.う", meaning:"to bear, shoulder", strokes:8},
        {char:"当", on:"トウ", kun:"あ.たる", meaning:"to hit, appropriate", strokes:6},
        {char:"提", on:"テイ", kun:"さ.げる", meaning:"to present, propose", strokes:12},
        {char:"案", on:"アン", kun:"—", meaning:"proposal, plan", strokes:10},
        {char:"報", on:"ホウ", kun:"むく.いる", meaning:"report, reward", strokes:12},
      ],
      vocab:[
        {jp:"依頼", reading:"irai", meaning:"request (formal)", example:"取引先から依頼があった。", exampleReading:"Torihikisaki kara irai ga atta.", exampleMeaning:"There was a request from the client."},
        {jp:"担当", reading:"tantou", meaning:"in charge (of)", example:"この件は私が担当します。", exampleReading:"Kono ken wa watashi ga tantou shimasu.", exampleMeaning:"I'll be in charge of this matter."},
        {jp:"提案", reading:"teian", meaning:"proposal", example:"新しい提案をします。", exampleReading:"Atarashii teian o shimasu.", exampleMeaning:"I'll make a new proposal."},
        {jp:"報告", reading:"houkoku", meaning:"report", example:"進捗を報告してください。", exampleReading:"Shinchoku o houkoku shite kudasai.", exampleMeaning:"Please report the progress."},
        {jp:"打ち合わせ", reading:"uchiawase", meaning:"business meeting", example:"明日打ち合わせがあります。", exampleReading:"Ashita uchiawase ga arimasu.", exampleMeaning:"There's a meeting tomorrow."},
        {jp:"取引先", reading:"torihikisaki", meaning:"business partner, client", example:"取引先を訪問します。", exampleReading:"Torihikisaki o houmon shimasu.", exampleMeaning:"I'll visit the client."},
        {jp:"納期", reading:"nouki", meaning:"delivery deadline", example:"納期を守ってください。", exampleReading:"Nouki o mamotte kudasai.", exampleMeaning:"Please meet the deadline."},
      ],
      grammar:[
        {title:"～ていただけますか", pattern:"Verb(て-form) + いただけますか", meaning:"A very polite way to make a request.", example:"資料を送っていただけますか。(Could you please send me the materials?)"},
        {title:"～させていただく", pattern:"Verb(causative-て) + いただく", meaning:"Humble expression for asking permission to do something for one's own benefit.", example:"来週休みを取らせていただきます。(I will [humbly] take a day off next week.)"},
        {title:"～次第", pattern:"Verb(ます-stem)／Noun + 次第", meaning:"'As soon as ~' or 'depending on ~'.", example:"届き次第、連絡します。(I'll contact you as soon as it arrives.)"},
      ],
      reading:{
        title:"取引先への連絡 (Contacting a client)",
        passage:"取引先から新しい提案について依頼をいただきました。この件は私が担当させていただきます。資料が届き次第、詳しい報告をいたします。納期については、来週の打ち合わせで確認していただけますか。",
        translation:"We received a request from the client regarding a new proposal. I will be in charge of this matter. As soon as the materials arrive, I will give a detailed report. Regarding the delivery deadline, could you please confirm it at next week's meeting?",
        questions:[
          {q:"誰がこの件を担当しますか。", options:["取引先","上司","私","部下"], answer:2},
          {q:"報告はいつしますか。", options:["今すぐ","資料が届き次第","来月","打ち合わせの後"], answer:1},
        ]
      },
      listening:[{jp:"資料が届き次第、ご連絡いたします。", translation:"I will contact you as soon as the materials arrive.", question:"When will the speaker make contact?", options:["Right now","As soon as materials arrive","Next week","Never"], answer:1}],
      quiz:[
        {q:"「依頼」の意味は？", options:["report","request (formal)","proposal","meeting"], answer:1},
        {q:"資料を送って＿＿＿ますか。（丁寧な依頼） に入るのは？", options:["いただけ","くださり","もらい","あげ"], answer:0},
        {q:"「担当」の意味は？", options:["client","in charge of","deadline","proposal"], answer:1},
        {q:"届き＿＿＿、連絡します。（〜たらすぐ） に入るのは？", options:["次第","たびに","ながら","ように"], answer:0},
        {q:"「報告」の意味は？", options:["proposal","report","request","deadline"], answer:1},
        {q:"来週休みを取ら＿＿＿いただきます。（謙譲） に入るのは？", options:["せて","れて","させられて","して"], answer:0},
      ]
    },
    {
      id:"n3-l5", title:"Media, News & Opinions",
      kanji:[
        {char:"報", on:"ホウ", kun:"—", meaning:"report, news", strokes:12},
        {char:"道", on:"ドウ", kun:"みち", meaning:"road, way", strokes:12},
        {char:"批", on:"ヒ", kun:"—", meaning:"criticize", strokes:7},
        {char:"判", on:"ハン", kun:"—", meaning:"judge, stamp", strokes:7},
        {char:"評", on:"ヒョウ", kun:"—", meaning:"criticism, evaluation", strokes:12},
        {char:"論", on:"ロン", kun:"—", meaning:"theory, discussion", strokes:15},
        {char:"意", on:"イ", kun:"—", meaning:"idea, will", strokes:13},
      ],
      vocab:[
        {jp:"報道", reading:"houdou", meaning:"news report, coverage", example:"事件が大きく報道された。", exampleReading:"Jiken ga ookiku houdou sareta.", exampleMeaning:"The incident was widely reported."},
        {jp:"批判", reading:"hihan", meaning:"criticism", example:"その意見は批判を受けた。", exampleReading:"Sono iken wa hihan o uketa.", exampleMeaning:"That opinion received criticism."},
        {jp:"評価", reading:"hyouka", meaning:"evaluation", example:"彼の仕事は高く評価されている。", exampleReading:"Kare no shigoto wa takaku hyouka sarete iru.", exampleMeaning:"His work is highly evaluated."},
        {jp:"議論", reading:"giron", meaning:"discussion, debate", example:"活発な議論が行われた。", exampleReading:"Kappatsuna giron ga okonawareta.", exampleMeaning:"An active discussion took place."},
        {jp:"意見", reading:"iken", meaning:"opinion", example:"様々な意見がある。", exampleReading:"Samazamana iken ga aru.", exampleMeaning:"There are various opinions."},
        {jp:"賛成", reading:"sansei", meaning:"agreement, approval", example:"その案に賛成です。", exampleReading:"Sono an ni sansei desu.", exampleMeaning:"I agree with that proposal."},
        {jp:"反対", reading:"hantai", meaning:"opposition, disagreement", example:"多くの人が反対している。", exampleReading:"Ooku no hito ga hantai shite iru.", exampleMeaning:"Many people are opposed."},
      ],
      grammar:[
        {title:"～をめぐって", pattern:"Noun + をめぐって", meaning:"'Concerning, over (a dispute about) ~'.", example:"新しい法律をめぐって議論が続いている。(The debate continues over the new law.)"},
        {title:"～に基づいて", pattern:"Noun + に基づいて", meaning:"'Based on ~'.", example:"データに基づいて判断する。(To judge based on data.)"},
        {title:"～と言われている", pattern:"Sentence(plain) + と言われている", meaning:"'It is said that ~' — reporting a widely-held view.", example:"この方法が効果的だと言われている。(This method is said to be effective.)"},
      ],
      reading:{
        title:"新しい法律をめぐる議論 (Debate over a new law)",
        passage:"新しい環境保護法をめぐって、国内で活発な議論が続いている。この法律に賛成する人々は、データに基づいて温暖化対策が急務だと主張している。一方、反対する人々は、経済への影響が大きすぎると批判している。メディアの報道の仕方によって、世論も大きく変わると言われている。",
        translation:"An active debate continues within the country over the new environmental protection law. People who support this law argue, based on data, that measures against global warming are urgently needed. On the other hand, opponents criticize that the impact on the economy is too large. It is said that public opinion also changes greatly depending on how the media reports it.",
        questions:[
          {q:"賛成派は何に基づいて主張しているか。", options:["感情","データ","伝統","噂"], answer:1},
          {q:"反対派は何を批判しているか。", options:["法律の名前","経済への影響","メディアの報道","データの量"], answer:1},
        ]
      },
      listening:[{jp:"この問題をめぐって、専門家の意見が分かれています。", translation:"Experts' opinions are divided over this issue.", question:"What is the situation among experts?", options:["They all agree","Their opinions are divided","They refuse to comment","They ignore the issue"], answer:1}],
      quiz:[
        {q:"「批判」の意味は？", options:["praise","criticism","report","agreement"], answer:1},
        {q:"新しい法律＿＿＿議論が続いている。 に入るのは？", options:["をめぐって","に基づいて","によって","に対して"], answer:0},
        {q:"「賛成」の反対語は？", options:["批判","反対","評価","議論"], answer:1},
        {q:"データ＿＿＿判断する。（〜を根拠に） に入るのは？", options:["に基づいて","をめぐって","において","にとって"], answer:0},
        {q:"「評価」の意味は？", options:["opinion","evaluation","debate","report"], answer:1},
        {q:"この方法が効果的だ＿＿＿言われている。 に入るのは？", options:["と","を","に","が"], answer:0},
      ]
    },
    {
      id:"n3-l6", title:"Health, Body & Medicine",
      kanji:[
        {char:"症", on:"ショウ", kun:"—", meaning:"symptom", strokes:10},
        {char:"状", on:"ジョウ", kun:"—", meaning:"condition, state", strokes:7},
        {char:"薬", on:"ヤク", kun:"くすり", meaning:"medicine", strokes:16},
        {char:"治", on:"ジ・チ", kun:"なお.る", meaning:"to cure, govern", strokes:8},
        {char:"検", on:"ケン", kun:"—", meaning:"inspect, examine", strokes:12},
        {char:"査", on:"サ", kun:"—", meaning:"investigate", strokes:9},
        {char:"防", on:"ボウ", kun:"ふせ.ぐ", meaning:"to prevent, defend", strokes:7},
      ],
      vocab:[
        {jp:"症状", reading:"shoujou", meaning:"symptom", example:"風邪の症状が出ている。", exampleReading:"Kaze no shoujou ga dete iru.", exampleMeaning:"Cold symptoms are showing."},
        {jp:"治療", reading:"chiryou", meaning:"treatment (medical)", example:"早めの治療が大切だ。", exampleReading:"Hayame no chiryou ga taisetsu da.", exampleMeaning:"Early treatment is important."},
        {jp:"検査", reading:"kensa", meaning:"examination, test", example:"健康診断で検査を受けた。", exampleReading:"Kenkou shindan de kensa o uketa.", exampleMeaning:"I had a checkup examination."},
        {jp:"予防", reading:"yobou", meaning:"prevention", example:"病気の予防に努める。", exampleReading:"Byouki no yobou ni tsutomeru.", exampleMeaning:"To work on preventing illness."},
        {jp:"回復", reading:"kaifuku", meaning:"recovery", example:"体力が回復してきた。", exampleReading:"Tairyoku ga kaifuku shite kita.", exampleMeaning:"My physical strength has been recovering."},
        {jp:"栄養", reading:"eiyou", meaning:"nutrition", example:"栄養のバランスを考える。", exampleReading:"Eiyou no baransu o kangaeru.", exampleMeaning:"To think about nutritional balance."},
        {jp:"体力", reading:"tairyoku", meaning:"physical strength", example:"運動して体力をつける。", exampleReading:"Undou shite tairyoku o tsukeru.", exampleMeaning:"To build physical strength by exercising."},
      ],
      grammar:[
        {title:"～おそれがある", pattern:"Verb(dict form)／Noun + おそれがある", meaning:"'There is a risk/danger that ~' — formal, often used in warnings.", example:"症状が悪化するおそれがある。(There is a risk that symptoms will worsen.)"},
        {title:"～ようにする", pattern:"Verb(dict/ない form) + ようにする", meaning:"'Make an effort/take care to (not) do ~' habitually.", example:"毎日野菜を食べるようにしています。(I make sure to eat vegetables every day.)"},
        {title:"～に応じて", pattern:"Noun + に応じて", meaning:"'According to, in response to ~'.", example:"症状に応じて薬を変える。(Change the medicine according to the symptoms.)"},
      ],
      reading:{
        title:"風邪の予防 (Preventing colds)",
        passage:"冬になると風邪をひく人が増える。症状がひどくなるおそれがあるため、早めに検査を受けたほうがいい。予防のためには、栄養のバランスを考えて食事をするようにし、十分な睡眠を取ることが大切だ。症状に応じて、無理をせず休むことも回復への近道だ。",
        translation:"When winter comes, the number of people catching colds increases. Since there's a risk symptoms could worsen, it's better to get examined early. For prevention, it's important to eat while considering nutritional balance and get enough sleep. Depending on the symptoms, resting without overdoing it is also a shortcut to recovery.",
        questions:[
          {q:"症状がひどくなる前に何をしたほうがいいか。", options:["薬を飲む","早めに検査を受ける","運動する","旅行する"], answer:1},
          {q:"予防のために大切なことは何か。", options:["栄養バランスと十分な睡眠","毎日運動すること","病院に行くこと","薬を飲み続けること"], answer:0},
        ]
      },
      listening:[{jp:"無理をすると症状が悪化するおそれがありますよ。", translation:"If you push yourself too hard, there's a risk the symptoms will get worse.", question:"What is the warning about?", options:["Working too much","Symptoms worsening from overexertion","Missing an appointment","Eating too much"], answer:1}],
      quiz:[
        {q:"「症状」の意味は？", options:["treatment","symptom","recovery","prevention"], answer:1},
        {q:"症状が悪化する＿＿＿がある。（危険性） に入るのは？", options:["おそれ","つもり","はず","こと"], answer:0},
        {q:"「予防」の意味は？", options:["treatment","prevention","recovery","examination"], answer:1},
        {q:"毎日野菜を食べる＿＿＿しています。（努力・習慣） に入るのは？", options:["ようにして","ことにして","つもりで","わけで"], answer:0},
        {q:"「回復」の意味は？", options:["worsening","recovery","prevention","examination"], answer:1},
        {q:"症状＿＿＿薬を変える。（〜によって対応） に入るのは？", options:["に応じて","によって","に対して","にとって"], answer:0},
      ]
    },
    {
      id:"n3-l7", title:"Technology & Modern Life",
      kanji:[
        {char:"技", on:"ギ", kun:"わざ", meaning:"skill, technique", strokes:7},
        {char:"術", on:"ジュツ", kun:"—", meaning:"art, technique", strokes:11},
        {char:"進", on:"シン", kun:"すす.む", meaning:"to advance", strokes:11},
        {char:"歩", on:"ホ", kun:"ある.く", meaning:"to walk, step", strokes:8},
        {char:"普", on:"フ", kun:"—", meaning:"universal, spread", strokes:12},
        {char:"及", on:"キュウ", kun:"およ.ぶ", meaning:"to reach, extend", strokes:3},
        {char:"依", on:"イ", kun:"—", meaning:"depend", strokes:8},
      ],
      vocab:[
        {jp:"技術", reading:"gijutsu", meaning:"technology, technique", example:"新しい技術を開発する。", exampleReading:"Atarashii gijutsu o kaihatsu suru.", exampleMeaning:"To develop new technology."},
        {jp:"進歩", reading:"shinpo", meaning:"progress", example:"科学は日々進歩している。", exampleReading:"Kagaku wa hibi shinpo shite iru.", exampleMeaning:"Science is progressing daily."},
        {jp:"普及", reading:"fukyuu", meaning:"widespread use, popularization", example:"スマホが普及した。", exampleReading:"Sumaho ga fukyuu shita.", exampleMeaning:"Smartphones became widespread."},
        {jp:"依存", reading:"izon", meaning:"dependence", example:"スマホ依存が問題になっている。", exampleReading:"Sumaho izon ga mondai ni natte iru.", exampleMeaning:"Smartphone dependence has become a problem."},
        {jp:"人工知能", reading:"jinkou chinou", meaning:"artificial intelligence", example:"人工知能が発展している。", exampleReading:"Jinkou chinou ga hatten shite iru.", exampleMeaning:"AI is developing."},
        {jp:"便利さ", reading:"benrisa", meaning:"convenience (noun form)", example:"便利さの裏に危険がある。", exampleReading:"Benrisa no ura ni kiken ga aru.", exampleMeaning:"There's danger behind convenience."},
        {jp:"情報", reading:"jouhou", meaning:"information", example:"情報を集める。", exampleReading:"Jouhou o atsumeru.", exampleMeaning:"To gather information."},
      ],
      grammar:[
        {title:"～につれ (formal variant)", pattern:"Verb(dict form) + につれ", meaning:"A slightly more literary form of につれて — 'as ~'.", example:"技術が進歩するにつれ、生活も変化する。(As technology progresses, life also changes.)"},
        {title:"～かねない", pattern:"Verb(ます-stem) + かねない", meaning:"'Might (unfortunately) result in ~' — a negative possibility.", example:"スマホ依存は健康問題になりかねない。(Smartphone dependence could turn into a health problem.)"},
        {title:"～をきっかけに", pattern:"Noun + をきっかけに", meaning:"'Taking ~ as an opportunity/trigger'.", example:"この事件をきっかけに規制が強化された。(Regulations were strengthened, triggered by this incident.)"},
      ],
      reading:{
        title:"技術の進歩と依存 (Technological progress and dependence)",
        passage:"技術が進歩するにつれ、私たちの生活はますます便利になった。スマートフォンの普及をきっかけに、いつでもどこでも情報にアクセスできるようになった。しかし、便利さの裏には依存という問題も潜んでいる。使いすぎれば、健康問題になりかねない。",
        translation:"As technology progresses, our lives have become increasingly convenient. Triggered by the spread of smartphones, we've become able to access information anytime, anywhere. However, behind this convenience lies the problem of dependence. If overused, it could become a health problem.",
        questions:[
          {q:"何をきっかけに情報にアクセスしやすくなったか。", options:["インターネットの発明","スマートフォンの普及","AIの開発","テレビの普及"], answer:1},
          {q:"便利さの裏に潜む問題は何か。", options:["価格の上昇","依存","進歩の遅れ","情報不足"], answer:1},
        ]
      },
      listening:[{jp:"スマホの使いすぎは健康問題になりかねません。", translation:"Overusing smartphones could turn into a health problem.", question:"What is the concern?", options:["Smartphones are too expensive","Overuse could cause health problems","Smartphones are hard to use","There aren't enough smartphones"], answer:1}],
      quiz:[
        {q:"「技術」の意味は？", options:["information","technology/technique","dependence","progress"], answer:1},
        {q:"技術が進歩する＿＿＿、生活も変わる。（〜につれて） に入るのは？", options:["につれ","かねない","をきっかけに","によって"], answer:0},
        {q:"「普及」の意味は？", options:["decrease","widespread use","dependence","invention"], answer:1},
        {q:"使いすぎれば健康問題になり＿＿＿。（悪い可能性） に入るのは？", options:["かねない","がち","っぽい","気味だ"], answer:0},
        {q:"「依存」の意味は？", options:["dependence","progress","information","technology"], answer:0},
        {q:"この事件＿＿＿規制が強化された。（きっかけ） に入るのは？", options:["をきっかけに","につれて","に応じて","のもとで"], answer:0},
      ]
    },
    {
      id:"n3-l8", title:"Culture, Tradition & Values",
      kanji:[
        {char:"伝", on:"デン", kun:"つた.わる", meaning:"to transmit, tradition", strokes:6},
        {char:"統", on:"トウ", kun:"—", meaning:"lineage, tradition(伝統)", strokes:12},
        {char:"習", on:"シュウ", kun:"なら.う", meaning:"custom, learn", strokes:11},
        {char:"慣", on:"カン", kun:"な.れる", meaning:"to get used to, custom", strokes:14},
        {char:"価", on:"カ", kun:"あたい", meaning:"value, price", strokes:8},
        {char:"値", on:"チ", kun:"ね", meaning:"value, price", strokes:10},
        {char:"観", on:"カン", kun:"—", meaning:"view, outlook", strokes:18},
      ],
      vocab:[
        {jp:"伝統", reading:"dentou", meaning:"tradition", example:"伝統を大切にする。", exampleReading:"Dentou o taisetsu ni suru.", exampleMeaning:"To value tradition."},
        {jp:"習慣", reading:"shuukan", meaning:"custom, habit", example:"日本の習慣を学ぶ。", exampleReading:"Nihon no shuukan o manabu.", exampleMeaning:"To learn Japanese customs."},
        {jp:"価値観", reading:"kachikan", meaning:"values, sense of values", example:"人によって価値観が違う。", exampleReading:"Hito ni yotte kachikan ga chigau.", exampleMeaning:"Values differ from person to person."},
        {jp:"世代", reading:"sedai", meaning:"generation", example:"世代によって考え方が違う。", exampleReading:"Sedai ni yotte kangaekata ga chigau.", exampleMeaning:"Ways of thinking differ by generation."},
        {jp:"文化財", reading:"bunkazai", meaning:"cultural asset/property", example:"この寺は文化財に指定されている。", exampleReading:"Kono tera wa bunkazai ni shitei sarete iru.", exampleMeaning:"This temple is designated a cultural asset."},
        {jp:"継承", reading:"keishou", meaning:"succession, inheritance (of tradition)", example:"技術を次の世代に継承する。", exampleReading:"Gijutsu o tsugi no sedai ni keishou suru.", exampleMeaning:"To pass on the technique to the next generation."},
        {jp:"多様性", reading:"tayousei", meaning:"diversity", example:"文化の多様性を尊重する。", exampleReading:"Bunka no tayousei o sonchou suru.", exampleMeaning:"To respect cultural diversity."},
      ],
      grammar:[
        {title:"～によって異なる／違う", pattern:"Noun + によって異なる／違う", meaning:"'Differs depending on ~'.", example:"価値観は世代によって異なる。(Values differ by generation.)"},
        {title:"～上で (in the process of)", pattern:"Verb(dict/た form)／Noun + の上で", meaning:"'In the process of / from the standpoint of ~'.", example:"伝統を継承する上で、若者の理解が欠かせない。(In order to pass on tradition, young people's understanding is essential.)"},
        {title:"～に加えて", pattern:"Noun + に加えて", meaning:"'In addition to ~'.", example:"伝統行事に加えて、新しい文化も生まれている。(In addition to traditional events, new culture is also being born.)"},
      ],
      reading:{
        title:"伝統と多様性 (Tradition and diversity)",
        passage:"日本の伝統文化は世代によって受け止め方が異なる。年配の人々は習慣を大切にする一方、若い世代は新しい価値観を持つことが多い。伝統を継承する上で、両方の世代の理解が欠かせない。伝統行事に加えて、多様性を尊重する新しい文化も少しずつ生まれている。",
        translation:"How Japan's traditional culture is received differs by generation. While older people value customs, the younger generation often has new values. In order to pass on tradition, understanding from both generations is essential. In addition to traditional events, new culture that respects diversity is also gradually being born.",
        questions:[
          {q:"伝統の受け止め方は何によって異なるか。", options:["地域","世代","職業","性別"], answer:1},
          {q:"伝統を継承する上で欠かせないことは何か。", options:["お金","両方の世代の理解","新しい技術","法律の改正"], answer:1},
        ]
      },
      listening:[{jp:"価値観は世代によって異なりますね。", translation:"Values really do differ by generation, don't they.", question:"What is the speaker commenting on?", options:["Prices differing by region","Values differing by generation","Weather differing by season","Food differing by country"], answer:1}],
      quiz:[
        {q:"「伝統」の意味は？", options:["tradition","habit","value","generation"], answer:0},
        {q:"価値観は世代＿＿＿異なる。 に入るのは？", options:["によって","に対して","について","にとって"], answer:0},
        {q:"「多様性」の意味は？", options:["tradition","diversity","habit","succession"], answer:1},
        {q:"伝統を継承する＿＿＿、理解が欠かせない。（〜の過程で） に入るのは？", options:["上で","おかげで","せいで","ことで"], answer:0},
        {q:"「習慣」の意味は？", options:["value","custom/habit","tradition","generation"], answer:1},
        {q:"伝統行事＿＿＿、新しい文化も生まれている。（〜だけでなく） に入るのは？", options:["に加えて","によって","に対して","につれて"], answer:0},
      ]
    },
    {
      id:"n3-l9", title:"Law & Justice",
      kanji:[
        {char:"法", on:"ホウ", kun:"—", meaning:"law", strokes:8},
        {char:"律", on:"リツ", kun:"—", meaning:"law, rhythm", strokes:9},
        {char:"罪", on:"ザイ", kun:"つみ", meaning:"crime, sin", strokes:13},
        {char:"犯", on:"ハン", kun:"おか.す", meaning:"to commit (a crime)", strokes:5},
        {char:"裁", on:"サイ", kun:"さば.く", meaning:"to judge", strokes:12},
        {char:"判", on:"ハン", kun:"—", meaning:"judge, stamp", strokes:7},
        {char:"罰", on:"バツ", kun:"—", meaning:"punishment", strokes:14},
        {char:"刑", on:"ケイ", kun:"—", meaning:"penalty, sentence", strokes:6},
      ],
      vocab:[
        {jp:"法律", reading:"houritsu", meaning:"law", example:"法律を守る。", exampleReading:"Houritsu o mamoru.", exampleMeaning:"To obey the law."},
        {jp:"犯罪", reading:"hanzai", meaning:"crime", example:"犯罪を防ぐ。", exampleReading:"Hanzai o fusegu.", exampleMeaning:"To prevent crime."},
        {jp:"裁判", reading:"saiban", meaning:"trial", example:"裁判が始まった。", exampleReading:"Saiban ga hajimatta.", exampleMeaning:"The trial has begun."},
        {jp:"判決", reading:"hanketsu", meaning:"verdict", example:"判決が下された。", exampleReading:"Hanketsu ga kudasareta.", exampleMeaning:"The verdict was handed down."},
        {jp:"罰金", reading:"bakkin", meaning:"fine (penalty)", example:"罰金を払う。", exampleReading:"Bakkin o harau.", exampleMeaning:"To pay a fine."},
        {jp:"弁護士", reading:"bengoshi", meaning:"lawyer", example:"弁護士に相談する。", exampleReading:"Bengoshi ni soudan suru.", exampleMeaning:"To consult a lawyer."},
        {jp:"被害者", reading:"higaisha", meaning:"victim", example:"被害者を支援する。", exampleReading:"Higaisha o shien suru.", exampleMeaning:"To support the victim."},
        {jp:"容疑者", reading:"yougisha", meaning:"suspect", example:"容疑者が逮捕された。", exampleReading:"Yougisha ga taiho sareta.", exampleMeaning:"The suspect was arrested."},
      ],
      grammar:[
        {title:"～べきだ (should)", pattern:"Verb(dict form) + べきだ", meaning:"Expresses obligation — 'should do ~'.", example:"法律を守るべきだ。(One should obey the law.)"},
        {title:"～に基づき", pattern:"Noun + に基づき", meaning:"A written/formal variant of に基づいて — 'based on ~'.", example:"法律に基づき、判決が下された。(The verdict was handed down based on the law.)"},
        {title:"～とされる", pattern:"Plain form + とされる", meaning:"'Is considered/regarded to be ~'.", example:"彼は容疑者とされている。(He is regarded as a suspect.)"},
      ],
      reading:{
        title:"裁判のニュース (Trial news)",
        passage:"ある事件の裁判が話題になっている。容疑者は法律に違反したとされているが、本人は否定している。弁護士は、証拠が不十分だと主張した。法律に基づき、公正な判決が下されるべきだと多くの人が考えている。",
        translation:"The trial of a certain incident has become a topic of discussion. The suspect is said to have violated the law, but he himself denies it. The lawyer argued that the evidence is insufficient. Many people think a fair verdict should be handed down based on the law.",
        questions:[
          {q:"容疑者はどうしていますか。", options:["罪を認めている","否定している","黙っている","逃げた"], answer:1},
          {q:"弁護士は何を主張しましたか。", options:["容疑者は有罪だ","証拠が不十分だ","裁判は不要だ","罰金を払うべきだ"], answer:1},
        ]
      },
      listening:[{jp:"法律に基づき、判決が下されました。", translation:"The verdict was handed down based on the law.", question:"What was the basis for the verdict?", options:["Public opinion","The law","The media","Personal feelings"], answer:1}],
      quiz:[
        {q:"「法律」の意味は？", options:["crime","law","punishment","trial"], answer:1},
        {q:"法律を守る＿＿＿だ。（〜すべき）", options:["べき","とされる","に基づき","おそれがある"], answer:0},
        {q:"「容疑者」の意味は？", options:["victim","suspect","lawyer","judge"], answer:1},
        {q:"判決は法律＿＿＿下された。（〜を根拠に、文語）", options:["に基づき","べきで","とされて","おかげで"], answer:0},
        {q:"「弁護士」の意味は？", options:["judge","lawyer","victim","criminal"], answer:1},
        {q:"彼は容疑者＿＿＿いる。（〜と考えられている）", options:["とされて","べきで","に基づいて","おそれがあって"], answer:0},
      ]
    },
    {
      id:"n3-l10", title:"Media Literacy & the Internet",
      kanji:[
        {char:"拡", on:"カク", kun:"ひろ.げる", meaning:"to expand", strokes:8},
        {char:"散", on:"サン", kun:"ち.る", meaning:"to scatter", strokes:12},
        {char:"検", on:"ケン", kun:"—", meaning:"to examine", strokes:12},
        {char:"索", on:"サク", kun:"—", meaning:"search", strokes:10},
        {char:"匿", on:"トク", kun:"—", meaning:"to hide, conceal", strokes:10},
        {char:"名", on:"メイ", kun:"な", meaning:"name", strokes:6},
        {char:"誤", on:"ゴ", kun:"あやま.る", meaning:"mistake, error", strokes:14},
        {char:"差", on:"サ", kun:"さ.す", meaning:"difference", strokes:10},
      ],
      vocab:[
        {jp:"拡散", reading:"kakusan", meaning:"spreading (widely), going viral", example:"情報が拡散する。", exampleReading:"Jouhou ga kakusan suru.", exampleMeaning:"Information spreads widely."},
        {jp:"検索", reading:"kensaku", meaning:"search", example:"インターネットで検索する。", exampleReading:"Intaanetto de kensaku suru.", exampleMeaning:"To search on the internet."},
        {jp:"匿名", reading:"tokumei", meaning:"anonymous", example:"匿名で投稿する。", exampleReading:"Tokumei de toukou suru.", exampleMeaning:"To post anonymously."},
        {jp:"誤情報", reading:"gojouhou", meaning:"misinformation", example:"誤情報が広がった。", exampleReading:"Gojouhou ga hirogatta.", exampleMeaning:"Misinformation spread."},
        {jp:"炎上", reading:"enjou", meaning:"online backlash, flaming", example:"SNSで炎上した。", exampleReading:"SNS de enjou shita.", exampleMeaning:"It caused a backlash on social media."},
        {jp:"投稿", reading:"toukou", meaning:"post, upload", example:"写真を投稿する。", exampleReading:"Shashin o toukou suru.", exampleMeaning:"To post a photo."},
        {jp:"信憑性", reading:"shinpyousei", meaning:"credibility", example:"情報の信憑性を確認する。", exampleReading:"Jouhou no shinpyousei o kakunin suru.", exampleMeaning:"To check the credibility of information."},
        {jp:"フェイクニュース", reading:"feiku nyuusu", meaning:"fake news", example:"フェイクニュースに注意する。", exampleReading:"Feiku nyuusu ni chuui suru.", exampleMeaning:"To be careful of fake news."},
      ],
      grammar:[
        {title:"～次第だ (depends on)", pattern:"Noun + 次第だ", meaning:"'It depends on ~'.", example:"情報の信憑性は情報源次第だ。(The credibility of information depends on the source.)"},
        {title:"～わけにはいかない", pattern:"Verb(dict form) + わけにはいかない", meaning:"'Cannot afford to ~' due to social or moral obligation.", example:"誤情報を拡散するわけにはいかない。(We cannot afford to spread misinformation.)"},
        {title:"～てはならない", pattern:"Verb(て-form) + はならない", meaning:"A strong, formal prohibition — 'must not ~'.", example:"誤った情報を信じてはならない。(One must not believe false information.)"},
      ],
      reading:{
        title:"インターネット社会の課題 (Challenges of internet society)",
        passage:"SNSでは、情報がすぐに拡散する。しかし、誤情報も同時に広がる恐れがある。信憑性は情報源次第だから、簡単に信じてはならない。匿名で投稿できるからこそ、無責任な発言も増えている。わたしたちは、正しい情報を見極める努力を怠るわけにはいかない。",
        translation:"On social media, information spreads quickly. However, there is a risk that misinformation spreads at the same time. Since credibility depends on the source, one must not easily believe it. Precisely because one can post anonymously, irresponsible statements are also increasing. We cannot afford to neglect the effort to discern correct information.",
        questions:[
          {q:"SNSの問題点は何ですか。", options:["情報が遅い","誤情報が広がる恐れ","誰も使わない","料金が高い"], answer:1},
          {q:"なぜ無責任な発言が増えていますか。", options:["匿名で投稿できるから","罰則があるから","誰も見ていないから","情報が少ないから"], answer:0},
        ]
      },
      listening:[{jp:"情報の信憑性は情報源次第です。", translation:"The credibility of the information depends on the source.", question:"What does credibility depend on?", options:["The length of the post","The source","The number of likes","The time posted"], answer:1}],
      quiz:[
        {q:"「拡散」の意味は？", options:["gathering","spreading","deleting","verifying"], answer:1},
        {q:"情報源＿＿＿だ。（〜による）", options:["次第","わけにはいかない","てはならない","とされる"], answer:0},
        {q:"「匿名」の意味は？", options:["famous","anonymous","verified","official"], answer:1},
        {q:"誤情報を信じて＿＿＿。（強い禁止）", options:["はならない","次第だ","わけにはいかない","とされる"], answer:0},
        {q:"「信憑性」の意味は？", options:["popularity","credibility","speed","cost"], answer:1},
        {q:"努力を怠る＿＿＿いかない。（〜できない、義務）", options:["わけには","次第には","べきには","ことには"], answer:0},
      ]
    },
    {
      id:"n3-l11", title:"Work-Life Balance & Careers",
      kanji:[
        {char:"昇", on:"ショウ", kun:"のぼ.る", meaning:"to rise, promote", strokes:8},
        {char:"進", on:"シン", kun:"すす.む", meaning:"to advance", strokes:11},
        {char:"転", on:"テン", kun:"ころ.がる", meaning:"to turn, change", strokes:11},
        {char:"職", on:"ショク", kun:"—", meaning:"occupation", strokes:18},
        {char:"独", on:"ドク", kun:"ひと.り", meaning:"alone, independent", strokes:9},
        {char:"立", on:"リツ", kun:"た.つ", meaning:"to stand", strokes:5},
        {char:"退", on:"タイ", kun:"しりぞ.く", meaning:"to retreat, retire", strokes:9},
        {char:"涯", on:"ガイ", kun:"—", meaning:"shore, limit (生涯=lifetime)", strokes:11},
      ],
      vocab:[
        {jp:"昇進", reading:"shoushin", meaning:"promotion", example:"昇進が決まった。", exampleReading:"Shoushin ga kimatta.", exampleMeaning:"The promotion was decided."},
        {jp:"転職", reading:"tenshoku", meaning:"job change", example:"転職を考えている。", exampleReading:"Tenshoku o kangaete iru.", exampleMeaning:"I'm thinking about changing jobs."},
        {jp:"独立", reading:"dokuritsu", meaning:"independence, starting one's own business", example:"独立して会社を作る。", exampleReading:"Dokuritsu shite kaisha o tsukuru.", exampleMeaning:"To become independent and start a company."},
        {jp:"退職", reading:"taishoku", meaning:"retirement, leaving a job", example:"来月退職する。", exampleReading:"Raigetsu taishoku suru.", exampleMeaning:"I'll retire next month."},
        {jp:"有給休暇", reading:"yuukyuu kyuuka", meaning:"paid leave", example:"有給休暇を取る。", exampleReading:"Yuukyuu kyuuka o toru.", exampleMeaning:"To take paid leave."},
        {jp:"ワークライフバランス", reading:"waaku raifu baransu", meaning:"work-life balance", example:"ワークライフバランスを大切にする。", exampleReading:"Waaku raifu baransu o taisetsu ni suru.", exampleMeaning:"To value work-life balance."},
        {jp:"キャリア", reading:"kyaria", meaning:"career", example:"キャリアを積む。", exampleReading:"Kyaria o tsumu.", exampleMeaning:"To build up one's career."},
        {jp:"転勤", reading:"tenkin", meaning:"job transfer", example:"大阪へ転勤する。", exampleReading:"Oosaka e tenkin suru.", exampleMeaning:"To be transferred to Osaka."},
      ],
      grammar:[
        {title:"～を通じて", pattern:"Noun + を通じて", meaning:"'Through, by means of ~'.", example:"転職を通じて成長した。(I grew through changing jobs.)"},
        {title:"～たとたん", pattern:"Verb(た-form) + とたん", meaning:"'The moment ~ happened'.", example:"独立したとたん、忙しくなった。(The moment I became independent, I got busy.)"},
        {title:"～に越したことはない", pattern:"Plain form + に越したことはない", meaning:"'Nothing better than ~, ideally ~'.", example:"有給休暇は多いに越したことはない。(More paid leave is always better.)"},
      ],
      reading:{
        title:"キャリアの転機 (A turning point in career)",
        passage:"田中さんは去年、転職を通じて新しい仕事を見つけた。転職したとたん、以前より忙しくなったが、やりがいを感じている。将来は独立して、自分の会社を作りたいと考えている。もちろん、有給休暇は多いに越したことはないが、今は経験を積むことを優先している。",
        translation:"Last year, Tanaka found a new job through changing jobs. The moment he changed jobs, he became busier than before, but he feels a sense of fulfillment. In the future, he thinks he wants to become independent and start his own company. Of course, more paid leave is always better, but right now he's prioritizing gaining experience.",
        questions:[
          {q:"田中さんは転職してどうなりましたか。", options:["暇になった","忙しくなった","仕事を失った","昇進した"], answer:1},
          {q:"田中さんの将来の目標は何ですか。", options:["退職する","独立して会社を作る","転勤する","休暇を増やす"], answer:1},
        ]
      },
      listening:[{jp:"独立したとたん、忙しくなりました。", translation:"The moment I became independent, I got busy.", question:"When did things get busy?", options:["Before becoming independent","The moment becoming independent","After retiring","Never"], answer:1}],
      quiz:[
        {q:"「転職」の意味は？", options:["promotion","job change","retirement","independence"], answer:1},
        {q:"転職を＿＿＿成長した。（〜を通して）", options:["通じて","とたん","に越したことはない","次第で"], answer:0},
        {q:"「独立」の意味は？", options:["dependence","independence","retirement","promotion"], answer:1},
        {q:"独立した＿＿＿、忙しくなった。（〜した瞬間）", options:["とたん","を通じて","に越したことはない","せいで"], answer:0},
        {q:"「有給休暇」の意味は？", options:["unpaid leave","paid leave","retirement","overtime"], answer:1},
        {q:"休暇は多い＿＿＿。（あるに越したことはない）", options:["に越したことはない","を通じて","とたん","次第だ"], answer:0},
      ]
    },
    {
      id:"n3-l12", title:"Food Culture & Dining Out",
      kanji:[
        {char:"発", on:"ハツ", kun:"—", meaning:"emit, departure", strokes:9},
        {char:"酵", on:"コウ", kun:"—", meaning:"ferment", strokes:14},
        {char:"素", on:"ソ", kun:"—", meaning:"element, plain", strokes:10},
        {char:"材", on:"ザイ", kun:"—", meaning:"material", strokes:7},
        {char:"調", on:"チョウ", kun:"しら.べる", meaning:"tone, investigate, prepare", strokes:15},
        {char:"理", on:"リ", kun:"—", meaning:"logic, reason", strokes:11},
        {char:"盛", on:"セイ", kun:"も.る", meaning:"to serve food, thrive", strokes:11},
        {char:"付", on:"フ", kun:"つ.く", meaning:"to attach", strokes:5},
      ],
      vocab:[
        {jp:"発酵", reading:"hakkou", meaning:"fermentation", example:"味噌は発酵食品です。", exampleReading:"Miso wa hakkou shokuhin desu.", exampleMeaning:"Miso is a fermented food."},
        {jp:"素材", reading:"sozai", meaning:"raw ingredient, material", example:"新鮮な素材を使う。", exampleReading:"Shinsen na sozai o tsukau.", exampleMeaning:"To use fresh ingredients."},
        {jp:"調理", reading:"chouri", meaning:"cooking", example:"調理に時間がかかる。", exampleReading:"Chouri ni jikan ga kakaru.", exampleMeaning:"Cooking takes time."},
        {jp:"盛り付け", reading:"moritsuke", meaning:"plating, presentation", example:"盛り付けが美しい。", exampleReading:"Moritsuke ga utsukushii.", exampleMeaning:"The plating is beautiful."},
        {jp:"味覚", reading:"mikaku", meaning:"sense of taste", example:"味覚が鋭い。", exampleReading:"Mikaku ga surudoi.", exampleMeaning:"To have a sharp sense of taste."},
        {jp:"食文化", reading:"shokubunka", meaning:"food culture", example:"日本の食文化を学ぶ。", exampleReading:"Nihon no shokubunka o manabu.", exampleMeaning:"To learn about Japanese food culture."},
        {jp:"郷土料理", reading:"kyoudo ryouri", meaning:"local cuisine", example:"郷土料理を食べる。", exampleReading:"Kyoudo ryouri o taberu.", exampleMeaning:"To eat local cuisine."},
        {jp:"外食", reading:"gaishoku", meaning:"eating out", example:"週末は外食する。", exampleReading:"Shuumatsu wa gaishoku suru.", exampleMeaning:"I eat out on weekends."},
      ],
      grammar:[
        {title:"～からこそ", pattern:"Plain form + からこそ", meaning:"'Precisely because ~' — emphasizes the reason.", example:"新鮮な素材だからこそ、美味しい。(It's delicious precisely because the ingredients are fresh.)"},
        {title:"～に欠かせない", pattern:"Noun + に欠かせない", meaning:"'Indispensable to ~'.", example:"発酵食品は日本の食文化に欠かせない。(Fermented foods are indispensable to Japanese food culture.)"},
        {title:"～わりに", pattern:"Plain form + わりに", meaning:"'Considering ~, more/less than expected'.", example:"安いわりに美味しい。(It's delicious, considering how cheap it is.)"},
      ],
      reading:{
        title:"日本の発酵食品 (Japanese fermented foods)",
        passage:"味噌や醤油などの発酵食品は、日本の食文化に欠かせない存在だ。新鮮な素材だからこそ、シンプルな調理で美味しくなる。盛り付けにもこだわることで、味覚だけでなく見た目も楽しめる。安いわりに栄養価が高いことも、発酵食品の魅力の一つだ。",
        translation:"Fermented foods such as miso and soy sauce are indispensable to Japanese food culture. Precisely because the ingredients are fresh, they become delicious with simple cooking. By also paying attention to plating, you can enjoy not just the taste but also the appearance. The fact that they're highly nutritious despite being cheap is also one of the appeals of fermented foods.",
        questions:[
          {q:"発酵食品はどんな存在だと言われていますか。", options:["珍しい","日本の食文化に欠かせない","高価","人気がない"], answer:1},
          {q:"発酵食品の魅力として挙げられているのは？", options:["見た目が悪い","安いわりに栄養価が高い","調理が難しい","味がない"], answer:1},
        ]
      },
      listening:[{jp:"このレストラン、安いわりに美味しいですね。", translation:"This restaurant is delicious, considering how cheap it is.", question:"What's notable about the restaurant?", options:["It's expensive but bad","It's cheap but delicious","It's cheap and bad","It's expensive and delicious"], answer:1}],
      quiz:[
        {q:"「発酵」の意味は？", options:["cooking","fermentation","plating","seasoning"], answer:1},
        {q:"新鮮な素材だ＿＿＿美味しい。（まさにその理由で）", options:["からこそ","わりに","に欠かせない","次第で"], answer:0},
        {q:"「素材」の意味は？", options:["recipe","ingredient/material","taste","dish"], answer:1},
        {q:"発酵食品は食文化＿＿＿。（不可欠）", options:["に欠かせない","からこそ","わりに","を通じて"], answer:0},
        {q:"「盛り付け」の意味は？", options:["cooking method","plating/presentation","ingredient","fermentation"], answer:1},
        {q:"安い＿＿＿美味しいです。（〜にしては）", options:["わりに","からこそ","に欠かせず","を通じて"], answer:0},
      ]
    },
  ]
};

/* ================= N2 — UPPER-INTERMEDIATE ================= */
NIHONGO_DATA.N2 = {
  name:"N2", title:"Upper-Intermediate", color:"n2",
  tagline:"Business & media fluency — newspapers, formal speech, and layered logic.",
  hours:"600 hrs", kanjiGoal:1000, vocabGoal:6000, grammarGoal:200,
  lessons:[
    {
      id:"n2-l1", title:"Contracts & Formal Agreements",
      kanji:[
        {char:"契", on:"ケイ", kun:"ちぎ.る", meaning:"contract, pledge", strokes:9},
        {char:"約", on:"ヤク", kun:"—", meaning:"promise, approximately", strokes:9},
        {char:"承", on:"ショウ", kun:"うけたまわ.る", meaning:"consent, hear", strokes:8},
        {char:"諾", on:"ダク", kun:"—", meaning:"consent, agree", strokes:15},
        {char:"締", on:"テイ", kun:"し.まる", meaning:"to tie, conclude", strokes:15},
        {char:"結", on:"ケツ", kun:"むす.ぶ", meaning:"to tie, conclude", strokes:12},
        {char:"条", on:"ジョウ", kun:"—", meaning:"clause, article", strokes:7},
      ],
      vocab:[
        {jp:"契約", reading:"keiyaku", meaning:"contract", example:"契約を結ぶ。", exampleReading:"Keiyaku o musubu.", exampleMeaning:"To conclude a contract."},
        {jp:"承諾", reading:"shoudaku", meaning:"consent, agreement", example:"上司の承諾を得る。", exampleReading:"Joushi no shoudaku o eru.", exampleMeaning:"To get the boss's consent."},
        {jp:"条件", reading:"jouken", meaning:"condition, terms", example:"契約の条件を確認する。", exampleReading:"Keiyaku no jouken o kakunin suru.", exampleMeaning:"To confirm the terms of the contract."},
        {jp:"締結", reading:"teiketsu", meaning:"conclusion (of a contract/treaty)", example:"新しい協定が締結された。", exampleReading:"Atarashii kyoutei ga teiketsu sareta.", exampleMeaning:"A new agreement was concluded."},
        {jp:"義務", reading:"gimu", meaning:"obligation, duty", example:"納税は国民の義務だ。", exampleReading:"Nouzei wa kokumin no gimu da.", exampleMeaning:"Paying taxes is a citizen's obligation."},
        {jp:"権利", reading:"kenri", meaning:"right (legal)", example:"労働者の権利を守る。", exampleReading:"Roudousha no kenri o mamoru.", exampleMeaning:"To protect workers' rights."},
        {jp:"違反", reading:"ihan", meaning:"violation", example:"契約違反になる。", exampleReading:"Keiyaku ihan ni naru.", exampleMeaning:"It becomes a breach of contract."},
      ],
      grammar:[
        {title:"～上で (on condition of)", pattern:"Verb(dict form) + 上で", meaning:"'On the premise of, after doing ~' — often used for formal procedures.", example:"契約書に署名した上で、手続きを進めます。(We'll proceed with the procedure after signing the contract.)"},
        {title:"～に際して", pattern:"Noun/Verb(dict) + に際して", meaning:"'On the occasion of ~' — formal, used for important events.", example:"契約締結に際して、条件を再確認する。(On the occasion of concluding the contract, we reconfirm the terms.)"},
        {title:"～限り", pattern:"Verb(dict/ない form) + 限り", meaning:"'As long as ~' — sets a condition/limit.", example:"条件を守る限り、契約は継続します。(As long as you keep the conditions, the contract continues.)"},
      ],
      reading:{
        title:"契約書の確認 (Reviewing a contract)",
        passage:"新しい取引先と契約を締結するに際して、条件を細かく確認する必要がある。双方が承諾した上で、契約書に署名する。契約に違反した場合、義務を果たさなかった側が責任を負う。条件を守る限り、この契約関係は続くだろう。",
        translation:"When concluding a contract with a new business partner, it's necessary to carefully confirm the terms. After both parties consent, they sign the contract. If the contract is violated, the party that failed to fulfill its obligations bears responsibility. As long as the conditions are kept, this contractual relationship will probably continue.",
        questions:[
          {q:"契約書に署名する前に何をする必要があるか。", options:["支払いをする","条件を細かく確認する","会議を開く","広告を出す"], answer:1},
          {q:"契約に違反した場合、誰が責任を負うか。", options:["両方とも","義務を果たさなかった側","第三者","誰も負わない"], answer:1},
        ]
      },
      listening:[{jp:"契約を締結するに際して、もう一度条件を確認しましょう。", translation:"On the occasion of concluding the contract, let's confirm the terms once more.", question:"What is being suggested?", options:["Sign immediately","Confirm the terms again","Cancel the contract","Delay the meeting"], answer:1}],
      quiz:[
        {q:"「契約」の意味は？", options:["obligation","contract","right","violation"], answer:1},
        {q:"契約締結＿＿＿、条件を確認する。（〜の際に） に入るのは？", options:["に際して","上で","限り","ものの"], answer:0},
        {q:"「義務」の意味は？", options:["right","obligation","condition","violation"], answer:1},
        {q:"条件を守る＿＿＿、契約は続く。（〜という条件で） に入るのは？", options:["限り","上で","に際して","ところ"], answer:0},
        {q:"「承諾」の意味は？", options:["refusal","consent","violation","condition"], answer:1},
        {q:"「権利」の反対の概念に近いのは？", options:["義務","条件","契約","違反"], answer:0},
      ]
    },
    {
      id:"n2-l2", title:"Policy & Public Administration",
      kanji:[
        {char:"施", on:"シ", kun:"ほどこ.す", meaning:"conduct, enforce", strokes:9},
        {char:"策", on:"サク", kun:"—", meaning:"policy, measure", strokes:12},
        {char:"該", on:"ガイ", kun:"—", meaning:"the said, relevant", strokes:13},
        {char:"当", on:"トウ", kun:"あ.たる", meaning:"appropriate, correspond", strokes:6},
        {char:"財", on:"ザイ", kun:"—", meaning:"wealth, property", strokes:10},
        {char:"源", on:"ゲン", kun:"みなもと", meaning:"source, origin", strokes:13},
        {char:"整", on:"セイ", kun:"ととの.える", meaning:"to arrange, organize", strokes:16},
      ],
      vocab:[
        {jp:"施策", reading:"shisaku", meaning:"policy measure", example:"新しい施策を打ち出す。", exampleReading:"Atarashii shisaku o uchidasu.", exampleMeaning:"To announce a new policy measure."},
        {jp:"該当", reading:"gaitou", meaning:"applicable, corresponding", example:"該当する項目にチェックしてください。", exampleReading:"Gaitou suru koumoku ni chekku shite kudasai.", exampleMeaning:"Please check the applicable item."},
        {jp:"財源", reading:"zaigen", meaning:"financial resources, funding source", example:"財源が不足している。", exampleReading:"Zaigen ga fusoku shite iru.", exampleMeaning:"Funding is insufficient."},
        {jp:"整備", reading:"seibi", meaning:"maintenance, development (of infrastructure/systems)", example:"インフラを整備する。", exampleReading:"Infura o seibi suru.", exampleMeaning:"To develop infrastructure."},
        {jp:"促進", reading:"sokushin", meaning:"promotion, encouragement", example:"経済成長を促進する。", exampleReading:"Keizai seichou o sokushin suru.", exampleMeaning:"To promote economic growth."},
        {jp:"抑制", reading:"yokusei", meaning:"suppression, restraint", example:"物価の上昇を抑制する。", exampleReading:"Bukka no joushou o yokusei suru.", exampleMeaning:"To restrain price increases."},
        {jp:"見直す", reading:"minaosu", meaning:"to reexamine, reconsider", example:"制度を見直す必要がある。", exampleReading:"Seido o minaosu hitsuyou ga aru.", exampleMeaning:"There's a need to reexamine the system."},
      ],
      grammar:[
        {title:"～を踏まえて", pattern:"Noun + を踏まえて", meaning:"'Based on, in light of ~'.", example:"アンケート結果を踏まえて改善する。(We'll improve based on the survey results.)"},
        {title:"～のみならず", pattern:"Noun/Plain form + のみならず", meaning:"'Not only ~ but also ~' — formal equivalent of だけでなく.", example:"財源のみならず、人材も不足している。(Not only funding but also human resources are lacking.)"},
        {title:"～をもとに", pattern:"Noun + をもとに", meaning:"'Based on ~' — similar to に基づいて but slightly less formal.", example:"データをもとに施策を決める。(To decide on policy measures based on data.)"},
      ],
      reading:{
        title:"新しい経済施策 (A new economic policy measure)",
        passage:"政府は先日発表した調査結果を踏まえて、新しい経済施策を打ち出した。この施策は該当する中小企業のみならず、個人事業主にも適用される。財源については、既存の予算をもとに整備する予定だ。物価の上昇を抑制しつつ、経済成長を促進することが目標である。",
        translation:"The government announced a new economic policy measure based on survey results published the other day. This measure applies not only to applicable small and medium enterprises, but also to sole proprietors. Regarding funding, it will be developed based on the existing budget. The goal is to promote economic growth while restraining price increases.",
        questions:[
          {q:"この施策は誰に適用されるか。", options:["大企業のみ","中小企業と個人事業主","政府職員のみ","外国企業"], answer:1},
          {q:"施策の目標は何か。", options:["財源を増やすこと","物価上昇の抑制と経済成長の促進","税金を減らすこと","中小企業をなくすこと"], answer:1},
        ]
      },
      listening:[{jp:"調査結果を踏まえて、来年度の施策を見直す予定です。", translation:"We plan to review next fiscal year's policy measures based on the survey results.", question:"What is planned?", options:["Canceling the survey","Reviewing next year's policy","Increasing taxes","Ending the program"], answer:1}],
      quiz:[
        {q:"「施策」の意味は？", options:["law","policy measure","tax","budget"], answer:1},
        {q:"アンケート結果＿＿＿改善する。（〜を根拠に） に入るのは？", options:["を踏まえて","のみならず","をもとに","にとって"], answer:0},
        {q:"「財源」の意味は？", options:["tax rate","funding source","law","policy"], answer:1},
        {q:"財源＿＿＿、人材も不足している。（〜だけでなく） に入るのは？", options:["のみならず","を踏まえて","をもとに","によって"], answer:0},
        {q:"「促進」の反対語に近いのは？", options:["抑制","整備","該当","財源"], answer:0},
        {q:"「該当」の意味は？", options:["exception","applicable/corresponding","violation","funding"], answer:1},
      ]
    },
    {
      id:"n2-l3", title:"Reasoning, Concession & Nuance",
      kanji:[
        {char:"矛", on:"ム", kun:"ほこ", meaning:"spear (矛盾=contradiction)", strokes:5},
        {char:"盾", on:"ジュン", kun:"たて", meaning:"shield", strokes:9},
        {char:"顕", on:"ケン", kun:"あき.らか", meaning:"evident, manifest", strokes:18},
        {char:"著", on:"チョ", kun:"いちじる.しい", meaning:"remarkable, write", strokes:11},
        {char:"是", on:"ゼ", kun:"—", meaning:"right, correct", strokes:9},
        {char:"正", on:"セイ", kun:"ただ.しい", meaning:"correct, justice", strokes:5},
        {char:"見", on:"ケン", kun:"み.る", meaning:"view, opinion(見解)", strokes:7},
      ],
      vocab:[
        {jp:"矛盾", reading:"mujun", meaning:"contradiction", example:"発言に矛盾がある。", exampleReading:"Hatsugen ni mujun ga aru.", exampleMeaning:"There is a contradiction in the statement."},
        {jp:"見解", reading:"kenkai", meaning:"view, opinion", example:"専門家の見解を聞く。", exampleReading:"Senmonka no kenkai o kiku.", exampleMeaning:"To hear an expert's view."},
        {jp:"顕著", reading:"kenchou", meaning:"remarkable, striking", example:"効果が顕著に現れた。", exampleReading:"Kouka ga kenchou ni arawareta.", exampleMeaning:"The effect appeared remarkably."},
        {jp:"是正", reading:"zesei", meaning:"correction, rectification", example:"問題点を是正する。", exampleReading:"Mondaiten o zesei suru.", exampleMeaning:"To correct the problem."},
        {jp:"妥当", reading:"datou", meaning:"valid, appropriate", example:"その判断は妥当だ。", exampleReading:"Sono handan wa datou da.", exampleMeaning:"That judgment is valid."},
        {jp:"曖昧", reading:"aimai", meaning:"ambiguous, vague", example:"曖昧な返事をする。", exampleReading:"Aimai na henji o suru.", exampleMeaning:"To give a vague reply."},
        {jp:"根拠", reading:"konkyo", meaning:"basis, grounds", example:"根拠のない噂だ。", exampleReading:"Konkyo no nai uwasa da.", exampleMeaning:"It's a baseless rumor."},
      ],
      grammar:[
        {title:"～ざるを得ない", pattern:"Verb(ない-stem) + ざるを得ない", meaning:"'Have no choice but to ~'.", example:"値上げせざるを得ない。(We have no choice but to raise prices.)"},
        {title:"～にほかならない", pattern:"Noun + にほかならない", meaning:"'Is nothing other than ~' — strong emphasis.", example:"これは努力の結果にほかならない。(This is nothing but the result of effort.)"},
        {title:"～ものの", pattern:"Plain form + ものの", meaning:"'Although ~, however' — concession.", example:"薬を飲んだものの、熱は下がらなかった。(Although I took medicine, my fever didn't go down.)"},
      ],
      reading:{
        title:"議論の矛盾 (Contradictions in the argument)",
        passage:"彼の発言には矛盾があると多くの専門家が指摘している。最初は反対だと言っていたものの、後になって賛成する見解を示した。この変化は妥当な根拠に基づくものではなく、単なる方針転換にほかならないという批判もある。曖昧な説明のままでは、混乱を是正できないだろう。",
        translation:"Many experts point out that there is a contradiction in his statement. Although he initially said he was opposed, he later showed a view of approval. There is also criticism that this change is not based on valid grounds but is nothing other than a mere policy shift. If the explanation remains ambiguous, the confusion probably can't be corrected.",
        questions:[
          {q:"専門家は彼の発言について何を指摘しているか。", options:["正確さ","矛盾","根拠の強さ","分かりやすさ"], answer:1},
          {q:"批判されている変化は何だと言われているか。", options:["妥当な判断","単なる方針転換","科学的な発見","国民の要望"], answer:1},
        ]
      },
      listening:[{jp:"説明が曖昧なままでは、誤解を招きかねません。", translation:"If the explanation remains ambiguous, it could invite misunderstanding.", question:"What is the concern?", options:["The explanation is too long","Ambiguity could cause misunderstanding","The explanation is too technical","No one is listening"], answer:1}],
      quiz:[
        {q:"「矛盾」の意味は？", options:["harmony","contradiction","agreement","clarity"], answer:1},
        {q:"値上げ＿＿＿得ない。（仕方なく） に入るのは？", options:["ざるを","ものの","にほかならない","限り"], answer:0},
        {q:"「曖昧」の意味は？", options:["clear","ambiguous","strict","correct"], answer:1},
        {q:"これは努力の結果＿＿＿ならない。（まさに〜だ） に入るのは？", options:["にほかならない","ものの","ざるを得","を踏まえて"], answer:0},
        {q:"「根拠」の意味は？", options:["result","basis/grounds","contradiction","policy"], answer:1},
        {q:"薬を飲んだ＿＿＿、熱は下がらなかった。（〜けれど） に入るのは？", options:["ものの","ざるを得ず","にほかならず","を踏まえ"], answer:0},
      ]
    },
    {
      id:"n2-l4", title:"Economy & Business Trends",
      kanji:[
        {char:"景", on:"ケイ", kun:"—", meaning:"scenery, condition(景気)", strokes:12},
        {char:"気", on:"キ", kun:"—", meaning:"spirit, condition", strokes:6},
        {char:"株", on:"カブ", kun:"かぶ", meaning:"stock, share", strokes:10},
        {char:"投", on:"トウ", kun:"な.げる", meaning:"to throw, invest", strokes:7},
        {char:"資", on:"シ", kun:"—", meaning:"capital, resources", strokes:13},
        {char:"収", on:"シュウ", kun:"おさ.める", meaning:"income,収入", strokes:4},
        {char:"益", on:"エキ", kun:"—", meaning:"profit, benefit", strokes:10},
      ],
      vocab:[
        {jp:"景気", reading:"keiki", meaning:"economic conditions", example:"景気が回復してきた。", exampleReading:"Keiki ga kaifuku shite kita.", exampleMeaning:"The economy has been recovering."},
        {jp:"株式", reading:"kabushiki", meaning:"stocks, shares", example:"株式市場が上昇した。", exampleReading:"Kabushiki shijou ga joushou shita.", exampleMeaning:"The stock market rose."},
        {jp:"投資", reading:"toushi", meaning:"investment", example:"新規事業に投資する。", exampleReading:"Shinki jigyou ni toushi suru.", exampleMeaning:"To invest in a new business."},
        {jp:"収益", reading:"shuueki", meaning:"profit, earnings", example:"今期の収益が増えた。", exampleReading:"Konki no shuueki ga fueta.", exampleMeaning:"This term's profit increased."},
        {jp:"赤字", reading:"akaji", meaning:"deficit, being in the red", example:"会社が赤字になった。", exampleReading:"Kaisha ga akaji ni natta.", exampleMeaning:"The company went into deficit."},
        {jp:"黒字", reading:"kuroji", meaning:"surplus, being in the black", example:"ようやく黒字に転換した。", exampleReading:"Youyaku kuroji ni tenkan shita.", exampleMeaning:"It finally turned into a surplus."},
        {jp:"倒産", reading:"tousan", meaning:"bankruptcy", example:"会社が倒産した。", exampleReading:"Kaisha ga tousan shita.", exampleMeaning:"The company went bankrupt."},
      ],
      grammar:[
        {title:"～を余儀なくされる", pattern:"Noun + を余儀なくされる", meaning:"'Be forced to ~' (with no other choice), often used for negative business/economic outcomes.", example:"経営難で撤退を余儀なくされた。(Due to financial difficulty, they were forced to withdraw.)"},
        {title:"～かのように", pattern:"Plain form + かのように", meaning:"'As if ~' — describes something that appears to be true but may not be.", example:"景気が回復したかのように見える。(It looks as if the economy has recovered.)"},
        {title:"～に伴い (formal)", pattern:"Noun/Verb(dict) + に伴い", meaning:"A more formal written variant of に伴って, common in business/news writing.", example:"円安に伴い、輸出が増加した。(Along with the weak yen, exports increased.)"},
      ],
      reading:{
        title:"景気回復のきざし (Signs of economic recovery)",
        passage:"円安に伴い、輸出企業の収益が改善している。株式市場も上昇を続けており、景気が回復したかのように見える。しかし、一部の中小企業は原材料費の高騰により、事業縮小を余儀なくされている。全体としての景気回復には、まだ時間がかかりそうだ。",
        translation:"Along with the weak yen, profits at export companies are improving. The stock market also continues to rise, and it looks as if the economy has recovered. However, some small and medium enterprises have been forced to scale back their business due to soaring raw material costs. It seems it will still take time for the economy as a whole to recover.",
        questions:[
          {q:"円安によって何が改善しているか。", options:["中小企業の経営","輸出企業の収益","原材料費","失業率"], answer:1},
          {q:"一部の中小企業はなぜ事業縮小を余儀なくされているか。", options:["円高のため","原材料費の高騰","株価の下落","労働力不足"], answer:1},
        ]
      },
      listening:[{jp:"原材料費の高騰で、生産の縮小を余儀なくされました。", translation:"Due to soaring raw material costs, we were forced to scale back production.", question:"What was the company forced to do?", options:["Expand production","Scale back production","Raise prices only","Close entirely"], answer:1}],
      quiz:[
        {q:"「景気」の意味は？", options:["stock price","economic conditions","profit","tax"], answer:1},
        {q:"経営難で撤退＿＿＿された。（仕方なく〜する） に入るのは？", options:["を余儀なく","にほかなら","のみなら","をもとに"], answer:0},
        {q:"「黒字」の反対語は？", options:["赤字","収益","投資","景気"], answer:0},
        {q:"景気が回復した＿＿＿見える。（実際は分からないが） に入るのは？", options:["かのように","ものの","限り","上で"], answer:0},
        {q:"「倒産」の意味は？", options:["profit","bankruptcy","investment","stock"], answer:1},
        {q:"円安＿＿＿、輸出が増加した。（〜につれて、formal） に入るのは？", options:["に伴い","を踏まえ","にほかならず","ものの"], answer:0},
      ]
    },
    {
      id:"n2-l5", title:"Environment & Sustainability",
      kanji:[
        {char:"温", on:"オン", kun:"あたた.かい", meaning:"warm, temperature", strokes:12},
        {char:"暖", on:"ダン", kun:"あたた.かい", meaning:"warm (climate)", strokes:13},
        {char:"化", on:"カ", kun:"ば.ける", meaning:"change, -ification", strokes:4},
        {char:"再", on:"サイ", kun:"ふたた.び", meaning:"again, re-", strokes:6},
        {char:"生", on:"セイ", kun:"い.きる", meaning:"life,生む", strokes:5},
        {char:"排", on:"ハイ", kun:"—", meaning:"exclude, emit", strokes:11},
        {char:"出", on:"シュツ", kun:"で.る", meaning:"exit, emission(排出)", strokes:5},
      ],
      vocab:[
        {jp:"温暖化", reading:"ondanka", meaning:"global warming", example:"地球温暖化が進んでいる。", exampleReading:"Chikyuu ondanka ga susunde iru.", exampleMeaning:"Global warming is progressing."},
        {jp:"再生可能", reading:"saisei kanou", meaning:"renewable", example:"再生可能エネルギーを利用する。", exampleReading:"Saisei kanou enerugii o riyou suru.", exampleMeaning:"To use renewable energy."},
        {jp:"排出", reading:"haishutsu", meaning:"emission", example:"二酸化炭素の排出を減らす。", exampleReading:"Nisanka tanso no haishutsu o herasu.", exampleMeaning:"To reduce carbon dioxide emissions."},
        {jp:"資源", reading:"shigen", meaning:"resources", example:"限られた資源を大切にする。", exampleReading:"Kagirareta shigen o taisetsu ni suru.", exampleMeaning:"To value limited resources."},
        {jp:"持続可能", reading:"jizoku kanou", meaning:"sustainable", example:"持続可能な社会を目指す。", exampleReading:"Jizoku kanou na shakai o mezasu.", exampleMeaning:"To aim for a sustainable society."},
        {jp:"廃棄物", reading:"haikibutsu", meaning:"waste, refuse", example:"廃棄物を適切に処理する。", exampleReading:"Haikibutsu o tekisetsu ni shori suru.", exampleMeaning:"To dispose of waste appropriately."},
        {jp:"取り組む", reading:"torikumu", meaning:"to tackle, work on (an issue)", example:"環境問題に取り組む。", exampleReading:"Kankyou mondai ni torikumu.", exampleMeaning:"To tackle environmental problems."},
      ],
      grammar:[
        {title:"～をよそに", pattern:"Noun + をよそに", meaning:"'Disregarding ~ / paying no heed to ~' — often criticizes indifference.", example:"周囲の反対をよそに、開発を進めた。(They proceeded with development, disregarding opposition around them.)"},
        {title:"～につき", pattern:"Noun + につき", meaning:"'Because of / per ~' — formal, used in notices and per-unit statements.", example:"台風につき、本日は休業します。(Due to the typhoon, we are closed today.)"},
        {title:"～まい (formal negative volition)", pattern:"Verb(dict form) + まい", meaning:"'I will not ~ / probably won't ~' — formal negative intention or conjecture.", example:"二度と同じ過ちは繰り返すまい。(I will never repeat the same mistake again.)"},
      ],
      reading:{
        title:"持続可能な社会へ (Toward a sustainable society)",
        passage:"地球温暖化が進む中、多くの国が再生可能エネルギーの普及に取り組んでいる。企業の中には、コスト増加をよそに、廃棄物削減や資源の再利用に力を入れているところもある。一部の反対意見につき、政策の実施が遅れているが、二度と環境破壊を繰り返すまいという強い意志が感じられる。",
        translation:"As global warming progresses, many countries are tackling the spread of renewable energy. Among companies, there are some that are putting effort into waste reduction and resource reuse, disregarding increased costs. Due to some opposing opinions, policy implementation is delayed, but a strong will not to repeat environmental destruction again can be felt.",
        questions:[
          {q:"多くの国は何に取り組んでいるか。", options:["再生可能エネルギーの普及","経済成長のみ","人口抑制","軍事力強化"], answer:0},
          {q:"一部の企業は何をよそにして廃棄物削減に力を入れているか。", options:["政府の要求","コスト増加","社員の反対","法律"], answer:1},
        ]
      },
      listening:[{jp:"台風接近につき、本日のイベントは中止いたします。", translation:"Due to the approaching typhoon, today's event is canceled.", question:"Why is the event canceled?", options:["Lack of interest","The approaching typhoon","A scheduling conflict","Budget cuts"], answer:1}],
      quiz:[
        {q:"「温暖化」の意味は？", options:["cooling","global warming","pollution","recycling"], answer:1},
        {q:"周囲の反対＿＿＿、開発を進めた。（無視して） に入るのは？", options:["をよそに","につき","まい","ものの"], answer:0},
        {q:"「再生可能」の意味は？", options:["non-renewable","renewable","disposable","limited"], answer:1},
        {q:"台風＿＿＿、本日は休業します。（〜のため、掲示） に入るのは？", options:["につき","をよそに","まい","にほかならず"], answer:0},
        {q:"「排出」の意味は？", options:["absorption","emission","reduction","storage"], answer:1},
        {q:"二度と同じ過ちは繰り返す＿＿＿。（強い否定の意志） に入るのは？", options:["まい","ざるを得ない","ものの","かのように"], answer:0},
      ]
    },
    {
      id:"n2-l6", title:"Psychology & Human Behavior",
      kanji:[
        {char:"傾", on:"ケイ", kun:"かたむ.く", meaning:"to lean, tendency", strokes:13},
        {char:"向", on:"コウ", kun:"む.く", meaning:"direction, tendency(傾向)", strokes:6},
        {char:"欲", on:"ヨク", kun:"ほ.しい", meaning:"desire", strokes:11},
        {char:"求", on:"キュウ", kun:"もと.める", meaning:"to seek, request", strokes:7},
        {char:"衝", on:"ショウ", kun:"—", meaning:"impulse, collide", strokes:15},
        {char:"動", on:"ドウ", kun:"うご.く", meaning:"move, action(行動)", strokes:11},
        {char:"意", on:"イ", kun:"—", meaning:"intention, consciousness", strokes:13},
      ],
      vocab:[
        {jp:"傾向", reading:"keikou", meaning:"tendency, trend", example:"若者にその傾向が見られる。", exampleReading:"Wakamono ni sono keikou ga mirareru.", exampleMeaning:"That tendency can be seen among young people."},
        {jp:"欲求", reading:"yokkyuu", meaning:"desire, want", example:"承認欲求が強い。", exampleReading:"Shounin yokkyuu ga tsuyoi.", exampleMeaning:"They have a strong desire for approval."},
        {jp:"衝動", reading:"shoudou", meaning:"impulse", example:"衝動買いをしてしまった。", exampleReading:"Shoudougai o shite shimatta.", exampleMeaning:"I ended up making an impulse purchase."},
        {jp:"無意識", reading:"muishiki", meaning:"unconscious", example:"無意識に手が動いた。", exampleReading:"Muishiki ni te ga ugoita.", exampleMeaning:"My hand moved unconsciously."},
        {jp:"心理", reading:"shinri", meaning:"psychology, mentality", example:"消費者の心理を分析する。", exampleReading:"Shouhisha no shinri o bunseki suru.", exampleMeaning:"To analyze consumer psychology."},
        {jp:"影響力", reading:"eikyouryoku", meaning:"influence, power to affect", example:"SNSの影響力は大きい。", exampleReading:"SNS no eikyouryoku wa ookii.", exampleMeaning:"SNS's influence is large."},
        {jp:"錯覚", reading:"sakkaku", meaning:"illusion, misperception", example:"目の錯覚かもしれない。", exampleReading:"Me no sakkaku kamoshirenai.", exampleMeaning:"It might be an optical illusion."},
      ],
      grammar:[
        {title:"～がち", pattern:"Verb(ます-stem)／Noun + がち", meaning:"'Tend to ~, apt to ~' (usually negative tendency).", example:"最近、忘れがちです。(I've been forgetful lately.)"},
        {title:"～きらいがある", pattern:"Verb(dict form)／Noun+の + きらいがある", meaning:"'Has a tendency to ~' (formal, slightly critical).", example:"彼は物事を悲観的に見るきらいがある。(He has a tendency to see things pessimistically.)"},
        {title:"～に駆られる", pattern:"Noun + に駆られる", meaning:"'Driven by ~ (an emotion/impulse)'.", example:"衝動に駆られて買ってしまった。(Driven by impulse, I ended up buying it.)"},
      ],
      reading:{
        title:"消費者心理と衝動買い (Consumer psychology and impulse buying)",
        passage:"人は不安に駆られると、衝動買いをしがちだと言われている。マーケティングでは、この消費者心理を利用する傾向がある。SNSの広告は特に影響力が強く、無意識のうちに欲求を刺激されることも多い。ただ、この傾向を過度に利用する企業は、消費者の信頼を失うきらいがある。",
        translation:"It is said that people tend to make impulse purchases when driven by anxiety. In marketing, there is a tendency to exploit this consumer psychology. SNS advertisements are particularly influential, and desires are often stimulated unconsciously. However, companies that excessively exploit this tendency have a tendency to lose consumer trust.",
        questions:[
          {q:"人はどんなときに衝動買いをしがちか。", options:["嬉しいとき","不安に駆られたとき","退屈なとき","忙しいとき"], answer:1},
          {q:"この傾向を過度に利用する企業はどうなる可能性があるか。", options:["利益が増える","消費者の信頼を失う","評判が良くなる","何も変わらない"], answer:1},
        ]
      },
      listening:[{jp:"最近、疲れているせいか、忘れ物をしがちです。", translation:"Maybe because I've been tired lately, I've been apt to forget things.", question:"What tendency is described?", options:["Being late","Forgetting things","Overspending","Oversleeping"], answer:1}],
      quiz:[
        {q:"「傾向」の意味は？", options:["result","tendency","cause","desire"], answer:1},
        {q:"最近忘れ＿＿＿です。（〜しやすい） に入るのは？", options:["がち","きらい","に駆られ","のみなら"], answer:0},
        {q:"「衝動」の意味は？", options:["calm","impulse","logic","habit"], answer:1},
        {q:"彼は悲観的に見る＿＿＿がある。（〜する傾向） に入るのは？", options:["きらい","がち","に駆られ","をよそに"], answer:0},
        {q:"「無意識」の意味は？", options:["conscious","unconscious","careful","intentional"], answer:1},
        {q:"衝動＿＿＿買ってしまった。（〜に突き動かされて） に入るのは？", options:["に駆られて","がちで","をよそに","につき"], answer:0},
      ]
    },
    {
      id:"n2-l7", title:"Education & Academic Life",
      kanji:[
        {char:"履", on:"リ", kun:"は.く", meaning:"to wear (shoes),履歴", strokes:15},
        {char:"歴", on:"レキ", kun:"—", meaning:"history, experience", strokes:14},
        {char:"卒", on:"ソツ", kun:"—", meaning:"graduate", strokes:8},
        {char:"業", on:"ギョウ", kun:"わざ", meaning:"business, occupation, graduation(卒業)", strokes:13},
        {char:"研", on:"ケン", kun:"と.ぐ", meaning:"research, polish", strokes:9},
        {char:"究", on:"キュウ", kun:"きわ.める", meaning:"investigate thoroughly", strokes:7},
        {char:"論", on:"ロン", kun:"—", meaning:"theory, thesis", strokes:15},
      ],
      vocab:[
        {jp:"履歴書", reading:"rirekisho", meaning:"resume, CV", example:"履歴書を送りました。", exampleReading:"Rirekisho o okurimashita.", exampleMeaning:"I sent my resume."},
        {jp:"卒業論文", reading:"sotsugyou ronbun", meaning:"graduation thesis", example:"卒業論文を書いています。", exampleReading:"Sotsugyou ronbun o kaite imasu.", exampleMeaning:"I'm writing my graduation thesis."},
        {jp:"研究", reading:"kenkyuu", meaning:"research", example:"環境問題を研究している。", exampleReading:"Kankyou mondai o kenkyuu shite iru.", exampleMeaning:"I'm researching environmental issues."},
        {jp:"奨学金", reading:"shougakukin", meaning:"scholarship", example:"奨学金をもらっている。", exampleReading:"Shougakukin o moratte iru.", exampleMeaning:"I receive a scholarship."},
        {jp:"進学", reading:"shingaku", meaning:"advancing to higher education", example:"大学院に進学する。", exampleReading:"Daigakuin ni shingaku suru.", exampleMeaning:"To advance to graduate school."},
        {jp:"就職", reading:"shuushoku", meaning:"finding employment", example:"来年就職します。", exampleReading:"Rainen shuushoku shimasu.", exampleMeaning:"I'll find employment next year."},
        {jp:"専攻", reading:"senkou", meaning:"academic major", example:"経済学を専攻しています。", exampleReading:"Keizaigaku o senkou shite imasu.", exampleMeaning:"I'm majoring in economics."},
      ],
      grammar:[
        {title:"～にあたって", pattern:"Noun/Verb(dict) + にあたって", meaning:"'On the occasion of / in preparing for ~' — formal, for important undertakings.", example:"就職活動を始めるにあたって、履歴書を準備する。(In starting job hunting, I prepare my resume.)"},
        {title:"～か～ないかのうちに", pattern:"Verb(dict/nai) + か + Verb(nai) + かのうちに", meaning:"'No sooner had ~ than ~' — two events happening almost simultaneously.", example:"卒業するかしないかのうちに、就職が決まった。(No sooner had I graduated than my job was decided.)"},
        {title:"～まま", pattern:"Verb(た-form)/Noun+の + まま", meaning:"'While remaining in a state ~, as it is'.", example:"進路が決まらないまま、卒業してしまった。(I graduated while my career path remained undecided.)"},
      ],
      reading:{
        title:"進路の悩み (Career worries)",
        passage:"就職活動を始めるにあたって、多くの学生が進学するか就職するか悩む。専攻を活かした仕事に就きたいと考える学生もいれば、大学院に進学して研究を続けたいと考える学生もいる。決心がつかないまま卒業を迎える人も少なくない。卒業するかしないかのうちに内定をもらう学生もいれば、なかなか決まらない学生もいる。",
        translation:"When starting job hunting, many students worry about whether to advance to higher education or find employment. Some students want a job that makes use of their major, while others want to advance to graduate school and continue research. Not a few people graduate without having made up their minds. Some students get a job offer almost the moment they graduate, while others have trouble deciding.",
        questions:[
          {q:"多くの学生が悩むことは何か。", options:["専攻を何にするか","進学するか就職するか","奨学金の額","卒業論文のテーマ"], answer:1},
          {q:"「決心がつかないまま卒業を迎える」の意味に近いのは？", options:["決心してから卒業する","決めないで卒業する","早めに就職を決める","進学だけを考える"], answer:1},
        ]
      },
      listening:[{jp:"就職活動を始めるにあたって、まず自己分析をしましょう。", translation:"In starting job hunting, let's first do self-analysis.", question:"What is suggested as a first step?", options:["Write a resume","Do self-analysis","Contact companies","Take a break"], answer:1}],
      quiz:[
        {q:"「進学」の意味は？", options:["finding employment","advancing to higher education","graduating","majoring"], answer:1},
        {q:"就職活動を始める＿＿＿、準備をする。（〜する際に） に入るのは？", options:["にあたって","かしないかのうちに","まま","をよそに"], answer:0},
        {q:"「専攻」の意味は？", options:["scholarship","academic major","thesis","résumé"], answer:1},
        {q:"進路が決まらない＿＿＿、卒業してしまった。（状態のまま） に入るのは？", options:["まま","にあたって","かのうちに","がち"], answer:0},
        {q:"「奨学金」の意味は？", options:["tuition","scholarship","salary","tax"], answer:1},
        {q:"卒業する＿＿＿しないか＿＿＿、内定をもらった。 に入るのは？", options:["か／のうちに","まま／にあたって","がち／きらい","をよそに／につき"], answer:0},
      ]
    },
    {
      id:"n2-l8", title:"Formal Writing & Argumentation",
      kanji:[
        {char:"述", on:"ジュツ", kun:"の.べる", meaning:"to state,述べる", strokes:8},
        {char:"主", on:"シュ", kun:"おも.に", meaning:"main, master", strokes:5},
        {char:"張", on:"チョウ", kun:"は.る", meaning:"to stretch, assert(主張)", strokes:11},
        {char:"反", on:"ハン", kun:"そ.る", meaning:"anti-, opposite", strokes:4},
        {char:"論", on:"ロン", kun:"—", meaning:"argument, theory", strokes:15},
        {char:"証", on:"ショウ", kun:"あかし", meaning:"proof, evidence", strokes:12},
        {char:"拠", on:"キョ", kun:"よ.る", meaning:"based on, evidence", strokes:8},
      ],
      vocab:[
        {jp:"主張", reading:"shuchou", meaning:"assertion, claim", example:"自分の主張を述べる。", exampleReading:"Jibun no shuchou o noberu.", exampleMeaning:"To state one's own claim."},
        {jp:"反論", reading:"hanron", meaning:"counter-argument", example:"相手の意見に反論する。", exampleReading:"Aite no iken ni hanron suru.", exampleMeaning:"To counter-argue the other's opinion."},
        {jp:"証拠", reading:"shouko", meaning:"evidence, proof", example:"証拠を示す必要がある。", exampleReading:"Shouko o shimesu hitsuyou ga aru.", exampleMeaning:"There's a need to present evidence."},
        {jp:"結論", reading:"ketsuron", meaning:"conclusion", example:"結論を急がないでください。", exampleReading:"Ketsuron o isoganaide kudasai.", exampleMeaning:"Please don't rush to a conclusion."},
        {jp:"述べる", reading:"noberu", meaning:"to state, express", example:"意見を述べる。", exampleReading:"Iken o noberu.", exampleMeaning:"To state an opinion."},
        {jp:"要旨", reading:"youshi", meaning:"summary, gist", example:"論文の要旨をまとめる。", exampleReading:"Ronbun no youshi o matomeru.", exampleMeaning:"To summarize the gist of the thesis."},
        {jp:"客観的", reading:"kyakkanteki", meaning:"objective", example:"客観的なデータが必要だ。", exampleReading:"Kyakkanteki na deeta ga hitsuyou da.", exampleMeaning:"Objective data is necessary."},
      ],
      grammar:[
        {title:"～と考えられる", pattern:"Plain form + と考えられる", meaning:"'It can be thought/considered that ~' — a common academic/formal hedge.", example:"この結果は妥当だと考えられる。(This result can be considered valid.)"},
        {title:"～に違いない", pattern:"Plain form + に違いない", meaning:"'Must be ~, no doubt about it' — strong conviction based on evidence.", example:"証拠から見て、彼が犯人に違いない。(Judging from the evidence, he must be the culprit.)"},
        {title:"～と言わざるを得ない", pattern:"Plain form + と言わざるを得ない", meaning:"'One cannot help but say ~' — a strong, somewhat formal conclusion.", example:"この主張には根拠が乏しいと言わざるを得ない。(One cannot help but say this argument lacks grounding.)"},
      ],
      reading:{
        title:"論文の書き方 (How to write an academic paper)",
        passage:"論文を書くときは、まず自分の主張を明確に述べることが大切だ。次に、客観的な証拠をもとに主張を裏付ける必要がある。反論を予想し、それに対する答えも用意しておくと説得力が増すと考えられる。根拠が乏しい主張は、説得力を欠くと言わざるを得ない。",
        translation:"When writing a paper, it's important to first clearly state your own claim. Next, you need to back up your claim with objective evidence. It can be considered that persuasiveness increases if you anticipate counter-arguments and prepare answers to them as well. A claim with scant grounding, one cannot help but say, lacks persuasiveness.",
        questions:[
          {q:"論文を書くとき、最初に何をすべきか。", options:["証拠を集める","主張を明確に述べる","反論を書く","結論を書く"], answer:1},
          {q:"説得力を増すために何をしておくとよいか。", options:["長く書く","反論を予想して答えを用意する","主張を曖昧にする","証拠を省略する"], answer:1},
        ]
      },
      listening:[{jp:"この主張には十分な証拠がないと言わざるを得ません。", translation:"One cannot help but say this claim lacks sufficient evidence.", question:"What is the speaker's assessment?", options:["The claim is well-supported","The claim lacks evidence","The claim is irrelevant","The claim is too long"], answer:1}],
      quiz:[
        {q:"「主張」の意味は？", options:["conclusion","assertion/claim","evidence","summary"], answer:1},
        {q:"この結果は妥当だ＿＿＿。（〜と思われる） に入るのは？", options:["と考えられる","に違いない","と言わざるを得ない","がち"], answer:0},
        {q:"「証拠」の意味は？", options:["conclusion","evidence","claim","summary"], answer:1},
        {q:"彼が犯人＿＿＿。（確信） に入るのは？", options:["に違いない","と考えられる","がち","をよそに"], answer:0},
        {q:"「客観的」の反対語は？", options:["主観的","結論的","論理的","具体的"], answer:0},
        {q:"根拠が乏しいと＿＿＿。（そう言うしかない） に入るのは？", options:["言わざるを得ない","言うがちだ","言うきらいがある","言うに違いない"], answer:0},
      ]
    },
    {
      id:"n2-l9", title:"International Relations & Diplomacy",
      kanji:[
        {char:"外", on:"ガイ", kun:"そと", meaning:"outside", strokes:5},
        {char:"交", on:"コウ", kun:"まじ.わる", meaning:"exchange, cross", strokes:6},
        {char:"同", on:"ドウ", kun:"おな.じ", meaning:"same", strokes:6},
        {char:"盟", on:"メイ", kun:"—", meaning:"alliance", strokes:13},
        {char:"協", on:"キョウ", kun:"—", meaning:"cooperation", strokes:8},
        {char:"定", on:"テイ", kun:"さだ.める", meaning:"decide, fixed", strokes:8},
        {char:"渉", on:"ショウ", kun:"—", meaning:"negotiate", strokes:11},
        {char:"摩", on:"マ", kun:"—", meaning:"friction", strokes:15},
      ],
      vocab:[
        {jp:"外交", reading:"gaikou", meaning:"diplomacy", example:"外交関係を築く。", exampleReading:"Gaikou kankei o kizuku.", exampleMeaning:"To build diplomatic relations."},
        {jp:"同盟", reading:"doumei", meaning:"alliance", example:"同盟を結ぶ。", exampleReading:"Doumei o musubu.", exampleMeaning:"To form an alliance."},
        {jp:"協定", reading:"kyoutei", meaning:"agreement, pact", example:"貿易協定を結ぶ。", exampleReading:"Boueki kyoutei o musubu.", exampleMeaning:"To conclude a trade agreement."},
        {jp:"交渉", reading:"koushou", meaning:"negotiation", example:"交渉が続いている。", exampleReading:"Koushou ga tsuzuite iru.", exampleMeaning:"Negotiations are continuing."},
        {jp:"摩擦", reading:"masatsu", meaning:"friction, conflict", example:"貿易摩擦が起きている。", exampleReading:"Boueki masatsu ga okite iru.", exampleMeaning:"Trade friction is occurring."},
        {jp:"制裁", reading:"seisai", meaning:"sanctions", example:"経済制裁を科す。", exampleReading:"Keizai seisai o kasu.", exampleMeaning:"To impose economic sanctions."},
        {jp:"首脳", reading:"shunou", meaning:"head of state, leader", example:"首脳会談が行われた。", exampleReading:"Shunou kaidan ga okonawareta.", exampleMeaning:"A summit was held."},
        {jp:"対立", reading:"tairitsu", meaning:"confrontation, opposition", example:"両国の対立が続く。", exampleReading:"Ryoukoku no tairitsu ga tsuzuku.", exampleMeaning:"The confrontation between the two countries continues."},
      ],
      grammar:[
        {title:"～に踏み切る", pattern:"Noun + に踏み切る", meaning:"'To go ahead with, take the plunge on' a bold decision.", example:"政府は制裁に踏み切った。(The government went ahead with sanctions.)"},
        {title:"～を強いられる", pattern:"Noun + を強いられる", meaning:"'Be forced into ~'.", example:"両国は妥協を強いられた。(Both countries were forced into compromise.)"},
        {title:"～のいかんを問わず", pattern:"Noun + のいかんを問わず", meaning:"'Regardless of ~'.", example:"結果のいかんを問わず、交渉は続く。(Regardless of the outcome, negotiations continue.)"},
      ],
      reading:{
        title:"二国間の交渉 (Bilateral negotiations)",
        passage:"両国の間で貿易を巡る摩擦が続いている。政府はついに制裁に踏み切った。首脳同士の会談でも対立は解消されず、双方が妥協を強いられる形となった。結果のいかんを問わず、今後も交渉は続けられる見通しだ。",
        translation:"Friction over trade between the two countries has continued. The government finally went ahead with sanctions. Even in the summit between the heads of state, the confrontation was not resolved, and both sides ended up being forced into compromise. Regardless of the outcome, it is expected that negotiations will continue in the future.",
        questions:[
          {q:"政府は最終的に何をしましたか。", options:["同盟を結んだ","制裁に踏み切った","交渉をやめた","協定を破棄した"], answer:1},
          {q:"首脳会談の結果はどうでしたか。", options:["対立が解消した","対立は解消されず妥協を強いられた","同盟が結ばれた","何も変わらなかった"], answer:1},
        ]
      },
      listening:[{jp:"結果のいかんを問わず、交渉は続けられます。", translation:"Regardless of the outcome, negotiations will continue.", question:"What will happen regardless of the result?", options:["Negotiations will stop","Negotiations will continue","A treaty will be signed","Sanctions will end"], answer:1}],
      quiz:[
        {q:"「外交」の意味は？", options:["war","diplomacy","trade","sanctions"], answer:1},
        {q:"政府は制裁に＿＿＿。（思い切って実行する）", options:["踏み切った","強いられた","越した","基づいた"], answer:0},
        {q:"「摩擦」の意味は？", options:["cooperation","friction","alliance","negotiation"], answer:1},
        {q:"両国は妥協を＿＿＿。（強制される）", options:["強いられた","踏み切った","いかんを問わず","に越した"], answer:0},
        {q:"「交渉」の意味は？", options:["war","negotiation","alliance","sanction"], answer:1},
        {q:"結果の＿＿＿、交渉は続く。（〜に関係なく）", options:["いかんを問わず","を強いられ","に踏み切り","に越したことなく"], answer:0},
      ]
    },
    {
      id:"n2-l10", title:"Urban Development & Infrastructure",
      kanji:[
        {char:"都", on:"ト", kun:"みやこ", meaning:"capital, metropolis", strokes:11},
        {char:"市", on:"シ", kun:"いち", meaning:"city, market", strokes:5},
        {char:"建", on:"ケン", kun:"た.てる", meaning:"to build", strokes:9},
        {char:"築", on:"チク", kun:"きず.く", meaning:"to construct", strokes:16},
        {char:"設", on:"セツ", kun:"もう.ける", meaning:"to establish", strokes:11},
        {char:"計", on:"ケイ", kun:"はか.る", meaning:"plan, measure", strokes:9},
        {char:"施", on:"シ", kun:"ほどこ.す", meaning:"conduct, facility", strokes:9},
        {char:"街", on:"ガイ", kun:"まち", meaning:"town, street", strokes:12},
      ],
      vocab:[
        {jp:"都市", reading:"toshi", meaning:"city", example:"大都市に住む。", exampleReading:"Daitoshi ni sumu.", exampleMeaning:"To live in a big city."},
        {jp:"建築", reading:"kenchiku", meaning:"architecture, construction", example:"建築に興味がある。", exampleReading:"Kenchiku ni kyoumi ga aru.", exampleMeaning:"To be interested in architecture."},
        {jp:"設計", reading:"sekkei", meaning:"design, planning", example:"ビルを設計する。", exampleReading:"Biru o sekkei suru.", exampleMeaning:"To design a building."},
        {jp:"施設", reading:"shisetsu", meaning:"facility", example:"新しい施設ができた。", exampleReading:"Atarashii shisetsu ga dekita.", exampleMeaning:"A new facility was built."},
        {jp:"再開発", reading:"saikaihatsu", meaning:"redevelopment", example:"駅前を再開発する。", exampleReading:"Ekimae o saikaihatsu suru.", exampleMeaning:"To redevelop the area in front of the station."},
        {jp:"景観", reading:"keikan", meaning:"townscape, scenery", example:"景観を守る。", exampleReading:"Keikan o mamoru.", exampleMeaning:"To protect the townscape."},
        {jp:"インフラ", reading:"infura", meaning:"infrastructure", example:"インフラを整備する。", exampleReading:"Infura o seibi suru.", exampleMeaning:"To develop infrastructure."},
        {jp:"渋滞", reading:"juutai", meaning:"traffic congestion", example:"渋滞に巻き込まれた。", exampleReading:"Juutai ni makikomareta.", exampleMeaning:"I got caught in traffic."},
      ],
      grammar:[
        {title:"～がてら", pattern:"Verb(ます-stem)／Noun + がてら", meaning:"'While doing ~, on the occasion of ~' — combining two purposes.", example:"散歩がてら、新しい施設を見に行った。(While taking a walk, I went to see the new facility.)"},
        {title:"～に先立ち", pattern:"Noun／Verb(dict) + に先立ち", meaning:"'Prior to ~' — before an important event (formal).", example:"再開発に先立ち、住民説明会が開かれた。(Prior to the redevelopment, a resident briefing was held.)"},
        {title:"～見込みだ", pattern:"Verb(dict form) + 見込みだ", meaning:"'Expected/projected to ~'.", example:"来年完成する見込みだ。(It is expected to be completed next year.)"},
      ],
      reading:{
        title:"都市の再開発計画 (Urban redevelopment plan)",
        passage:"この地域では、大規模な再開発が進められている。工事に先立ち、住民説明会が開かれ、景観への影響が話し合われた。新しい施設は来年完成する見込みだ。散歩がてら現場を見に行ったが、以前とは全く違う街並みになっていて驚いた。",
        translation:"In this area, large-scale redevelopment is being carried out. Prior to construction, a resident briefing was held, and the impact on the townscape was discussed. The new facility is expected to be completed next year. I went to see the site while taking a walk, and I was surprised to find the streetscape had become completely different from before.",
        questions:[
          {q:"工事の前に何が行われましたか。", options:["完成式","住民説明会","渋滞調査","インフラ点検"], answer:1},
          {q:"新しい施設はいつ完成する見込みですか。", options:["今年","来年","再来年","未定"], answer:1},
        ]
      },
      listening:[{jp:"新しい施設は来年完成する見込みです。", translation:"The new facility is expected to be completed next year.", question:"When is completion expected?", options:["This year","Next year","In two years","Unknown"], answer:1}],
      quiz:[
        {q:"「建築」の意味は？", options:["destruction","architecture/construction","demolition","decoration"], answer:1},
        {q:"散歩＿＿＿現場を見に行った。（〜のついでに）", options:["がてら","に先立ち","見込みで","をよそに"], answer:0},
        {q:"「再開発」の意味は？", options:["first development","redevelopment","no development","small development"], answer:1},
        {q:"工事＿＿＿、説明会が開かれた。（〜の前に、フォーマル）", options:["に先立ち","がてら","見込みで","に伴い"], answer:0},
        {q:"「景観」の意味は？", options:["population","townscape/view","traffic","infrastructure"], answer:1},
        {q:"来年完成する＿＿＿だ。（予定・予想）", options:["見込み","がてら","に先立ち","をよそに"], answer:0},
      ]
    },
    {
      id:"n2-l11", title:"Media & Entertainment Industry",
      kanji:[
        {char:"演", on:"エン", kun:"—", meaning:"to perform", strokes:14},
        {char:"監", on:"カン", kun:"—", meaning:"to supervise", strokes:15},
        {char:"督", on:"トク", kun:"—", meaning:"director, supervise", strokes:13},
        {char:"脚", on:"キャク", kun:"—", meaning:"leg, script (脚本)", strokes:11},
        {char:"俳", on:"ハイ", kun:"—", meaning:"actor", strokes:10},
        {char:"優", on:"ユウ", kun:"やさ.しい", meaning:"actor, superior, gentle", strokes:17},
        {char:"撮", on:"サツ", kun:"と.る", meaning:"to film, photograph", strokes:15},
        {char:"興", on:"コウ", kun:"おこ.る", meaning:"to prosper, entertain", strokes:16},
      ],
      vocab:[
        {jp:"演出", reading:"enshutsu", meaning:"directing, staging", example:"演出が素晴らしい。", exampleReading:"Enshutsu ga subarashii.", exampleMeaning:"The directing is wonderful."},
        {jp:"監督", reading:"kantoku", meaning:"director, supervisor", example:"有名な監督の作品だ。", exampleReading:"Yuumei na kantoku no sakuhin da.", exampleMeaning:"It's a work by a famous director."},
        {jp:"脚本", reading:"kyakuhon", meaning:"script, screenplay", example:"脚本を書く。", exampleReading:"Kyakuhon o kaku.", exampleMeaning:"To write a script."},
        {jp:"俳優", reading:"haiyuu", meaning:"actor", example:"人気の俳優が出演する。", exampleReading:"Ninki no haiyuu ga shutsuen suru.", exampleMeaning:"A popular actor appears in it."},
        {jp:"撮影", reading:"satsuei", meaning:"filming", example:"撮影が終わった。", exampleReading:"Satsuei ga owatta.", exampleMeaning:"Filming has finished."},
        {jp:"興行収入", reading:"kougyou shuunyuu", meaning:"box office revenue", example:"興行収入が伸びている。", exampleReading:"Kougyou shuunyuu ga nobite iru.", exampleMeaning:"Box office revenue is growing."},
        {jp:"配信", reading:"haishin", meaning:"streaming, distribution", example:"動画を配信する。", exampleReading:"Douga o haishin suru.", exampleMeaning:"To stream a video."},
        {jp:"話題作", reading:"wadaisaku", meaning:"a much-talked-about work", example:"今年の話題作だ。", exampleReading:"Kotoshi no wadaisaku da.", exampleMeaning:"It's this year's most talked-about work."},
      ],
      grammar:[
        {title:"～と相まって", pattern:"Noun + と相まって", meaning:"'Combined with ~', compounding an effect.", example:"脚本の良さと相まって、俳優の演技が光った。(Combined with the good script, the actors' performances shined.)"},
        {title:"～にしては", pattern:"Noun／Plain form + にしては", meaning:"'For ~, considering ~' — a result surprising given a certain fact.", example:"新人にしては素晴らしい演技だ。(For a newcomer, it's a wonderful performance.)"},
        {title:"～てからというもの", pattern:"Verb(て-form) + からというもの", meaning:"'Ever since ~' — marks a lasting change that followed an event.", example:"その映画が公開されてからというもの、話題が絶えない。(Ever since that movie was released, the topic never stops coming up.)"},
      ],
      reading:{
        title:"話題作の裏側 (Behind the scenes of a hit work)",
        passage:"この映画は、脚本の素晴らしさと相まって、大きな話題を呼んだ。新人監督にしては、演出が非常に丁寧だと評価されている。撮影が終わってからというもの、俳優たちの人気は上がり続けている。配信サービスでも興行収入は好調だ。",
        translation:"This movie, combined with the excellent script, generated a lot of buzz. It's been praised as remarkably careful directing for a new director. Ever since filming ended, the actors' popularity has continued to rise. Box office revenue is also strong on streaming services.",
        questions:[
          {q:"この映画が話題になった理由の一つは何ですか。", options:["俳優が有名だから","脚本の素晴らしさ","配信がないから","興行収入が悪いから"], answer:1},
          {q:"監督についてどう評価されていますか。", options:["経験不足で下手","新人にしては丁寧","全く評価されていない","有名すぎる"], answer:1},
        ]
      },
      listening:[{jp:"その映画が公開されてからというもの、話題が絶えません。", translation:"Ever since that movie was released, the topic never stops coming up.", question:"What has happened since the release?", options:["It was forgotten quickly","It remains a constant topic","It was banned","Nobody watched it"], answer:1}],
      quiz:[
        {q:"「脚本」の意味は？", options:["actor","script","director","filming"], answer:1},
        {q:"素晴らしい脚本と＿＿＿、演技が光った。（〜と一緒になって）", options:["相まって","にしては","からというもの","を問わず"], answer:0},
        {q:"「監督」の意味は？", options:["actor","director","script","producer"], answer:1},
        {q:"新人＿＿＿、素晴らしい演技だ。（〜の割には）", options:["にしては","と相まって","からというもの","を通じて"], answer:0},
        {q:"「俳優」の意味は？", options:["director","actor","script","producer"], answer:1},
        {q:"映画が公開されて＿＿＿、話題が絶えない。（〜して以来）", options:["からというもの","にしては","と相まって","を余儀なくされ"], answer:0},
      ]
    },
    {
      id:"n2-l12", title:"Health Policy & Aging Society",
      kanji:[
        {char:"介", on:"カイ", kun:"—", meaning:"to intervene, care", strokes:4},
        {char:"護", on:"ゴ", kun:"—", meaning:"to protect, care", strokes:20},
        {char:"福", on:"フク", kun:"—", meaning:"good fortune, welfare", strokes:13},
        {char:"祉", on:"シ", kun:"—", meaning:"welfare", strokes:8},
        {char:"療", on:"リョウ", kun:"—", meaning:"medical treatment", strokes:17},
        {char:"保", on:"ホ", kun:"たも.つ", meaning:"to protect, maintain", strokes:9},
        {char:"険", on:"ケン", kun:"—", meaning:"insurance, risk", strokes:11},
        {char:"負", on:"フ", kun:"ま.ける", meaning:"burden, to lose", strokes:9},
      ],
      vocab:[
        {jp:"介護", reading:"kaigo", meaning:"nursing care", example:"祖母の介護をする。", exampleReading:"Sobo no kaigo o suru.", exampleMeaning:"To provide nursing care for my grandmother."},
        {jp:"福祉", reading:"fukushi", meaning:"welfare", example:"社会福祉を充実させる。", exampleReading:"Shakai fukushi o juujitsu saseru.", exampleMeaning:"To enhance social welfare."},
        {jp:"医療", reading:"iryou", meaning:"medical care", example:"医療費が上がった。", exampleReading:"Iryouhi ga agatta.", exampleMeaning:"Medical costs went up."},
        {jp:"保険", reading:"hoken", meaning:"insurance", example:"健康保険に入る。", exampleReading:"Kenkou hoken ni hairu.", exampleMeaning:"To enroll in health insurance."},
        {jp:"介護士", reading:"kaigoshi", meaning:"caregiver", example:"介護士として働く。", exampleReading:"Kaigoshi toshite hataraku.", exampleMeaning:"To work as a caregiver."},
        {jp:"認知症", reading:"ninchishou", meaning:"dementia", example:"認知症の症状が出る。", exampleReading:"Ninchishou no shoujou ga deru.", exampleMeaning:"Symptoms of dementia appear."},
        {jp:"高齢者", reading:"koureisha", meaning:"elderly person", example:"高齢者を支援する。", exampleReading:"Koureisha o shien suru.", exampleMeaning:"To support elderly people."},
        {jp:"負担", reading:"futan", meaning:"burden", example:"経済的な負担が大きい。", exampleReading:"Keizaiteki na futan ga ookii.", exampleMeaning:"The financial burden is heavy."},
      ],
      grammar:[
        {title:"～べく (in order to, formal)", pattern:"Verb(dict form) + べく", meaning:"'In order to ~' — formal, purposeful.", example:"介護の負担を減らすべく、新しい制度が作られた。(A new system was created in order to reduce the burden of caregiving.)"},
        {title:"～との声がある", pattern:"Sentence(plain) + との声がある", meaning:"'There are voices saying that ~' — reports an existing opinion.", example:"保険料が高すぎるとの声がある。(There are voices saying insurance premiums are too high.)"},
        {title:"～に迫られる", pattern:"Noun + に迫られる", meaning:"'Be driven/pressed by ~' urgent necessity.", example:"介護の必要に迫られて、仕事を辞めた。(Driven by the necessity of caregiving, they quit their job.)"},
      ],
      reading:{
        title:"介護制度の課題 (Challenges of the nursing care system)",
        passage:"高齢化が進む中、介護の負担を減らすべく、新しい福祉制度が作られた。しかし、保険料が高すぎるとの声がある。介護の必要に迫られて仕事を辞める人も少なくなく、社会全体で支える仕組みが求められている。",
        translation:"As aging progresses, a new welfare system was created in order to reduce the burden of caregiving. However, there are voices saying insurance premiums are too high. There are also not a few people who quit their jobs, driven by the necessity of providing care, and a mechanism for society as a whole to provide support is needed.",
        questions:[
          {q:"新しい制度は何のために作られましたか。", options:["税金を増やすため","介護の負担を減らすため","病院を減らすため","高齢者を減らすため"], answer:1},
          {q:"一部の人はなぜ仕事を辞めますか。", options:["給料が安いから","介護の必要に迫られて","病気だから","定年だから"], answer:1},
        ]
      },
      listening:[{jp:"介護の必要に迫られて、仕事を辞める人が増えています。", translation:"The number of people quitting their jobs, driven by the necessity of caregiving, is increasing.", question:"Why are people quitting jobs?", options:["Low salary","Necessity of caregiving","Company closure","Retirement age"], answer:1}],
      quiz:[
        {q:"「介護」の意味は？", options:["insurance","nursing care","welfare policy","medical treatment"], answer:1},
        {q:"負担を減らす＿＿＿、制度が作られた。（〜するために、文語）", options:["べく","との声がある","に迫られて","を余儀なくされ"], answer:0},
        {q:"「保険」の意味は？", options:["welfare","insurance","care","tax"], answer:1},
        {q:"保険料が高すぎる＿＿＿。（〜という意見がある）", options:["との声がある","べく","に迫られて","にしては"], answer:0},
        {q:"「福祉」の意味は？", options:["welfare","insurance","medicine","tax"], answer:0},
        {q:"介護の必要に＿＿＿、仕事を辞めた。（やむを得ず）", options:["迫られて","べくして","との声で","にしては"], answer:0},
      ]
    },
  ]
};

/* ================= N1 — ADVANCED ================= */
NIHONGO_DATA.N1 = {
  name:"N1", title:"Advanced", color:"n1",
  tagline:"The final gate — literary nuance, editorials, and native-level command.",
  hours:"900 hrs", kanjiGoal:2000, vocabGoal:10000, grammarGoal:240,
  lessons:[
    {
      id:"n1-l1", title:"Editorial & Argumentative Writing",
      kanji:[
        {char:"逸", on:"イツ", kun:"—", meaning:"deviate, excel", strokes:11},
        {char:"脱", on:"ダツ", kun:"ぬ.ぐ", meaning:"to escape, remove", strokes:11},
        {char:"払", on:"フツ", kun:"はら.う", meaning:"to pay, wipe away", strokes:5},
        {char:"拭", on:"ショク", kun:"ぬぐ.う", meaning:"to wipe", strokes:6},
        {char:"顕", on:"ケン", kun:"あき.らか", meaning:"evident", strokes:18},
        {char:"憂", on:"ユウ", kun:"うれ.える", meaning:"grief, melancholy", strokes:15},
        {char:"慮", on:"リョ", kun:"—", meaning:"consideration", strokes:15},
      ],
      vocab:[
        {jp:"逸脱", reading:"itsudatsu", meaning:"deviation", example:"規則から逸脱する。", exampleReading:"Kisoku kara itsudatsu suru.", exampleMeaning:"To deviate from the rules."},
        {jp:"払拭", reading:"fusshoku", meaning:"wipe away, dispel", example:"不安を払拭する。", exampleReading:"Fuan o fusshoku suru.", exampleMeaning:"To dispel anxiety."},
        {jp:"顕在化", reading:"kenzaika", meaning:"become apparent/manifest", example:"問題が顕在化する。", exampleReading:"Mondai ga kenzaika suru.", exampleMeaning:"The problem becomes apparent."},
        {jp:"憂慮", reading:"yuuryo", meaning:"concern, apprehension", example:"事態を憂慮している。", exampleReading:"Jitai o yuuryo shite iru.", exampleMeaning:"I am concerned about the situation."},
        {jp:"喫緊", reading:"kikkin", meaning:"pressing, urgent", example:"喫緊の課題だ。", exampleReading:"Kikkin no kadai da.", exampleMeaning:"It's a pressing issue."},
        {jp:"是非を問う", reading:"zehi o tou", meaning:"to question the rights and wrongs (of something)", example:"政策の是非を問う。", exampleReading:"Seisaku no zehi o tou.", exampleMeaning:"To question the merits of the policy."},
        {jp:"看過", reading:"kanka", meaning:"overlooking, letting pass", example:"この問題は看過できない。", exampleReading:"Kono mondai wa kanka dekinai.", exampleMeaning:"This problem cannot be overlooked."},
      ],
      grammar:[
        {title:"～んがため", pattern:"Verb(ない-stem) + んがため", meaning:"'In order to ~' (literary, formal purpose).", example:"目標を達成せんがため努力する。(One strives in order to achieve the goal.)"},
        {title:"～べからざる", pattern:"Verb(dict form) + べからざる + Noun", meaning:"'Must-not / indispensable' — literary noun modifier.", example:"欠くべからざる存在。(An indispensable presence.)"},
        {title:"～とは言わないまでも", pattern:"Noun/Plain form + とは言わないまでも", meaning:"'Not going so far as to say ~, but at least ~'.", example:"完璧とは言わないまでも、十分な出来だ。(It's not perfect, but it's a satisfactory result.)"},
      ],
      reading:{
        title:"社会問題の是非を問う (Questioning the merits of a social issue)",
        passage:"この政策が規則から逸脱しているとは言わないまでも、看過できない問題を含んでいることは事実である。国民の不安を払拭せんがため、政府は説明責任を果たすべからざる立場にある。潜在していた矛盾が顕在化しつつある今、事態を憂慮する声は喫緊の課題として受け止められるべきだろう。",
        translation:"While one might not go so far as to say this policy deviates from the rules, it is a fact that it contains issues that cannot be overlooked. In order to dispel public anxiety, the government is in a position where it must fulfill its accountability. Now that latent contradictions are becoming apparent, voices of concern about the situation should be received as a pressing issue.",
        questions:[
          {q:"この文章で「看過できない」とされているのは何か。", options:["政策の名前","政策に含まれる問題","国民の人数","政府の予算"], answer:1},
          {q:"政府はどんな立場にあると述べられているか。", options:["説明責任を果たすべからざる立場","何もしなくてよい立場","批判を無視できる立場","政策を撤回すべき立場"], answer:0},
        ]
      },
      listening:[{jp:"この問題は看過できないほど深刻化しています。", translation:"This problem has become so serious it cannot be overlooked.", question:"What is being said about the problem?", options:["It's minor and can wait","It's too serious to overlook","It has already been solved","It doesn't concern the public"], answer:1}],
      quiz:[
        {q:"「逸脱」の意味は？", options:["compliance","deviation","concern","evidence"], answer:1},
        {q:"目標を達成＿＿＿ため努力する。（〜するために、文語） に入るのは？", options:["せん","べから","とは言わない","にほかならない"], answer:0},
        {q:"「払拭」の意味は？", options:["to create","to wipe away/dispel","to hide","to ignore"], answer:1},
        {q:"完璧＿＿＿、十分な出来だ。（〜とまでは言えないが） に入るのは？", options:["とは言わないまでも","べからざる","んがため","に違いない"], answer:0},
        {q:"「看過」の意味は？", options:["careful examination","overlooking, letting pass","strong opposition","full agreement"], answer:1},
        {q:"「憂慮」の意味は？", options:["joy","concern/apprehension","surprise","indifference"], answer:1},
      ]
    },
    {
      id:"n1-l2", title:"Literary & Nuanced Expression",
      kanji:[
        {char:"謙", on:"ケン", kun:"へりくだ.る", meaning:"humble", strokes:17},
        {char:"虚", on:"キョ", kun:"むな.しい", meaning:"empty, humble(謙虚)", strokes:11},
        {char:"傲", on:"ゴウ", kun:"おご.る", meaning:"arrogant", strokes:13},
        {char:"慢", on:"マン", kun:"—", meaning:"pride, laziness", strokes:14},
        {char:"卑", on:"ヒ", kun:"いや.しい", meaning:"lowly, mean", strokes:9},
        {char:"屈", on:"クツ", kun:"—", meaning:"bend, yield", strokes:8},
        {char:"寛", on:"カン", kun:"—", meaning:"lenient, generous", strokes:13},
      ],
      vocab:[
        {jp:"謙虚", reading:"kenkyo", meaning:"humble, modest", example:"謙虚な態度で臨む。", exampleReading:"Kenkyo na taido de nozomu.", exampleMeaning:"To approach with a humble attitude."},
        {jp:"傲慢", reading:"gouman", meaning:"arrogant", example:"傲慢な態度が反感を買う。", exampleReading:"Gouman na taido ga hankan o kau.", exampleMeaning:"An arrogant attitude invites resentment."},
        {jp:"卑屈", reading:"hikutsu", meaning:"servile, self-deprecating", example:"卑屈にならないでください。", exampleReading:"Hikutsu ni naranaide kudasai.", exampleMeaning:"Please don't be servile."},
        {jp:"寛容", reading:"kanyou", meaning:"tolerance, generosity", example:"他者に寛容であるべきだ。", exampleReading:"Tasha ni kanyou de aru beki da.", exampleMeaning:"One should be tolerant of others."},
        {jp:"矜持", reading:"kyouji", meaning:"pride, self-respect (literary)", example:"職人としての矜持を持つ。", exampleReading:"Shokunin toshite no kyouji o motsu.", exampleMeaning:"To hold pride as a craftsman."},
        {jp:"揺るぎない", reading:"yuruginai", meaning:"unwavering, unshakable", example:"揺るぎない信念を持つ。", exampleReading:"Yuruginai shinnen o motsu.", exampleMeaning:"To hold an unwavering belief."},
        {jp:"含蓄", reading:"ganchiku", meaning:"depth of meaning, implication", example:"含蓄のある言葉だ。", exampleReading:"Ganchiku no aru kotoba da.", exampleMeaning:"It's a word with depth of meaning."},
      ],
      grammar:[
        {title:"～にたえない", pattern:"Verb(dict form)／Noun + にたえない", meaning:"'Cannot bear to ~ / extremely ~' (formal, emotional emphasis).", example:"感謝の念にたえません。(I cannot express how grateful I am.)"},
        {title:"～ならでは", pattern:"Noun + ならでは", meaning:"'Uniquely characteristic of ~'.", example:"職人ならではの技術。(A technique unique to craftsmen.)"},
        {title:"～きらいがある (literary reinforcement)", pattern:"Verb(dict)／Noun+の + きらいがある", meaning:"Reinforces the N2 pattern in a more literary register — 'tends to ~'.", example:"謙虚さのあまり、卑屈になるきらいがある。(Out of excessive humility, one tends to become servile.)"},
      ],
      reading:{
        title:"謙虚さと矜持 (Humility and pride)",
        passage:"真に謙虚な人は、卑屈になるきらいがある人とは異なる。謙虚さとは、自分の限界を知りつつも、揺るぎない矜持を失わないことにほかならない。一方、傲慢さは他者への寛容さを欠く態度から生まれる。この違いを理解することは、感慨にたえない人生の教訓ならではの含蓄を持つ。",
        translation:"A truly humble person is different from someone who tends to become servile. Humility is nothing other than not losing one's unwavering pride while knowing one's limits. Arrogance, on the other hand, arises from an attitude that lacks tolerance toward others. Understanding this difference has a depth of meaning unique to a life lesson that moves one deeply.",
        questions:[
          {q:"筆者によれば、謙虚さとは何か。", options:["自分を卑下すること","限界を知りつつ矜持を失わないこと","他人に厳しくすること","何も主張しないこと"], answer:1},
          {q:"傲慢さはどこから生まれるとされているか。", options:["謙虚さの欠如のみ","他者への寛容さを欠く態度","貧しさ","経験不足"], answer:1},
        ]
      },
      listening:[{jp:"謙虚さのあまり、卑屈になるきらいがある人もいます。", translation:"There are also people who, out of excessive humility, tend to become servile.", question:"What tendency is being described?", options:["Becoming arrogant","Becoming servile from too much humility","Becoming confident","Becoming indifferent"], answer:1}],
      quiz:[
        {q:"「謙虚」の意味は？", options:["arrogant","humble/modest","servile","tolerant"], answer:1},
        {q:"感謝の念＿＿＿ません。（強い感情、耐えられないほど） に入るのは？", options:["にたえ","ならでは","きらいが","んがため"], answer:0},
        {q:"「傲慢」の意味は？", options:["humble","arrogant","tolerant","servile"], answer:1},
        {q:"職人＿＿＿技術。（〜特有の） に入るのは？", options:["ならでは","にたえない","べからざる","をよそに"], answer:0},
        {q:"「寛容」の意味は？", options:["strictness","tolerance/generosity","pride","deviation"], answer:1},
        {q:"「卑屈」の意味は？", options:["proud","servile/self-deprecating","tolerant","arrogant"], answer:1},
      ]
    },
    {
      id:"n1-l3", title:"Politics, Law & Governance",
      kanji:[
        {char:"賄", on:"ワイ", kun:"まかな.う", meaning:"bribe, provide for", strokes:13},
        {char:"賂", on:"ロ", kun:"—", meaning:"bribery", strokes:13},
        {char:"疑", on:"ギ", kun:"うたが.う", meaning:"doubt, suspicion", strokes:14},
        {char:"惑", on:"ワク", kun:"まど.う", meaning:"bewilderment, perplexity", strokes:12},
        {char:"訴", on:"ソ", kun:"うった.える", meaning:"to sue, appeal", strokes:12},
        {char:"訟", on:"ショウ", kun:"—", meaning:"lawsuit(訴訟)", strokes:11},
        {char:"審", on:"シン", kun:"—", meaning:"judge, examine", strokes:15},
      ],
      vocab:[
        {jp:"賄賂", reading:"wairo", meaning:"bribe", example:"賄賂を受け取った疑いがある。", exampleReading:"Wairo o uketotta utagai ga aru.", exampleMeaning:"There is suspicion of having received a bribe."},
        {jp:"疑惑", reading:"giwaku", meaning:"suspicion, doubt", example:"疑惑が浮上した。", exampleReading:"Giwaku ga fujou shita.", exampleMeaning:"Suspicion has surfaced."},
        {jp:"訴訟", reading:"soshou", meaning:"lawsuit, litigation", example:"訴訟を起こす。", exampleReading:"Soshou o okosu.", exampleMeaning:"To file a lawsuit."},
        {jp:"審議", reading:"shingi", meaning:"deliberation", example:"国会で審議される。", exampleReading:"Kokkai de shingi sareru.", exampleMeaning:"It will be deliberated in the Diet."},
        {jp:"汚職", reading:"oshoku", meaning:"corruption", example:"汚職事件が発覚した。", exampleReading:"Oshoku jiken ga hakkaku shita.", exampleMeaning:"A corruption scandal came to light."},
        {jp:"弁明", reading:"benmei", meaning:"explanation, self-defense (verbal)", example:"弁明の機会を与える。", exampleReading:"Benmei no kikai o ataeru.", exampleMeaning:"To give an opportunity to explain."},
        {jp:"辞任", reading:"jinin", meaning:"resignation (from a post)", example:"大臣が辞任した。", exampleReading:"Daijin ga jinin shita.", exampleMeaning:"The minister resigned."},
      ],
      grammar:[
        {title:"～のみか", pattern:"Noun/Plain form + のみか", meaning:"'Not only ~ (but also)' — formal, often followed by さえ or も.", example:"辞任するのみか、訴訟にまで発展した。(Not only did he resign, but it even developed into a lawsuit.)"},
        {title:"～たる者", pattern:"Noun + たる者", meaning:"'As one who is ~' — describes the duty/responsibility befitting a role (literary).", example:"政治家たる者、疑惑には誠実に答えるべきだ。(As a politician, one should answer suspicions honestly.)"},
        {title:"～を余儀なくさせる (causative variant)", pattern:"Noun + を余儀なくさせる", meaning:"'Forces ~ (something/someone) to happen' — the causative counterpart of ～を余儀なくされる.", example:"世論の批判が大臣の辞任を余儀なくさせた。(Public criticism forced the minister's resignation.)"},
      ],
      reading:{
        title:"汚職疑惑をめぐる報道 (Reporting on a corruption scandal)",
        passage:"大臣に賄賂を受け取った疑惑が浮上し、国会で審議されることになった。政治家たる者、こうした疑惑には誠実に弁明する責任がある。世論の厳しい批判は、大臣の辞任のみか、訴訟にまで発展する可能性を高めている。この一連の流れが、政治不信を余儀なくさせているのは間違いない。",
        translation:"Suspicion has surfaced that the minister received a bribe, and it will be deliberated in the Diet. As a politician, one has a responsibility to sincerely explain such suspicions. Harsh public criticism is raising the possibility that it will develop not only into the minister's resignation but even into a lawsuit. There is no doubt that this series of events is forcing political distrust.",
        questions:[
          {q:"大臣にはどんな疑惑が浮上したか。", options:["脱税","賄賂を受け取った疑惑","選挙違反","情報漏洩"], answer:1},
          {q:"世論の批判はどんな可能性を高めているか。", options:["大臣の昇進","辞任と訴訟への発展","法律の改正のみ","何も変わらないこと"], answer:1},
        ]
      },
      listening:[{jp:"世論の批判が大臣の辞任を余儀なくさせました。", translation:"Public criticism forced the minister to resign.", question:"What forced the resignation?", options:["A court order","Public criticism","A health issue","Election results"], answer:1}],
      quiz:[
        {q:"「疑惑」の意味は？", options:["confidence","suspicion/doubt","resignation","lawsuit"], answer:1},
        {q:"辞任する＿＿＿、訴訟にまで発展した。（〜だけでなく） に入るのは？", options:["のみか","たる者","にたえない","ならでは"], answer:0},
        {q:"「汚職」の意味は？", options:["diplomacy","corruption","legislation","election"], answer:1},
        {q:"政治家＿＿＿、疑惑に誠実に答えるべきだ。（〜としての責任） に入るのは？", options:["たる者","のみか","にたえず","をよそに"], answer:0},
        {q:"「辞任」の意味は？", options:["appointment","resignation","election","promotion"], answer:1},
        {q:"批判が大臣の辞任＿＿＿させた。（強制的にそうさせる） に入るのは？", options:["を余儀なく","にたえなく","をよそに","のみか"], answer:0},
      ]
    },
    {
      id:"n1-l4", title:"Philosophy & Abstract Thought",
      kanji:[
        {char:"概", on:"ガイ", kun:"おおむ.ね", meaning:"outline, roughly", strokes:13},
        {char:"念", on:"ネン", kun:"—", meaning:"sense, idea(概念)", strokes:8},
        {char:"抽", on:"チュウ", kun:"—", meaning:"extract, abstract", strokes:8},
        {char:"象", on:"ショウ・ゾウ", kun:"—", meaning:"elephant, phenomenon", strokes:12},
        {char:"本", on:"ホン", kun:"もと", meaning:"origin, essence(本質)", strokes:5},
        {char:"質", on:"シツ", kun:"—", meaning:"quality, essence", strokes:15},
        {char:"普", on:"フ", kun:"—", meaning:"universal", strokes:12},
      ],
      vocab:[
        {jp:"概念", reading:"gainen", meaning:"concept", example:"新しい概念を提唱する。", exampleReading:"Atarashii gainen o teishou suru.", exampleMeaning:"To advocate a new concept."},
        {jp:"抽象的", reading:"chuushouteki", meaning:"abstract", example:"説明が抽象的すぎる。", exampleReading:"Setsumei ga chuushouteki sugiru.", exampleMeaning:"The explanation is too abstract."},
        {jp:"本質", reading:"honshitsu", meaning:"essence, true nature", example:"問題の本質を見極める。", exampleReading:"Mondai no honshitsu o mikiwameru.", exampleMeaning:"To discern the true nature of the problem."},
        {jp:"普遍的", reading:"fuhenteki", meaning:"universal", example:"普遍的な価値を持つ。", exampleReading:"Fuhenteki na kachi o motsu.", exampleMeaning:"To have universal value."},
        {jp:"曖昧", reading:"aimai", meaning:"ambiguous, vague", example:"曖昧な返事をする。", exampleReading:"Aimai na henji o suru.", exampleMeaning:"To give a vague reply."},
        {jp:"矛盾", reading:"mujun", meaning:"contradiction", example:"発言に矛盾がある。", exampleReading:"Hatsugen ni mujun ga aru.", exampleMeaning:"There is a contradiction in the statement."},
        {jp:"逆説", reading:"gyakusetsu", meaning:"paradox", example:"逆説的な結論に達した。", exampleReading:"Gyakusetsuteki na ketsuron ni tasshita.", exampleMeaning:"Reached a paradoxical conclusion."},
      ],
      grammar:[
        {title:"～と言っても過言ではない", pattern:"Sentence(plain) + と言っても過言ではない", meaning:"'It is not an exaggeration to say ~'.", example:"これは革命的な発見だと言っても過言ではない。(It is not an exaggeration to say this is a revolutionary discovery.)"},
        {title:"～いかんによらず／いかんにかかわらず", pattern:"Noun + いかんによらず／いかんにかかわらず", meaning:"'Regardless of ~' — very formal.", example:"結果のいかんによらず、努力は評価される。(Regardless of the outcome, the effort will be evaluated.)"},
        {title:"～にとどまらず", pattern:"Noun/Plain form + にとどまらず", meaning:"'Not limited to ~, extending beyond ~'.", example:"この概念は哲学にとどまらず、科学にも応用される。(This concept is applied not only to philosophy but also to science.)"},
      ],
      reading:{
        title:"抽象概念の本質 (The essence of abstract concepts)",
        passage:"「自由」という概念は抽象的であり、その定義は文化や時代のいかんによらず一様ではない。この概念は哲学にとどまらず、政治学や心理学など様々な分野で議論されてきたと言っても過言ではない。曖昧さを含みながらも普遍的な価値を持つという点に、この概念の逆説的な本質がある。",
        translation:"The concept of \"freedom\" is abstract, and its definition is not uniform regardless of culture or era. It is not an exaggeration to say this concept has been discussed not only in philosophy but in various fields such as political science and psychology. The paradoxical essence of this concept lies in the fact that, while containing ambiguity, it also has universal value.",
        questions:[
          {q:"「自由」という概念の定義について、筆者は何と述べているか。", options:["常に同じである","文化や時代によって異なる","科学的に証明されている","もう使われていない"], answer:1},
          {q:"この概念の「逆説的な本質」とは何か。", options:["曖昧でありながら普遍的価値を持つこと","完全に明確であること","誰にも理解されないこと","もはや議論されていないこと"], answer:0},
        ]
      },
      listening:[{jp:"この概念は哲学にとどまらず、様々な分野で議論されています。", translation:"This concept is discussed not only in philosophy but across various fields.", question:"What is said about the concept's scope?", options:["Limited to philosophy only","Discussed across various fields","No longer relevant","Only used in science"], answer:1}],
      quiz:[
        {q:"「概念」の意味は？", options:["essence","concept","paradox","ambiguity"], answer:1},
        {q:"革命的な発見だ＿＿＿過言ではない。（まさにそうだと言える） に入るのは？", options:["と言っても","のみか","たる者","にたえない"], answer:0},
        {q:"「本質」の意味は？", options:["appearance","essence/true nature","abstraction","paradox"], answer:1},
        {q:"結果の＿＿＿によらず、努力は評価される。（〜に関係なく） に入るのは？", options:["いかん","ため","うえ","かぎり"], answer:0},
        {q:"「普遍的」の意味は？", options:["specific","universal","rare","temporary"], answer:1},
        {q:"この概念は哲学＿＿＿、科学にも応用される。（〜だけでなく） に入るのは？", options:["にとどまらず","のみか","たる者","をよそに"], answer:0},
      ]
    },
    {
      id:"n1-l5", title:"Science, Research & Academia",
      kanji:[
        {char:"仮", on:"カ", kun:"かり", meaning:"temporary, hypothesis(仮説)", strokes:6},
        {char:"説", on:"セツ", kun:"と.く", meaning:"theory, explain", strokes:14},
        {char:"検", on:"ケン", kun:"—", meaning:"examine, verify", strokes:12},
        {char:"証", on:"ショウ", kun:"あかし", meaning:"proof, verify(検証)", strokes:12},
        {char:"厳", on:"ゲン", kun:"きび.しい", meaning:"strict, severe", strokes:17},
        {char:"密", on:"ミツ", kun:"—", meaning:"dense, secret", strokes:11},
        {char:"客", on:"キャク", kun:"—", meaning:"guest, objective(客観)", strokes:9},
      ],
      vocab:[
        {jp:"仮説", reading:"kasetsu", meaning:"hypothesis", example:"仮説を立てる。", exampleReading:"Kasetsu o tateru.", exampleMeaning:"To formulate a hypothesis."},
        {jp:"検証", reading:"kenshou", meaning:"verification", example:"データを検証する。", exampleReading:"Deeta o kenshou suru.", exampleMeaning:"To verify the data."},
        {jp:"厳密", reading:"genmitsu", meaning:"strict, rigorous", example:"厳密な調査が必要だ。", exampleReading:"Genmitsu na chousa ga hitsuyou da.", exampleMeaning:"A rigorous investigation is necessary."},
        {jp:"客観性", reading:"kyakkansei", meaning:"objectivity", example:"研究には客観性が求められる。", exampleReading:"Kenkyuu ni wa kyakkansei ga motomerareru.", exampleMeaning:"Objectivity is required in research."},
        {jp:"実証", reading:"jisshou", meaning:"empirical proof, demonstration", example:"理論を実証する。", exampleReading:"Riron o jisshou suru.", exampleMeaning:"To empirically prove the theory."},
        {jp:"先行研究", reading:"senkou kenkyuu", meaning:"prior research", example:"先行研究をレビューする。", exampleReading:"Senkou kenkyuu o rebyuu suru.", exampleMeaning:"To review prior research."},
        {jp:"再現性", reading:"saigensei", meaning:"reproducibility", example:"実験の再現性が問われる。", exampleReading:"Jikken no saigensei ga towareru.", exampleMeaning:"The reproducibility of the experiment is questioned."},
      ],
      grammar:[
        {title:"～ことなしに", pattern:"Verb(dict form) + ことなしに", meaning:"'Without doing ~' — formal negative manner.", example:"検証することなしに結論を出すべきではない。(One shouldn't draw a conclusion without verification.)"},
        {title:"～に足る", pattern:"Verb(dict form)／Noun + に足る", meaning:"'Sufficient to ~, worthy of ~'.", example:"信頼するに足るデータだ。(It's data worthy of trust.)"},
        {title:"～んばかりに", pattern:"Verb(ない-stem) + んばかりに", meaning:"'As if about to ~' — vivid, literary description of an almost-happening state.", example:"喜びで飛び上がらんばかりに驚いた。(He was so surprised he was almost jumping for joy.)"},
      ],
      reading:{
        title:"科学的検証の重要性 (The importance of scientific verification)",
        passage:"仮説を立てただけで、厳密な検証をすることなしに結論を出すのは科学的とは言えない。信頼するに足るデータを得るためには、客観性を保ちながら実験を繰り返す必要がある。先行研究を無視するかのような主張は、再現性の面でも疑問視されるだろう。研究者たる者、結果を実証するまで喜ぶべきではない。",
        translation:"Drawing a conclusion just from formulating a hypothesis, without rigorous verification, cannot be called scientific. To obtain data worthy of trust, it's necessary to repeat experiments while maintaining objectivity. Claims that seem to ignore prior research will likely be questioned in terms of reproducibility as well. As a researcher, one shouldn't celebrate until the results are empirically proven.",
        questions:[
          {q:"筆者によれば、科学的と言えないのはどんな結論の出し方か。", options:["厳密な検証をした結論","仮説だけで検証せずに出した結論","先行研究に基づく結論","客観的なデータに基づく結論"], answer:1},
          {q:"研究者はいつ喜ぶべきだと述べられているか。", options:["仮説を立てたとき","実験を始めたとき","結果を実証したとき","論文を投稿したとき"], answer:2},
        ]
      },
      listening:[{jp:"検証することなしに、結論を急ぐべきではありません。", translation:"One shouldn't rush to a conclusion without verification.", question:"What is being advised against?", options:["Doing more research","Rushing to conclusions without verification","Publishing too slowly","Working with a team"], answer:1}],
      quiz:[
        {q:"「仮説」の意味は？", options:["conclusion","hypothesis","evidence","theory (proven)"], answer:1},
        {q:"検証する＿＿＿結論を出すべきではない。（〜しないで） に入るのは？", options:["ことなしに","に足る","んばかりに","のみか"], answer:0},
        {q:"「客観性」の意味は？", options:["subjectivity","objectivity","ambiguity","complexity"], answer:1},
        {q:"信頼する＿＿＿データだ。（〜に値する） に入るのは？", options:["に足る","ことなしに","んばかりに","たる者"], answer:0},
        {q:"「再現性」の意味は？", options:["originality","reproducibility","complexity","objectivity"], answer:1},
        {q:"驚きで飛び上がら＿＿＿驚いた。（今にも〜しそうな様子） に入るのは？", options:["んばかりに","に足る","ことなしに","のみか"], answer:0},
      ]
    },
    {
      id:"n1-l6", title:"History & Societal Change",
      kanji:[
        {char:"衰", on:"スイ", kun:"おとろ.える", meaning:"to decline", strokes:10},
        {char:"退", on:"タイ", kun:"しりぞ.く", meaning:"to retreat, decline(衰退)", strokes:9},
        {char:"興", on:"コウ", kun:"おこ.る", meaning:"to prosper, arise", strokes:16},
        {char:"隆", on:"リュウ", kun:"—", meaning:"prosperity(興隆)", strokes:11},
        {char:"変", on:"ヘン", kun:"か.わる", meaning:"to change", strokes:9},
        {char:"遷", on:"セン", kun:"—", meaning:"transition, move", strokes:15},
        {char:"覆", on:"フク", kun:"くつがえ.す", meaning:"to overturn", strokes:18},
      ],
      vocab:[
        {jp:"衰退", reading:"suitai", meaning:"decline", example:"産業が衰退する。", exampleReading:"Sangyou ga suitai suru.", exampleMeaning:"The industry declines."},
        {jp:"興隆", reading:"kouryuu", meaning:"rise, prosperity", example:"文化の興隆期だった。", exampleReading:"Bunka no kouryuuki datta.", exampleMeaning:"It was a period of cultural flourishing."},
        {jp:"変遷", reading:"hensen", meaning:"transition, change over time", example:"言葉の変遷をたどる。", exampleReading:"Kotoba no hensen o tadoru.", exampleMeaning:"To trace the transition of language."},
        {jp:"覆す", reading:"kutsugaesu", meaning:"to overturn, overthrow", example:"定説を覆す発見だ。", exampleReading:"Teisetsu o kutsugaesu hakken da.", exampleMeaning:"It's a discovery that overturns the established theory."},
        {jp:"台頭", reading:"taitou", meaning:"emergence, rise (to prominence)", example:"新興国の台頭が著しい。", exampleReading:"Shinkoukoku no taitou ga ichijirushii.", exampleMeaning:"The rise of emerging countries is remarkable."},
        {jp:"潮流", reading:"chouryuu", meaning:"trend, tide (of the times)", example:"時代の潮流に乗る。", exampleReading:"Jidai no chouryuu ni noru.", exampleMeaning:"To ride the trend of the times."},
        {jp:"転換期", reading:"tenkanki", meaning:"turning point, transitional period", example:"歴史の転換期を迎える。", exampleReading:"Rekishi no tenkanki o mukaeru.", exampleMeaning:"To face a turning point in history."},
      ],
      grammar:[
        {title:"～を境に", pattern:"Noun + を境に", meaning:"'With ~ as a turning point / boundary'.", example:"この事件を境に、社会の見方が変わった。(With this incident as a turning point, society's outlook changed.)"},
        {title:"～に至るまで", pattern:"Noun + に至るまで", meaning:"'All the way up to ~, even ~' — emphasizing scope or extremity.", example:"細部に至るまで検討した。(We examined it down to the smallest detail.)"},
        {title:"～たる (formal noun-modifying だ)", pattern:"Noun + たる + Noun", meaning:"A literary way to say 'which is ~' modifying a noun, often for grand/formal descriptions.", example:"歴史の転換期たる時代を生きる。(To live in an era which is a turning point in history.)"},
      ],
      reading:{
        title:"産業の変遷 (The transition of industry)",
        passage:"この地域の産業は、ある大きな技術革新を境に大きく変化した。かつて興隆を極めた伝統産業は徐々に衰退し、新興企業が台頭してきた。この潮流は末端の下請け企業に至るまで影響を及ぼし、地域経済全体の構造を覆す結果となった。まさに歴史の転換期たる出来事だったと言えるだろう。",
        translation:"This region's industry changed greatly with a certain major technological innovation as a turning point. The traditional industry that once reached the height of prosperity gradually declined, and emerging companies rose to prominence. This trend affected everything down to the smallest subcontracting companies, resulting in overturning the structure of the region's economy as a whole. It could be said this was truly an event that was a turning point in history.",
        questions:[
          {q:"伝統産業はどうなったか。", options:["ますます発展した","徐々に衰退した","変化しなかった","海外に移転した"], answer:1},
          {q:"この潮流はどこまで影響を及ぼしたか。", options:["大企業のみ","末端の下請け企業に至るまで","政府機関のみ","海外の企業のみ"], answer:1},
        ]
      },
      listening:[{jp:"この事件を境に、社会全体の意識が大きく変わりました。", translation:"With this incident as a turning point, society's overall awareness changed greatly.", question:"What changed as a result of the incident?", options:["Nothing changed","Society's overall awareness","Only government policy","The economy briefly"], answer:1}],
      quiz:[
        {q:"「衰退」の意味は？", options:["prosperity","decline","transition","emergence"], answer:1},
        {q:"この事件＿＿＿、社会の見方が変わった。（〜を転機に） に入るのは？", options:["を境に","に至るまで","たる","んばかりに"], answer:0},
        {q:"「台頭」の意味は？", options:["decline","rise to prominence","transition","overturning"], answer:1},
        {q:"細部＿＿＿検討した。（〜まで全部） に入るのは？", options:["に至るまで","を境に","たる","に足る"], answer:0},
        {q:"「覆す」の意味は？", options:["to support","to overturn","to ignore","to postpone"], answer:1},
        {q:"歴史の転換期＿＿＿時代を生きる。（文語の〜という） に入るのは？", options:["たる","を境に","に至るまで","んばかりの"], answer:0},
      ]
    },
    {
      id:"n1-l7", title:"Linguistics & the Nature of Language",
      kanji:[
        {char:"隠", on:"イン", kun:"かく.す", meaning:"to hide, conceal", strokes:14},
        {char:"喩", on:"ユ", kun:"—", meaning:"metaphor(比喩)", strokes:12},
        {char:"暗", on:"アン", kun:"くら.い", meaning:"dark, hidden(暗示)", strokes:13},
        {char:"示", on:"ジ・シ", kun:"しめ.す", meaning:"to show, indicate", strokes:5},
        {char:"含", on:"ガン", kun:"ふく.む", meaning:"to contain, imply", strokes:7},
        {char:"微", on:"ビ", kun:"—", meaning:"subtle, minute", strokes:13},
        {char:"妙", on:"ミョウ", kun:"たえ.なる", meaning:"strange, delicate(微妙)", strokes:7},
      ],
      vocab:[
        {jp:"比喩", reading:"hiyu", meaning:"metaphor, figure of speech", example:"比喩を使って説明する。", exampleReading:"Hiyu o tsukatte setsumei suru.", exampleMeaning:"To explain using a metaphor."},
        {jp:"暗示", reading:"anji", meaning:"suggestion, implication", example:"物語の結末を暗示する。", exampleReading:"Monogatari no ketsumatsu o anji suru.", exampleMeaning:"To hint at the story's ending."},
        {jp:"含意", reading:"gan'i", meaning:"implication, connotation", example:"言葉の含意を読み取る。", exampleReading:"Kotoba no gan'i o yomitoru.", exampleMeaning:"To read the implication of the words."},
        {jp:"微妙", reading:"bimyou", meaning:"subtle, delicate", example:"微妙なニュアンスの違いがある。", exampleReading:"Bimyou na nyuansu no chigai ga aru.", exampleMeaning:"There's a subtle difference in nuance."},
        {jp:"語彙", reading:"goi", meaning:"vocabulary", example:"語彙が豊富だ。", exampleReading:"Goi ga houfu da.", exampleMeaning:"The vocabulary is rich."},
        {jp:"文脈", reading:"bunmyaku", meaning:"context", example:"文脈から意味を推測する。", exampleReading:"Bunmyaku kara imi o suisoku suru.", exampleMeaning:"To infer the meaning from context."},
        {jp:"言い回し", reading:"iimawashi", meaning:"expression, turn of phrase", example:"独特な言い回しをする作家だ。", exampleReading:"Dokutokuna iimawashi o suru sakka da.", exampleMeaning:"He's a writer with a unique way of phrasing things."},
      ],
      grammar:[
        {title:"～にほかならない (literary reinforcement)", pattern:"Noun + にほかならない", meaning:"Reused at N1 in more literary/critical contexts to assert a strong identification.", example:"曖昧さこそ言語の本質にほかならない。(Ambiguity is nothing other than the very essence of language.)"},
        {title:"～とも言うべき", pattern:"Noun + とも言うべき + Noun", meaning:"'What could be called ~' — introduces a fitting, often novel description.", example:"これは言語の芸術とも言うべき表現だ。(This is an expression that could be called the art of language.)"},
        {title:"～てやまない", pattern:"Verb(て-form) + やまない", meaning:"'Never stop ~ing / ~ without end' — strong, literary emotional emphasis.", example:"母国語の豊かさを愛してやまない。(I never stop loving the richness of my mother tongue.)"},
      ],
      reading:{
        title:"言語の曖昧さと豊かさ (The ambiguity and richness of language)",
        passage:"言語は本来、曖昧さを内包するものであり、その曖昧さこそ文学的豊かさの源にほかならない。比喩や暗示、微妙な言い回しは、文脈によって様々な含意を持つ。この重層的な構造は、言語の芸術とも言うべき表現を可能にする。筆者はこうした言語の奥深さを愛してやまない。",
        translation:"Language inherently contains ambiguity, and that very ambiguity is nothing other than the source of literary richness. Metaphors, suggestions, and subtle turns of phrase carry various implications depending on context. This multilayered structure makes possible expression that could be called the art of language. The author never stops loving this profundity of language.",
        questions:[
          {q:"筆者によれば、文学的豊かさの源は何か。", options:["語彙の多さ","言語の曖昧さ","文法の正確さ","発音の美しさ"], answer:1},
          {q:"比喩や暗示はどのように含意を持つか。", options:["常に同じ意味を持つ","文脈によって様々な含意を持つ","辞書的な意味のみ持つ","意味を持たない"], answer:1},
        ]
      },
      listening:[{jp:"この表現は文脈によって微妙に意味が変わります。", translation:"This expression's meaning subtly changes depending on context.", question:"What does the speaker say about the expression?", options:["It always means the same thing","Its meaning subtly shifts with context","It has no clear meaning","It's only used in writing"], answer:1}],
      quiz:[
        {q:"「比喩」の意味は？", options:["grammar","metaphor","vocabulary","context"], answer:1},
        {q:"曖昧さこそ言語の本質＿＿＿。（まさに〜だ） に入るのは？", options:["にほかならない","とも言うべき","てやまない","に足る"], answer:0},
        {q:"「文脈」の意味は？", options:["vocabulary","context","metaphor","grammar"], answer:1},
        {q:"言語の芸術＿＿＿表現。（〜と呼んでもいいような） に入るのは？", options:["とも言うべき","にほかならない","てやまない","んばかりの"], answer:0},
        {q:"「微妙」の意味は？", options:["obvious","subtle/delicate","loud","simple"], answer:1},
        {q:"母国語の豊かさを愛し＿＿＿。（〜し続ける、強い感情） に入るのは？", options:["てやまない","にほかならない","とも言うべき","に足る"], answer:0},
      ]
    },
    {
      id:"n1-l8", title:"Formal Speeches & High Register",
      kanji:[
        {char:"謹", on:"キン", kun:"つつし.む", meaning:"to be respectful, humble", strokes:17},
        {char:"賜", on:"シ", kun:"たまわ.る", meaning:"to bestow, receive (humble)", strokes:15},
        {char:"拝", on:"ハイ", kun:"おが.む", meaning:"to worship, humble prefix", strokes:8},
        {char:"啓", on:"ケイ", kun:"—", meaning:"to open, enlighten", strokes:11},
        {char:"賢", on:"ケン", kun:"かしこ.い", meaning:"wise", strokes:16},
        {char:"明", on:"メイ", kun:"あか.るい", meaning:"bright, clear", strokes:8},
        {char:"格", on:"カク", kun:"—", meaning:"status, case(格式)", strokes:10},
      ],
      vocab:[
        {jp:"謹んで", reading:"tsutsushinde", meaning:"respectfully, humbly", example:"謹んでお祝い申し上げます。", exampleReading:"Tsutsushinde oiwai moushiagemasu.", exampleMeaning:"I respectfully offer my congratulations."},
        {jp:"賜る", reading:"tamawaru", meaning:"to receive (humble, from a superior)", example:"ご支援を賜りますようお願いします。", exampleReading:"Goshien o tamawarimasu you onegai shimasu.", exampleMeaning:"I humbly ask for your support."},
        {jp:"拝聴", reading:"haichou", meaning:"to humbly listen", example:"貴重なお話を拝聴しました。", exampleReading:"Kichouna ohanashi o haichou shimashita.", exampleMeaning:"I humbly listened to your valuable talk."},
        {jp:"賢明", reading:"kenmei", meaning:"wise, sensible", example:"賢明なご判断だと思います。", exampleReading:"Kenmei na gohandan da to omoimasu.", exampleMeaning:"I think it's a wise decision."},
        {jp:"格式", reading:"kakushiki", meaning:"formality, social status/prestige", example:"格式高いホテルに泊まる。", exampleReading:"Kakushiki takai hoteru ni tomaru.", exampleMeaning:"To stay at a prestigious hotel."},
        {jp:"厚意", reading:"koui", meaning:"kindness, goodwill (formal)", example:"ご厚意に感謝いたします。", exampleReading:"Gokoui ni kansha itashimasu.", exampleMeaning:"I am grateful for your kindness."},
        {jp:"光栄", reading:"kouei", meaning:"honor, privilege", example:"お招きいただき光栄です。", exampleReading:"Omaneki itadaki kouei desu.", exampleMeaning:"I am honored to be invited."},
      ],
      grammar:[
        {title:"謹んで～申し上げる", pattern:"謹んで + Noun/Verb(humble stem) + 申し上げます", meaning:"An extremely formal humble expression used to open speeches or formal letters.", example:"謹んでお礼申し上げます。(I respectfully offer my thanks.)"},
        {title:"～賜りますよう", pattern:"Noun + を賜りますよう", meaning:"'I humbly request that you bestow ~' — very formal request pattern.", example:"今後ともご指導を賜りますようお願い申し上げます。(I humbly ask for your continued guidance.)"},
        {title:"～に堪えません", pattern:"Noun + に堪えません", meaning:"A formal variant of にたえない used in speeches — 'I cannot fully express ~'.", example:"感激に堪えません。(I am overwhelmed with emotion.)"},
      ],
      reading:{
        title:"式典でのスピーチ (A speech at a ceremony)",
        passage:"本日はこのような光栄な席にお招きいただき、謹んで御礼申し上げます。皆様のご厚意により、この会が開催できましたことに、感激に堪えません。今後とも変わらぬご支援を賜りますよう、心よりお願い申し上げます。賢明な皆様のご判断のもと、この事業がさらに発展することを祈念いたします。",
        translation:"Today, having been invited to such an honorable occasion, I respectfully offer my thanks. Thanks to everyone's kindness, I am overwhelmed with emotion that this event could be held. I sincerely ask, from my heart, for your continued unchanging support going forward. Under the wise judgment of everyone here, I pray that this endeavor will develop further.",
        questions:[
          {q:"このスピーチで話者は何に感謝しているか。", options:["天気の良さ","皆のご厚意","会場の広さ","予算"], answer:1},
          {q:"話者は今後何を願っていますか。", options:["継続的な支援","会の終了","新しい会場","予算の増加"], answer:0},
        ]
      },
      listening:[{jp:"本日はお招きいただき、光栄に存じます。", translation:"I am deeply honored to have been invited today.", question:"What is the speaker expressing?", options:["Disappointment","Honor/gratitude at being invited","Confusion","A request for money"], answer:1}],
      quiz:[
        {q:"「謹んで」の意味は？", options:["casually","respectfully/humbly","angrily","quickly"], answer:1},
        {q:"ご指導を賜ります＿＿＿お願い申し上げます。（丁寧な依頼の締め） に入るのは？", options:["よう","こと","もの","なら"], answer:0},
        {q:"「光栄」の意味は？", options:["shame","honor/privilege","confusion","anger"], answer:1},
        {q:"感激に＿＿＿。（〜しきれないほど、フォーマル） に入るのは？", options:["堪えません","足ります","至ります","限ります"], answer:0},
        {q:"「厚意」の意味は？", options:["hostility","kindness/goodwill","suspicion","formality"], answer:1},
        {q:"「賢明」の意味は？", options:["foolish","wise/sensible","arrogant","humble"], answer:1},
      ]
    },
    {
      id:"n1-l9", title:"Economics & Global Markets",
      kanji:[
        {char:"需", on:"ジュ", kun:"—", meaning:"demand", strokes:14},
        {char:"給", on:"キュウ", kun:"—", meaning:"supply", strokes:12},
        {char:"均", on:"キン", kun:"—", meaning:"equal, average", strokes:7},
        {char:"衡", on:"コウ", kun:"—", meaning:"balance, equilibrium", strokes:16},
        {char:"変", on:"ヘン", kun:"か.わる", meaning:"to change", strokes:9},
        {char:"動", on:"ドウ", kun:"うご.く", meaning:"to move", strokes:11},
        {char:"膨", on:"ボウ", kun:"ふく.らむ", meaning:"to expand, swell", strokes:16},
        {char:"張", on:"チョウ", kun:"は.る", meaning:"to stretch, expand", strokes:11},
      ],
      vocab:[
        {jp:"需給", reading:"jukyuu", meaning:"supply and demand", example:"需給のバランスが崩れる。", exampleReading:"Jukyuu no baransu ga kuzureru.", exampleMeaning:"The supply-demand balance collapses."},
        {jp:"均衡", reading:"kinkou", meaning:"equilibrium, balance", example:"市場の均衡を保つ。", exampleReading:"Shijou no kinkou o tamotsu.", exampleMeaning:"To maintain market equilibrium."},
        {jp:"変動", reading:"hendou", meaning:"fluctuation", example:"為替が変動する。", exampleReading:"Kawase ga hendou suru.", exampleMeaning:"The exchange rate fluctuates."},
        {jp:"膨張", reading:"bouchou", meaning:"expansion, inflation", example:"経済が膨張する。", exampleReading:"Keizai ga bouchou suru.", exampleMeaning:"The economy expands."},
        {jp:"景気後退", reading:"keiki koutai", meaning:"recession", example:"景気後退の兆しがある。", exampleReading:"Keiki koutai no kizashi ga aru.", exampleMeaning:"There are signs of a recession."},
        {jp:"金融政策", reading:"kin'yuu seisaku", meaning:"monetary policy", example:"金融政策を見直す。", exampleReading:"Kin'yuu seisaku o minaosu.", exampleMeaning:"To review monetary policy."},
        {jp:"インフレ", reading:"infure", meaning:"inflation", example:"インフレが加速する。", exampleReading:"Infure ga kasoku suru.", exampleMeaning:"Inflation accelerates."},
        {jp:"為替", reading:"kawase", meaning:"foreign exchange", example:"為替相場を確認する。", exampleReading:"Kawase souba o kakunin suru.", exampleMeaning:"To check the exchange rate."},
      ],
      grammar:[
        {title:"～をものともせず", pattern:"Noun + をものともせず", meaning:"'Undaunted by ~, without being deterred by ~'.", example:"市場の混乱をものともせず、投資を続けた。(Undaunted by market turmoil, they continued investing.)"},
        {title:"～と目される", pattern:"Noun + と目される", meaning:"'Is regarded/viewed as ~'.", example:"次の景気後退の引き金と目されている。(It is regarded as the trigger for the next recession.)"},
        {title:"～の極み", pattern:"Noun + の極み", meaning:"'The height/extreme of ~'.", example:"為替の変動は混乱の極みに達した。(The exchange rate fluctuations reached the height of chaos.)"},
      ],
      reading:{
        title:"世界経済の均衡 (Global economic equilibrium)",
        passage:"需給の均衡が崩れ、インフレが加速している。市場の混乱をものともせず投資を続ける企業がある一方、景気後退の引き金と目される要因も指摘されている。為替の変動は混乱の極みに達し、各国の金融政策が注目されている。",
        translation:"The balance of supply and demand has collapsed, and inflation is accelerating. While there are companies that continue investing undaunted by market turmoil, factors regarded as the trigger for a recession have also been pointed out. Exchange rate fluctuations have reached the height of chaos, and each country's monetary policy is drawing attention.",
        questions:[
          {q:"何が加速していますか。", options:["デフレ","インフレ","均衡","安定"], answer:1},
          {q:"何が「混乱の極み」に達したとされていますか。", options:["株価","為替の変動","金利","雇用"], answer:1},
        ]
      },
      listening:[{jp:"市場の混乱をものともせず、投資を続けています。", translation:"Undaunted by market turmoil, they continue to invest.", question:"What are they doing despite the turmoil?", options:["Stopping investment","Continuing investment","Selling everything","Ignoring the market entirely"], answer:1}],
      quiz:[
        {q:"「需給」の意味は？", options:["supply and demand","inflation","recession","exchange rate"], answer:0},
        {q:"市場の混乱を＿＿＿、投資を続けた。（〜に構わず）", options:["ものともせず","と目されて","の極みで","をよそに"], answer:0},
        {q:"「均衡」の意味は？", options:["imbalance","equilibrium/balance","fluctuation","expansion"], answer:1},
        {q:"景気後退の引き金＿＿＿いる。（〜と考えられて）", options:["と目されて","をものともせず","の極みで","にたえて"], answer:0},
        {q:"「膨張」の意味は？", options:["contraction","expansion","balance","stability"], answer:1},
        {q:"混乱の＿＿＿に達した。（極限）", options:["極み","目され","ものともせず","を通じて"], answer:0},
      ]
    },
    {
      id:"n1-l10", title:"Ethics & Bioethics",
      kanji:[
        {char:"倫", on:"リン", kun:"—", meaning:"ethics", strokes:10},
        {char:"理", on:"リ", kun:"—", meaning:"logic, reason", strokes:11},
        {char:"尊", on:"ソン", kun:"たっと.い", meaning:"to revere, precious", strokes:12},
        {char:"厳", on:"ゲン", kun:"きび.しい", meaning:"strict, solemn", strokes:17},
        {char:"命", on:"メイ", kun:"いのち", meaning:"life, command", strokes:8},
        {char:"生", on:"セイ", kun:"い.きる", meaning:"life, birth", strokes:5},
        {char:"死", on:"シ", kun:"し.ぬ", meaning:"death", strokes:6},
        {char:"権", on:"ケン", kun:"—", meaning:"right, authority", strokes:15},
      ],
      vocab:[
        {jp:"倫理", reading:"rinri", meaning:"ethics", example:"倫理観を持つ。", exampleReading:"Rinrikan o motsu.", exampleMeaning:"To have a sense of ethics."},
        {jp:"尊厳", reading:"songen", meaning:"dignity", example:"人間の尊厳を守る。", exampleReading:"Ningen no songen o mamoru.", exampleMeaning:"To protect human dignity."},
        {jp:"生命", reading:"seimei", meaning:"life", example:"生命の尊さを学ぶ。", exampleReading:"Seimei no toutosa o manabu.", exampleMeaning:"To learn the preciousness of life."},
        {jp:"延命", reading:"enmei", meaning:"prolonging life", example:"延命治療について考える。", exampleReading:"Enmei chiryou ni tsuite kangaeru.", exampleMeaning:"To think about life-prolonging treatment."},
        {jp:"安楽死", reading:"anrakushi", meaning:"euthanasia", example:"安楽死をめぐる議論がある。", exampleReading:"Anrakushi o meguru giron ga aru.", exampleMeaning:"There is debate over euthanasia."},
        {jp:"遺伝子", reading:"idenshi", meaning:"gene", example:"遺伝子を研究する。", exampleReading:"Idenshi o kenkyuu suru.", exampleMeaning:"To research genes."},
        {jp:"クローン", reading:"kuroon", meaning:"clone", example:"クローン技術が発展した。", exampleReading:"Kuroon gijutsu ga hatten shita.", exampleMeaning:"Cloning technology has developed."},
        {jp:"倫理観", reading:"rinrikan", meaning:"sense of ethics", example:"倫理観が問われる。", exampleReading:"Rinrikan ga towareru.", exampleMeaning:"One's sense of ethics is called into question."},
      ],
      grammar:[
        {title:"～であれ～であれ", pattern:"Noun + であれ + Noun + であれ", meaning:"'Whether ~ or ~' — regardless of which.", example:"賛成であれ反対であれ、議論は必要だ。(Whether in favor or against, discussion is necessary.)"},
        {title:"～をおいて他にない", pattern:"Noun + をおいて他にない", meaning:"'There is no other than ~'.", example:"生命の尊厳を守る方法は、慎重な議論をおいて他にない。(There is no way to protect the dignity of life other than careful discussion.)"},
        {title:"～まじき", pattern:"Verb(dict form) + まじき + Noun", meaning:"'Must not/should not ~' — an archaic, formal noun modifier expressing something unforgivable.", example:"倫理に反するまじき行為だ。(It's an unforgivable act against ethics.)"},
      ],
      reading:{
        title:"生命倫理をめぐって (On bioethics)",
        passage:"クローン技術や遺伝子操作は、人類に大きな恩恵をもたらす可能性がある一方、生命の尊厳を脅かしかねない。賛成であれ反対であれ、この問題については慎重な議論が必要だ。生命の尊厳を守る方法は、社会全体での対話をおいて他にないだろう。倫理に反するまじき研究が行われないよう、厳格なルールが求められている。",
        translation:"While cloning technology and genetic manipulation may bring great benefits to humanity, they could threaten the dignity of life. Whether in favor or against, careful discussion is necessary on this issue. There is probably no way to protect the dignity of life other than dialogue across society as a whole. Strict rules are called for so that research that goes against ethics is not conducted.",
        questions:[
          {q:"筆者はこの問題についてどう考えていますか。", options:["議論は不要だ","慎重な議論が必要だ","技術は禁止すべきだ","誰も気にしていない"], answer:1},
          {q:"生命の尊厳を守る方法は何だとされていますか。", options:["法律を強化すること","社会全体での対話","技術を止めること","何もしないこと"], answer:1},
        ]
      },
      listening:[{jp:"賛成であれ反対であれ、慎重な議論が必要です。", translation:"Whether in favor or against, careful discussion is necessary.", question:"What is needed regardless of position?", options:["A vote","Careful discussion","A new law immediately","Silence"], answer:1}],
      quiz:[
        {q:"「尊厳」の意味は？", options:["weakness","dignity","ethics","life"], answer:1},
        {q:"賛成＿＿＿反対＿＿＿、議論が必要だ。（〜でも〜でも）", options:["であれ／であれ","をおいて／他にない","まじき／こと","に迫られ／て"], answer:0},
        {q:"「倫理」の意味は？", options:["law","ethics","science","religion"], answer:1},
        {q:"対話＿＿＿他にない。（それ以外にない）", options:["をおいて","であれ","まじき","と目されて"], answer:0},
        {q:"「生命」の意味は？", options:["death","life","ethics","dignity"], answer:1},
        {q:"倫理に反する＿＿＿行為だ。（あってはならない）", options:["まじき","をおいて","であれ","と目される"], answer:0},
      ]
    },
    {
      id:"n1-l11", title:"The Art of Rhetoric & Persuasion",
      kanji:[
        {char:"修", on:"シュウ", kun:"おさ.める", meaning:"to study, master", strokes:10},
        {char:"辞", on:"ジ", kun:"—", meaning:"words, resign", strokes:13},
        {char:"婉", on:"エン", kun:"—", meaning:"euphemistic, graceful", strokes:11},
        {char:"曲", on:"キョク", kun:"—", meaning:"melody, curve", strokes:6},
        {char:"誇", on:"コ", kun:"ほこ.る", meaning:"to boast, exaggerate", strokes:13},
        {char:"張", on:"チョウ", kun:"は.る", meaning:"to stretch, exaggerate", strokes:11},
        {char:"反", on:"ハン", kun:"—", meaning:"anti-, opposite", strokes:4},
        {char:"語", on:"ゴ", kun:"かた.る", meaning:"word, language", strokes:14},
      ],
      vocab:[
        {jp:"修辞", reading:"shuuji", meaning:"rhetoric", example:"修辞技法を学ぶ。", exampleReading:"Shuuji gihou o manabu.", exampleMeaning:"To study rhetorical techniques."},
        {jp:"婉曲", reading:"enkyoku", meaning:"euphemistic, roundabout", example:"婉曲な表現を使う。", exampleReading:"Enkyoku na hyougen o tsukau.", exampleMeaning:"To use a euphemistic expression."},
        {jp:"誇張", reading:"kochou", meaning:"exaggeration", example:"誇張して話す。", exampleReading:"Kochou shite hanasu.", exampleMeaning:"To speak with exaggeration."},
        {jp:"反語", reading:"hango", meaning:"irony, rhetorical question", example:"反語を用いた表現だ。", exampleReading:"Hango o mochiita hyougen da.", exampleMeaning:"It's an expression using irony."},
        {jp:"皮肉", reading:"hiniku", meaning:"sarcasm, irony", example:"皮肉を言う。", exampleReading:"Hiniku o iu.", exampleMeaning:"To make a sarcastic remark."},
        {jp:"弁舌", reading:"benzetsu", meaning:"eloquence", example:"巧みな弁舌で説得する。", exampleReading:"Takumi na benzetsu de settoku suru.", exampleMeaning:"To persuade with skillful eloquence."},
        {jp:"詭弁", reading:"kiben", meaning:"sophistry, fallacious argument", example:"それは詭弁にすぎない。", exampleReading:"Sore wa kiben ni suginai.", exampleMeaning:"That is nothing but sophistry."},
        {jp:"説得力", reading:"settokuryoku", meaning:"persuasiveness", example:"説得力のある議論だ。", exampleReading:"Settokuryoku no aru giron da.", exampleMeaning:"It's a persuasive argument."},
      ],
      grammar:[
        {title:"～と言わんばかりに", pattern:"Sentence(implied quote) + と言わんばかりに", meaning:"'As if to (practically) say ~' — describing an unspoken but obvious attitude.", example:"もう帰れと言わんばかりの態度だった。(His attitude was as if to say \"go home already.\")"},
        {title:"～すら", pattern:"Noun + すら", meaning:"'Even ~' — a literary, more emphatic version of さえ.", example:"専門家すら理解に苦しむ詭弁だ。(It's sophistry that even experts struggle to understand.)"},
        {title:"～てはばからない", pattern:"Verb(て-form) + はばからない", meaning:"'To boldly do/say ~ without hesitation'.", example:"彼は誇張だと言ってはばからない。(He doesn't hesitate to say it's an exaggeration.)"},
      ],
      reading:{
        title:"説得のレトリック (The rhetoric of persuasion)",
        passage:"優れた弁舌には、誇張や婉曲、反語といった修辞技法が巧みに使われている。もう議論の余地はないと言わんばかりの口調で語られると、聴衆は説得されやすい。しかし、その中には詭弁も紛れ込んでおり、専門家すら見抜くのに苦労することがある。批評家は、これは詭弁にすぎないと言ってはばからない。",
        translation:"Skillful eloquence makes clever use of rhetorical techniques such as exaggeration, euphemism, and irony. When spoken in a tone as if to say there's no room left for argument, audiences are easily persuaded. However, sophistry is sometimes mixed in among it, and even experts sometimes struggle to see through it. Critics don't hesitate to say this is nothing but sophistry.",
        questions:[
          {q:"優れた弁舌に使われている技法として挙げられていないのは？", options:["誇張","婉曲","反語","統計データ"], answer:3},
          {q:"批評家はこれを何だと言っていますか。", options:["真実","詭弁","新発見","論理的な議論"], answer:1},
        ]
      },
      listening:[{jp:"専門家すら見抜くのに苦労する詭弁でした。", translation:"It was sophistry that even experts struggled to see through.", question:"Who struggled to see through it?", options:["Only beginners","Even experts","No one","Only critics"], answer:1}],
      quiz:[
        {q:"「誇張」の意味は？", options:["understatement","exaggeration","irony","euphemism"], answer:1},
        {q:"もう帰れ＿＿＿態度だった。（〜と言っているかのように）", options:["と言わんばかりの","すら","てはばからない","と目される"], answer:0},
        {q:"「詭弁」の意味は？", options:["logic","sophistry/fallacious argument","honesty","proof"], answer:1},
        {q:"専門家＿＿＿見抜けない詭弁だ。（〜でさえ）", options:["すら","ばかり","のみか","こそ"], answer:0},
        {q:"「婉曲」の意味は？", options:["direct","euphemistic/roundabout","loud","rude"], answer:1},
        {q:"詭弁だと言って＿＿＿。（遠慮せず言う）", options:["はばからない","はいられない","やまない","かねない"], answer:0},
      ]
    },
    {
      id:"n1-l12", title:"Art, Aesthetics & Criticism",
      kanji:[
        {char:"醜", on:"シュウ", kun:"みにく.い", meaning:"ugly", strokes:17},
        {char:"芸", on:"ゲイ", kun:"—", meaning:"art, performance", strokes:7},
        {char:"術", on:"ジュツ", kun:"—", meaning:"art, technique", strokes:11},
        {char:"巧", on:"コウ", kun:"たくみ", meaning:"skillful", strokes:5},
        {char:"拙", on:"セツ", kun:"つたな.い", meaning:"clumsy, unskilled", strokes:8},
        {char:"傑", on:"ケツ", kun:"—", meaning:"outstanding", strokes:13},
        {char:"作", on:"サク", kun:"つく.る", meaning:"to make, work (of art)", strokes:7},
        {char:"美", on:"ビ", kun:"うつく.しい", meaning:"beauty", strokes:9},
      ],
      vocab:[
        {jp:"美醜", reading:"bishuu", meaning:"beauty and ugliness", example:"美醜の基準は文化による。", exampleReading:"Bishuu no kijun wa bunka ni yoru.", exampleMeaning:"Standards of beauty and ugliness depend on culture."},
        {jp:"芸術", reading:"geijutsu", meaning:"art", example:"芸術を鑑賞する。", exampleReading:"Geijutsu o kanshou suru.", exampleMeaning:"To appreciate art."},
        {jp:"巧拙", reading:"kousetsu", meaning:"skill level, good or bad craftsmanship", example:"技術の巧拙を問わない。", exampleReading:"Gijutsu no kousetsu o towanai.", exampleMeaning:"It doesn't matter whether the skill is good or poor."},
        {jp:"傑作", reading:"kessaku", meaning:"masterpiece", example:"この絵は傑作だ。", exampleReading:"Kono e wa kessaku da.", exampleMeaning:"This painting is a masterpiece."},
        {jp:"鑑賞", reading:"kanshou", meaning:"appreciation, viewing", example:"美術館で絵画を鑑賞する。", exampleReading:"Bijutsukan de kaiga o kanshou suru.", exampleMeaning:"To appreciate paintings at the art museum."},
        {jp:"批評", reading:"hihyou", meaning:"criticism, review", example:"作品を批評する。", exampleReading:"Sakuhin o hihyou suru.", exampleMeaning:"To critique a work."},
        {jp:"独創性", reading:"dokusousei", meaning:"originality", example:"独創性のある作品だ。", exampleReading:"Dokusousei no aru sakuhin da.", exampleMeaning:"It's a work with originality."},
        {jp:"普遍性", reading:"fuhensei", meaning:"universality", example:"芸術の普遍性を考える。", exampleReading:"Geijutsu no fuhensei o kangaeru.", exampleMeaning:"To consider the universality of art."},
      ],
      grammar:[
        {title:"～の域を出ない", pattern:"Noun + の域を出ない", meaning:"'Does not go beyond the level of ~'.", example:"この作品は模倣の域を出ない。(This work doesn't go beyond the level of imitation.)"},
        {title:"～たるゆえん", pattern:"Noun + たるゆえん", meaning:"'The very reason that justifies calling something ~'.", example:"これこそ傑作たるゆえんだ。(This is precisely the reason it is a masterpiece.)"},
        {title:"～をもって (formal, by means of)", pattern:"Noun + をもって", meaning:"'By means of, with ~' (formal).", example:"独創性をもって高く評価されている。(It is highly evaluated by virtue of its originality.)"},
      ],
      reading:{
        title:"芸術作品の批評 (Criticism of a work of art)",
        passage:"この作品は、独創性をもって高く評価されている。巧拙だけでなく、美醜の概念そのものに挑戦している点が、これこそ傑作たるゆえんだろう。一方で、一部の批評家は、これは単なる模倣の域を出ないと辛辣に評している。芸術の普遍性とは何かを、改めて考えさせられる作品だ。",
        translation:"This work is highly evaluated by virtue of its originality. The fact that it challenges not only skill but the very concept of beauty and ugliness is probably precisely the reason it is a masterpiece. On the other hand, some critics harshly assess that this doesn't go beyond the level of mere imitation. It's a work that makes one reconsider what the universality of art really is.",
        questions:[
          {q:"この作品が高く評価されている理由は何ですか。", options:["価格が高いから","独創性","古い作品だから","有名な作家だから"], answer:1},
          {q:"一部の批評家はこの作品をどう評していますか。", options:["傑作だ","模倣の域を出ない","理解できない","芸術ではない"], answer:1},
        ]
      },
      listening:[{jp:"これは単なる模倣の域を出ないという厳しい評価もあります。", translation:"There is also a harsh assessment that this doesn't go beyond the level of mere imitation.", question:"What is the harsh criticism?", options:["It's too original","It doesn't surpass imitation","It's too expensive","It's not finished"], answer:1}],
      quiz:[
        {q:"「芸術」の意味は？", options:["science","art","economy","law"], answer:1},
        {q:"模倣の＿＿＿出ない。（〜のレベルを超えない）", options:["域を","ゆえんを","をもって","のみか"], answer:0},
        {q:"「傑作」の意味は？", options:["failure","masterpiece","imitation","sketch"], answer:1},
        {q:"これこそ傑作たる＿＿＿だ。（〜である理由）", options:["ゆえん","域","をもって","すら"], answer:0},
        {q:"「独創性」の意味は？", options:["imitation","originality","skill","criticism"], answer:1},
        {q:"独創性＿＿＿評価されている。（〜によって、フォーマル）", options:["をもって","の域を","たるゆえんで","すら"], answer:0},
      ]
    },
  ]
};

const LEVEL_ORDER = ["N5","N4","N3","N2","N1"];

/* ============================================================
   HELPERS — flatten a level's lessons into combined pools.
   Used by Flashcards (all kanji+vocab for a level) and the
   Quizzes/Mock Test page (all quiz questions for a level).
   ============================================================ */
function npGetAllKanji(level){ return NIHONGO_DATA[level].lessons.flatMap(l => l.kanji.map(k => ({...k, lessonId:l.id, lessonTitle:l.title}))); }
function npGetAllVocab(level){ return NIHONGO_DATA[level].lessons.flatMap(l => l.vocab.map(v => ({...v, lessonId:l.id, lessonTitle:l.title}))); }
function npGetAllGrammar(level){ return NIHONGO_DATA[level].lessons.flatMap(l => l.grammar.map(g => ({...g, lessonId:l.id, lessonTitle:l.title}))); }
function npGetAllQuizQuestions(level){ return NIHONGO_DATA[level].lessons.flatMap(l => l.quiz.map(q => ({...q, lessonId:l.id}))); }
function npGetAllReadings(level){ return NIHONGO_DATA[level].lessons.map(l => ({...l.reading, lessonId:l.id, lessonTitle:l.title})); }
function npGetAllListening(level){ return NIHONGO_DATA[level].lessons.flatMap(l => l.listening.map(item => ({...item, lessonId:l.id}))); }
function npTotalLessons(level){ return NIHONGO_DATA[level].lessons.length; }
function npTotalKanjiCount(level){ return npGetAllKanji(level).length; }
function npTotalVocabCount(level){ return npGetAllVocab(level).length; }

if (typeof module !== "undefined") module.exports = { NIHONGO_DATA, LEVEL_ORDER, npGetAllKanji, npGetAllVocab, npGetAllGrammar, npGetAllQuizQuestions, npGetAllReadings, npGetAllListening, npTotalLessons };
