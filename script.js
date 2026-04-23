const alphabet = [
  { char: "أ", name: "ألف", sound: "أَ", words: ["أسد", "أرنب", "أم", "أنف", "أرز"], emoji: "🦁", sentence: "أرنب وأسد في الحديقة.", tip: "ابدأ بفتح الفم قليلًا عند نطق الألف.", mascot: "أنا الألف، أحب الأسد والأرنب!" },
  { char: "ب", name: "باء", sound: "بَ", words: ["بطة", "بيت", "باب", "بنت", "بحر"], emoji: "🦆", sentence: "بطة تسبح في الماء.", tip: "اضم الشفتين ثم افتحهما بسرعة.", mascot: "أنا الباء، ومعي بطة لطيفة!" },
  { char: "ت", name: "تاء", sound: "تَ", words: ["تفاحة", "تاج", "تمر", "تلميذ", "تمساح"], emoji: "🍎", sentence: "تفاحة حمراء جميلة.", tip: "التاء صوت خفيف وسريع.", mascot: "أنا التاء، وأحب التفاح!" },
  { char: "ث", name: "ثاء", sound: "ثَ", words: ["ثعلب", "ثوب", "ثمر", "ثريا", "ثلج"], emoji: "🦊", sentence: "ثعلب ذكي يجري سريعًا.", tip: "ضع طرف اللسان قرب الأسنان.", mascot: "أنا الثاء، والثعلب صديقي!" },
  { char: "ج", name: "جيم", sound: "جَ", words: ["جمل", "جبن", "جزر", "جرس", "جريدة"], emoji: "🐪", sentence: "جمل يمشي في الصحراء.", tip: "قل جَ بصوت واضح ومسموع.", mascot: "أنا الجيم، أحب الجمل!" },
  { char: "ح", name: "حاء", sound: "حَ", words: ["حصان", "حليب", "حديقة", "حقيبة", "حوت"], emoji: "🐎", sentence: "حصان سريع في الميدان.", tip: "الحاء يخرج بنفَس واضح.", mascot: "أنا الحاء، والحصان معي!" },
  { char: "خ", name: "خاء", sound: "خَ", words: ["خبز", "خروف", "خيمة", "خوخ", "خاتم"], emoji: "🍞", sentence: "خبز ساخن ولذيذ.", tip: "الخاء يخرج من آخر الحلق.", mascot: "أنا الخاء، والخبز لذيذ!" },
  { char: "د", name: "دال", sound: "دَ", words: ["دب", "دراجة", "دفتر", "دولاب", "ديك"], emoji: "🐻", sentence: "دب كبير ولطيف.", tip: "الدال صوت مباشر وسهل.", mascot: "أنا الدال، والدب صديقي!" },
  { char: "ذ", name: "ذال", sound: "ذَ", words: ["ذرة", "ذيل", "ذهب", "ذئب", "ذراع"], emoji: "🌽", sentence: "ذرة صفراء جميلة.", tip: "أخرج طرف اللسان قليلًا.", mascot: "أنا الذال، والذرة مميزة!" },
  { char: "ر", name: "راء", sound: "رَ", words: ["رمان", "رأس", "ريشة", "رمل", "رسالة"], emoji: "🍎", sentence: "رمان لونه أحمر.", tip: "الراء يحتاج اهتزازًا خفيفًا.", mascot: "أنا الراء، وأحب الرمان!" },
  { char: "ز", name: "زاي", sound: "زَ", words: ["زهرة", "زرافة", "زيت", "زرع", "زر"], emoji: "🌸", sentence: "زهرة جميلة في الحقل.", tip: "الزاي فيه صفير خفيف.", mascot: "أنا الزاي، وهذه زهرة جميلة!" },
  { char: "س", name: "سين", sound: "سَ", words: ["سمكة", "سيارة", "سرير", "ساعة", "سحاب"], emoji: "🐟", sentence: "سمكة تسبح في البحر.", tip: "السين صوت ناعم وطويل قليلًا.", mascot: "أنا السين، والسمكة تسبح!" },
  { char: "ش", name: "شين", sound: "شَ", words: ["شمس", "شجرة", "شباك", "شارع", "شمعة"], emoji: "☀️", sentence: "الشمس تضيء السماء.", tip: "الشين يشبه السين مع نفَس أكثر.", mascot: "أنا الشين، وأحب الشمس!" },
  { char: "ص", name: "صاد", sound: "صَ", words: ["صقر", "صندوق", "صباح", "صحن", "صورة"], emoji: "🦅", sentence: "صقر يطير عاليًا.", tip: "الصاد صوت مفخم.", mascot: "أنا الصاد، والصقر قوي!" },
  { char: "ض", name: "ضاد", sound: "ضَ", words: ["ضفدع", "ضوء", "ضرس", "ضابط", "ضلع"], emoji: "🐸", sentence: "ضفدع يقفز قرب الماء.", tip: "الضاد يحتاج هدوءًا في التدريب.", mascot: "أنا الضاد، وأنا مميز جدًا!" },
  { char: "ط", name: "طاء", sound: "طَ", words: ["طائرة", "طاولة", "طماطم", "طبيب", "طير"], emoji: "✈️", sentence: "طائرة تطير في السماء.", tip: "الطاء مفخم وأوضح من التاء.", mascot: "أنا الطاء، والطائرة تحلق!" },
  { char: "ظ", name: "ظاء", sound: "ظَ", words: ["ظرف", "ظل", "ظبي", "ظفر", "ظلام"], emoji: "✉️", sentence: "ظرف على الطاولة.", tip: "الظاء قريب من الذال مع تفخيم.", mascot: "أنا الظاء، وهذا ظرف جميل!" },
  { char: "ع", name: "عين", sound: "عَ", words: ["عصفور", "عين", "عنب", "عسل", "علم"], emoji: "🐦", sentence: "عصفور يغني صباحًا.", tip: "العين يحتاج تدريبًا هادئًا ومتكررًا.", mascot: "أنا العين، والعصفور يغني!" },
  { char: "غ", name: "غين", sound: "غَ", words: ["غزال", "غيمة", "غرفة", "غراب", "غصن"], emoji: "🦌", sentence: "غزال يجري بخفة.", tip: "الغين يخرج من الحلق.", mascot: "أنا الغين، والغزال جميل!" },
  { char: "ف", name: "فاء", sound: "فَ", words: ["فيل", "فم", "فستان", "فراشة", "فأس"], emoji: "🐘", sentence: "فيل كبير ولطيف.", tip: "ضع الأسنان العليا على الشفة السفلى.", mascot: "أنا الفاء، والفيل معي!" },
  { char: "ق", name: "قاف", sound: "قَ", words: ["قمر", "قطة", "قلم", "قفص", "قارب"], emoji: "🌙", sentence: "القمر يضيء الليل.", tip: "القاف صوت قوي وواضح.", mascot: "أنا القاف، والقمر جميل!" },
  { char: "ك", name: "كاف", sound: "كَ", words: ["كتاب", "كرة", "كرسي", "كلب", "كوب"], emoji: "📘", sentence: "كتاب مفيد وممتع.", tip: "الكاف خفيف وواضح.", mascot: "أنا الكاف، والكتاب صديقي!" },
  { char: "ل", name: "لام", sound: "لَ", words: ["ليمون", "لعبة", "لبن", "لسان", "لون"], emoji: "🍋", sentence: "ليمون أصفر ولذيذ.", tip: "اللام يحتاج رفع طرف اللسان.", mascot: "أنا اللام، والليمون أصفر!" },
  { char: "م", name: "ميم", sound: "مَ", words: ["موز", "ماء", "مدرسة", "مطر", "مفتاح"], emoji: "🍌", sentence: "موزة شهية وصفراء.", tip: "الميم يخرج مع ضم الشفتين.", mascot: "أنا الميم، والموز لذيذ!" },
  { char: "ن", name: "نون", sound: "نَ", words: ["نجمة", "نمر", "نهر", "نخلة", "نافذة"], emoji: "⭐", sentence: "نجمة تلمع في السماء.", tip: "النون سهل ومحبب للأطفال.", mascot: "أنا النون، والنجمة تلمع!" },
  { char: "هـ", name: "هاء", sound: "هَ", words: ["هلال", "هدية", "هدهد", "هاتف", "هرم"], emoji: "🌙", sentence: "هلال جميل في السماء.", tip: "الهاء يخرج بنفَس لطيف.", mascot: "أنا الهاء، والهلال مضيء!" },
  { char: "و", name: "واو", sound: "وَ", words: ["وردة", "وجه", "ولد", "وسادة", "ورق"], emoji: "🌹", sentence: "وردة جميلة ورائحتها رائعة.", tip: "الواو يحتاج تدويرًا خفيفًا للشفتين.", mascot: "أنا الواو، والوردة جميلة!" },
  { char: "ي", name: "ياء", sound: "يَ", words: ["يد", "ياسمين", "يمامة", "ينبوع", "يوم"], emoji: "✋", sentence: "يد نظيفة وصغيرة.", tip: "الياء خفيف ويحتاج ابتسامة بسيطة.", mascot: "أنا الياء، وهذه يد صغيرة!" }
];

const fallbackOptions = [
  { word: "بيت", emoji: "🏠" },
  { word: "شجرة", emoji: "🌳" },
  { word: "كرة", emoji: "⚽" },
  { word: "قطة", emoji: "🐱" },
  { word: "ساعة", emoji: "⏰" },
  { word: "بحر", emoji: "🌊" },
  { word: "لبن", emoji: "🥛" },
  { word: "نهر", emoji: "🏞️" },
  { word: "باب", emoji: "🚪" },
  { word: "كرسي", emoji: "🪑" },
  { word: "تفاح", emoji: "🍎" },
  { word: "قلم", emoji: "✏️" }
];

const stages = [
  { id: 1, title: "مرحلة التعرف", desc: "تعرف على الحروف والكلمات.", unlockAt: 0 },
  { id: 2, title: "مرحلة الكتابة", desc: "اكتب الحرف أو الكلمة.", unlockAt: 60 },
  { id: 3, title: "مرحلة النطق", desc: "سجل صوت الطفل وقارن النطق.", unlockAt: 140 }
];

const dictationSamples = {
  word: [
    "أسد",
    "بيت",
    "قلم",
    "شمس",
    "وردة",
    "مدرسة"
  ],
  sentence: [
    "أنا أحب المدرسة",
    "هذا بيت جميل",
    "رأيت قطة صغيرة",
    "الشمس تشرق صباحا",
    "أمي تحب الزهور"
  ],
  paragraph: [
    "ذهب أحمد إلى المدرسة صباحا. حمل حقيبته وقرأ درسه ثم لعب مع أصدقائه.",
    "في الحديقة شجرة كبيرة وتحتها قطة صغيرة. جلس الطفل يقرأ كتابا جميلا.",
    "أحب أمي كثيرا. تساعدني في المذاكرة وتقرأ لي قصة قصيرة كل مساء."
  ]
};

let lastDictationSample = dictationSamples.word[0];
let lastErrorWords = [];
let currentIndex = 0;
let currentWordIndex = 0;
let score = 0;
let stars = 0;
let currentStage = 1;
let progress = 0;
let bestPronunciation = 0;
let dictationSuccess = 0;
let learnedLetters = new Set();
let writtenLetters = new Set();
let spokenLetters = new Set();

const state = {
  recognition: null,
  recordMeterTimer: null,
  mediaRecorder: null,
  supportsRecognition: false,
  supportsTTS: "speechSynthesis" in window
};

const $ = (id) => document.getElementById(id);

function saveProgress() {
  localStorage.setItem("arabicKidsProgressV4", JSON.stringify({
    currentIndex,
    currentWordIndex,
    score,
    stars,
    currentStage,
    progress,
    bestPronunciation,
    dictationSuccess,
    learnedLetters: [...learnedLetters],
    writtenLetters: [...writtenLetters],
    spokenLetters: [...spokenLetters]
  }));
}

function loadProgress() {
  try {
    const raw = localStorage.getItem("arabicKidsProgressV4");
    if (!raw) return;
    const data = JSON.parse(raw);
    currentIndex = data.currentIndex || 0;
    currentWordIndex = data.currentWordIndex || 0;
    score = data.score || 0;
    stars = data.stars || 0;
    currentStage = data.currentStage || 1;
    progress = data.progress || 0;
    bestPronunciation = data.bestPronunciation || 0;
    dictationSuccess = data.dictationSuccess || 0;
    learnedLetters = new Set(data.learnedLetters || []);
    writtenLetters = new Set(data.writtenLetters || []);
    spokenLetters = new Set(data.spokenLetters || []);
  } catch (e) {
    console.warn("تعذر تحميل التقدم", e);
  }
}

function normalizeArabic(text) {
  return (text || "")
    .replace(/[\u064B-\u065F]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/[^\u0621-\u064A\s]/g, "")
    .trim();
}

function similarity(a, b) {
  a = normalizeArabic(a);
  b = normalizeArabic(b);
  if (!a || !b) return 0;
  if (a === b) return 100;
  let matches = 0;
  const max = Math.max(a.length, b.length);
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    if (a[i] === b[i]) matches++;
  }
  const bonus = a.includes(b) || b.includes(a) ? 0.2 : 0;
  return Math.min(100, Math.round(((matches / max) + bonus) * 100));
}

function tokenizeArabic(text) {
  return (text || "").trim().split(/\s+/).filter(Boolean);
}

function currentLetter() {
  return alphabet[currentIndex];
}

function currentWord() {
  return currentLetter().words[currentWordIndex] || currentLetter().words[0];
}

function speakText(text) {
  if (!state.supportsTTS) {
    const el = $("speechSupportBox");
    if (el) el.textContent = "المتصفح الحالي لا يدعم تشغيل الصوت بشكل مناسب.";
    return;
  }
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "ar-SA";
  utterance.rate = 0.85;
  utterance.pitch = 1.08;
  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}

function confettiBurst() {
  const sparkLayer = $("sparkLayer");
  for (let i = 0; i < 16; i++) {
    const s = document.createElement("div");
    s.className = "spark";
    s.textContent = Math.random() > 0.5 ? "⭐" : "✨";
    s.style.right = Math.random() * 100 + "vw";
    s.style.top = 45 + Math.random() * 28 + "vh";
    sparkLayer.appendChild(s);
    setTimeout(() => s.remove(), 1200);
  }
}

function renderLetters() {
  const lettersGrid = $("lettersGrid");
  lettersGrid.innerHTML = "";
  alphabet.forEach((item, index) => {
    const btn = document.createElement("button");
    btn.className = "letter-btn";
    if (index === currentIndex) btn.classList.add("active");
    if (learnedLetters.has(item.char)) btn.classList.add("done");
    btn.textContent = item.char;
    btn.title = item.name;
    btn.addEventListener("click", () => {
      currentIndex = index;
      currentWordIndex = 0;
      updateLessonView();
      renderLetters();
      drawGuide();
      buildQuestion();
      saveProgress();
    });
    lettersGrid.appendChild(btn);
  });
}

function renderStages() {
  const levelGrid = $("levelGrid");
  levelGrid.innerHTML = "";
  stages.forEach(stage => {
    const unlocked = score >= stage.unlockAt || stage.id === 1;
    const div = document.createElement("div");
    div.className = "level-card" + (currentStage === stage.id ? " active" : "") + (!unlocked ? " locked" : "");
    div.innerHTML = `<strong>${stage.title}</strong><p style="margin:8px 0 0;line-height:1.8;color:var(--muted);">${stage.desc}</p>`;
    div.onclick = () => {
      if (!unlocked) {
        $("stageText").textContent = `لفتح ${stage.title} اجمع ${stage.unlockAt} نقطة أولًا.`;
        return;
      }
      currentStage = stage.id;
      $("stageText").textContent = `${stage.title}: ${stage.desc}`;
      renderStages();
    };
    levelGrid.appendChild(div);
  });
}

function renderWordChoices() {
  const box = $("lessonWordsBox");
  box.innerHTML = `<strong>كلمات الحرف ${currentLetter().char}:</strong><div class="word-buttons"></div>`;
  const buttonsWrap = box.querySelector(".word-buttons");
  currentLetter().words.forEach((word, index) => {
    const btn = document.createElement("button");
    btn.className = "word-chip" + (index === currentWordIndex ? " active" : "");
    btn.textContent = word;
    btn.onclick = () => {
      currentWordIndex = index;
      updateLessonView();
      saveProgress();
    };
    buttonsWrap.appendChild(btn);
  });
}

function updateQuestionText() {
  const questionText = $("questionText");
  if (questionText) {
    questionText.textContent = `اختر الكلمة التي تبدأ بالحرف: ${currentLetter().char}`;
  }
}

function updateLessonView() {
  const item = currentLetter();
  $("displayLetter").textContent = item.char;
  $("displayName").textContent = `اسم الحرف: ${item.name}`;
  $("displaySound").textContent = `الصوت: ${item.sound}`;
  $("displayWord").textContent = `الكلمة الحالية: ${currentWord()}`;
  $("wordExample").textContent = `${item.emoji} مثال بصري: ${currentWord()} تبدأ بحرف ${item.char}.`;
  $("heroLetter").textContent = item.char;
  $("mascotText").textContent = item.mascot;
  $("lessonTip").textContent = `نصيحة: ${item.tip}`;
  const target = $("targetPronunciation");
  if (target) target.textContent = `قل: ${currentWord()}`;
  renderWordChoices();
  updateQuestionText();
}

function updateParentPanel() {
  const learnPercent = Math.round((learnedLetters.size / alphabet.length) * 100);
  const writePercent = Math.round((writtenLetters.size / alphabet.length) * 100);
  const speechPercent = Math.round((spokenLetters.size / alphabet.length) * 100);
  const dictPercent = Math.min(100, dictationSuccess * 20);

  if ($("parentLearnPercent")) $("parentLearnPercent").textContent = learnPercent + "%";
  if ($("parentWritePercent")) $("parentWritePercent").textContent = writePercent + "%";
  if ($("parentSpeechPercent")) $("parentSpeechPercent").textContent = speechPercent + "%";
  if ($("parentDictationPercent")) $("parentDictationPercent").textContent = dictPercent + "%";

  if ($("parentLearnBar")) $("parentLearnBar").style.width = learnPercent + "%";
  if ($("parentWriteBar")) $("parentWriteBar").style.width = writePercent + "%";
  if ($("parentSpeechBar")) $("parentSpeechBar").style.width = speechPercent + "%";
  if ($("parentDictationBar")) $("parentDictationBar").style.width = dictPercent + "%";

  if ($("parentSummary")) {
    $("parentSummary").innerHTML = `
      الطفل أتقن <strong>${learnedLetters.size}</strong> حرفًا،
      وكتب <strong>${writtenLetters.size}</strong> عنصرًا،
      وسجل نطقًا جيدًا في <strong>${spokenLetters.size}</strong> حرفًا،
      وأنهى <strong>${dictationSuccess}</strong> تدريبات إملاء بنجاح.
    `;
  }
}

function updateStats() {
  const autoStage = score >= 140 ? 3 : score >= 60 ? 2 : 1;
  if (autoStage > currentStage) currentStage = autoStage;

  $("scoreValue").textContent = score;
  $("starsValue").textContent = stars;
  $("stageValue").textContent = currentStage;
  $("learnedValue").textContent = learnedLetters.size;
  $("pronounceValue").textContent = bestPronunciation + "%";
  if ($("progressBar")) $("progressBar").style.width = Math.min(100, progress) + "%";

  renderStages();
  updateParentPanel();
}

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function buildQuestion() {
  const gameStage = $("gameStage");
  if (!gameStage) return;
  gameStage.innerHTML = "";

  const item = currentLetter();
  const targetWord = currentWord();
  const wrong = shuffle(fallbackOptions.filter(x => x.word !== targetWord)).slice(0, 3);
  const options = shuffle([{ word: targetWord, emoji: item.emoji, correct: true }, ...wrong.map(x => ({ ...x, correct: false }))]);

  options.forEach(option => {
    const btn = document.createElement("button");
    btn.className = "game-option";
    btn.innerHTML = `<div>${option.emoji}</div><div style="font-size:.95rem">${option.word}</div>`;
    btn.onclick = () => {
      if (option.correct) {
        score += 10;
        stars += 1;
        progress += 10;
        learnedLetters.add(item.char);
        $("gameResult").textContent = `أحسنت! ${option.word} تبدأ بحرف ${item.char} 🎉`;
        confettiBurst();
        speakText(`أحسنت. ${option.word} تبدأ بحرف ${item.char}`);
      } else {
        score = Math.max(0, score - 2);
        $("gameResult").textContent = "حاول مرة أخرى.";
      }
      updateStats();
      renderLetters();
      saveProgress();
    };
    gameStage.appendChild(btn);
  });
}

function showTab(id) {
  ["lessonSection", "gameSection", "pronounceSection", "dictationSection", "parentSection"].forEach(sectionId => {
    const el = $(sectionId);
    if (el) el.classList.toggle("section-hidden", sectionId !== id);
  });

  document.querySelectorAll("[data-tab]").forEach(btn => {
    btn.classList.toggle("active-tab", btn.dataset.tab === id);
  });
}

document.querySelectorAll("[data-tab]").forEach(btn => {
  btn.addEventListener("click", () => showTab(btn.dataset.tab));
});

function setupTopButtons() {
  $("startJourney")?.addEventListener("click", () => {
    showTab("lessonSection");
    speakText("هيا نبدأ رحلة الحروف العربية");
  });

  $("goParentBtn")?.addEventListener("click", () => {
    showTab("parentSection");
  });

  $("introSoundBtn")?.addEventListener("click", () => {
    speakText("مرحبًا بك في أكاديمية الحروف العربية. اختر حرفًا ثم كلمة، واكتبها أو انطقها.");
  });

  $("speakLetterBtn")?.addEventListener("click", () => {
    speakText(`${currentLetter().name}. ${currentLetter().sound}`);
  });

  $("speakWordBtn")?.addEventListener("click", () => {
    speakText(currentWord());
  });

  $("nextWordBtn")?.addEventListener("click", () => {
    currentWordIndex = (currentWordIndex + 1) % currentLetter().words.length;
    updateLessonView();
    saveProgress();
  });

  $("speakSentenceBtn")?.addEventListener("click", () => {
    speakText(currentLetter().sentence);
  });

  $("prevLetterBtn")?.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + alphabet.length) % alphabet.length;
    currentWordIndex = 0;
    updateLessonView();
    renderLetters();
    drawGuide();
    buildQuestion();
    saveProgress();
  });

  $("nextLetterBtn")?.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % alphabet.length;
    currentWordIndex = 0;
    updateLessonView();
    renderLetters();
    drawGuide();
    buildQuestion();
    saveProgress();
  });

  $("newQuestionBtn")?.addEventListener("click", buildQuestion);
  $("readQuestionBtn")?.addEventListener("click", () => {
    speakText(`اختر الكلمة التي تبدأ بالحرف ${currentLetter().char}`);
  });
}

const canvas = $("drawCanvas");
const ctx = canvas ? canvas.getContext("2d") : null;
let drawing = false;
let totalDrawDistance = 0;
let lastPoint = null;

function drawGuide() {
  if (!canvas || !ctx) return;
  totalDrawDistance = 0;
  lastPoint = null;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#fcfdff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.setLineDash([10, 8]);
  ctx.strokeStyle = "rgba(255,143,171,.35)";
  ctx.lineWidth = 2;
  ctx.strokeRect(12, 12, canvas.width - 24, canvas.height - 24);
  ctx.setLineDash([]);
  ctx.font = "bold 120px Tahoma";
  ctx.fillStyle = "rgba(108,99,255,.12)";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(currentWord().length <= 3 ? currentWord() : currentLetter().char, canvas.width / 2, canvas.height / 2 + 10);
}

function getPos(e) {
  const rect = canvas.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;
  return {
    x: (clientX - rect.left) * (canvas.width / rect.width),
    y: (clientY - rect.top) * (canvas.height / rect.height)
  };
}

function startDraw(e) {
  drawing = true;
  const p = getPos(e);
  lastPoint = p;
  ctx.beginPath();
  ctx.moveTo(p.x, p.y);
}

function draw(e) {
  if (!drawing) return;
  e.preventDefault();
  const p = getPos(e);
  ctx.lineWidth = 12;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.strokeStyle = "#ff5d8f";
  ctx.lineTo(p.x, p.y);
  ctx.stroke();
  if (lastPoint) {
    totalDrawDistance += Math.hypot(p.x - lastPoint.x, p.y - lastPoint.y);
  }
  lastPoint = p;
}

function endDraw() {
  drawing = false;
  ctx.closePath();
  lastPoint = null;
}

function setupCanvas() {
  if (!canvas || !ctx) return;
  canvas.addEventListener("mousedown", startDraw);
  canvas.addEventListener("mousemove", draw);
  canvas.addEventListener("mouseup", endDraw);
  canvas.addEventListener("mouseleave", endDraw);
  canvas.addEventListener("touchstart", startDraw, { passive: false });
  canvas.addEventListener("touchmove", draw, { passive: false });
  canvas.addEventListener("touchend", endDraw);

  $("clearCanvasBtn")?.addEventListener("click", drawGuide);
  $("checkWritingBtn")?.addEventListener("click", () => {
    if (totalDrawDistance < 120) {
      $("writingResult").textContent = "حاول كتابة الحرف أو الكلمة بشكل أوضح.";
      return;
    }
    score += 8;
    stars += 1;
    progress += 8;
    learnedLetters.add(currentLetter().char);
    writtenLetters.add(`${currentLetter().char}:${currentWord()}`);
    $("writingResult").textContent = `رائع! تمت كتابة ${currentWord()} بشكل جيد 🌟`;
    confettiBurst();
    updateStats();
    renderLetters();
    saveProgress();
  });
}

function setupSpeech() {
  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  state.supportsRecognition = !!SpeechRecognition;

  const supportBox = $("speechSupportBox");
  if (supportBox) {
    supportBox.textContent = state.supportsRecognition
      ? "الصوت يعمل. يمكن تشغيل النطق النموذجي ومحاولة التعرف على كلام الطفل."
      : "تشغيل الصوت متاح، لكن التعرف على الكلام قد لا يكون مدعومًا هنا. جرّب Chrome أو Edge.";
  }

  if (state.supportsRecognition) {
    state.recognition = new SpeechRecognition();
    state.recognition.lang = "ar-SA";
    state.recognition.interimResults = true;
    state.recognition.continuous = false;

    state.recognition.onresult = (event) => {
      let transcript = "";
      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript + " ";
      }
      $("recognizedText").textContent = `النص الملتقط: ${transcript.trim() || "..."}`;
    };

    state.recognition.onend = () => {
      clearInterval(state.recordMeterTimer);
      $("recordLevel").style.width = "0%";
      $("startRecordBtn").disabled = false;
    };
  }

  $("listenModelBtn")?.addEventListener("click", () => speakText(currentWord()));

  $("startRecordBtn")?.addEventListener("click", () => {
    $("pronounceResult").textContent = "استمع الآن إلى الطفل وهو ينطق الكلمة...";
    $("recognizedText").textContent = "جارٍ الاستماع...";
    $("startRecordBtn").disabled = true;

    clearInterval(state.recordMeterTimer);
    state.recordMeterTimer = setInterval(() => {
      $("recordLevel").style.width = (20 + Math.random() * 75) + "%";
    }, 90);

    if (state.recognition) {
      try { state.recognition.start(); } catch (e) {}
    }
  });

  $("stopRecordBtn")?.addEventListener("click", () => {
    clearInterval(state.recordMeterTimer);
    $("recordLevel").style.width = "0%";
    $("startRecordBtn").disabled = false;

    if (state.recognition) {
      try { state.recognition.stop(); } catch (e) {}
    }

    const captured = $("recognizedText").textContent.replace("النص الملتقط:", "").trim();
    if (!captured || captured === "جارٍ الاستماع..." || captured === "...") {
      $("pronounceResult").textContent = "لم يتم التقاط كلام واضح. حاول مرة أخرى.";
      return;
    }

    const target = currentWord();
    const scoreResult = similarity(captured, target);
    $("speechScoreText").textContent = scoreResult + "%";
    $("speechScoreBar").style.width = scoreResult + "%";
    bestPronunciation = Math.max(bestPronunciation, scoreResult);

    if (scoreResult >= 70) {
      score += 12;
      stars += 2;
      progress += 12;
      spokenLetters.add(currentLetter().char);
      learnedLetters.add(currentLetter().char);
      $("pronounceResult").textContent = `ممتاز! النطق قريب جدًا من كلمة ${target} 🎉`;
      confettiBurst();
    } else if (scoreResult >= 40) {
      score += 4;
      $("pronounceResult").textContent = `جيد جدًا. حاول إعادة نطق كلمة ${target} ببطء ووضوح.`;
    } else {
      $("pronounceResult").textContent = "حاول مرة أخرى بعد الاستماع للنموذج.";
    }

    updateStats();
    renderLetters();
    saveProgress();
  });
}

function getSelectedDictationLevel() {
  return $("dictationLevelSelect")?.value || "word";
}

function pickRandomSample(level) {
  const list = dictationSamples[level];
  return list[Math.floor(Math.random() * list.length)];
}

function updateDictationPrompt() {
  const prompt = $("dictationPrompt");
  if (prompt) {
    prompt.innerHTML = `<strong>الإملاء الحالي:</strong> ${lastDictationSample}`;
  }
}

function renderDictationReview(inputText) {
  const expectedWords = tokenizeArabic(lastDictationSample);
  const typedWords = tokenizeArabic(inputText);
  const maxLen = Math.max(expectedWords.length, typedWords.length);
  let review = [];
  let correctCount = 0;
  lastErrorWords = [];

  for (let i = 0; i < maxLen; i++) {
    const expected = expectedWords[i] || "";
    const typed = typedWords[i] || "";

    if (expected && normalizeArabic(expected) === normalizeArabic(typed)) {
      correctCount++;
      review.push(`<span class="correct-word">${typed}</span>`);
    } else {
      if (expected) lastErrorWords.push(expected);
      if (expected || typed) {
        review.push(`
          <span class="error-word">
            ${typed || "—"}
            <span class="expected-word">الصحيح: ${expected || "—"}</span>
          </span>
        `);
      }
    }
  }

  const percent = expectedWords.length ? Math.round((correctCount / expectedWords.length) * 100) : 0;

  $("dictationResult").innerHTML = `نسبة الصحة: <strong>${percent}%</strong> — الصحيح ${correctCount} من ${expectedWords.length}.`;
  $("dictationReview").innerHTML = review.join(" ");

  if (percent >= 80) {
    score += 15;
    stars += 2;
    progress += 10;
    dictationSuccess++;
    confettiBurst();
  } else if (percent >= 50) {
    score += 6;
  }

  updateStats();
  saveProgress();
}

function setupDictation() {
  $("playDictationBtn")?.addEventListener("click", () => {
    speakText(lastDictationSample);
  });

  $("dictationLevelSelect")?.addEventListener("change", () => {
    const level = getSelectedDictationLevel();
    lastDictationSample = pickRandomSample(level);
    lastErrorWords = [];
    $("dictationInput").value = "";
    $("dictationResult").textContent = "ستظهر نتيجة التصحيح هنا.";
    $("dictationReview").textContent = "سيظهر النص المصحح هنا، والكلمات الخاطئة ستكون باللون الأحمر.";
    updateDictationPrompt();
  });

  $("newDictationBtn")?.addEventListener("click", () => {
    const level = getSelectedDictationLevel();
    lastDictationSample = pickRandomSample(level);
    lastErrorWords = [];
    $("dictationInput").value = "";
    $("dictationResult").textContent = "اكتب النص الجديد ثم اضغط صحح الكتابة.";
    $("dictationReview").textContent = "سيظهر النص المصحح هنا، والكلمات الخاطئة ستكون باللون الأحمر.";
    updateDictationPrompt();
  });

  $("clearDictationBtn")?.addEventListener("click", () => {
    $("dictationInput").value = "";
  });

  $("checkDictationBtn")?.addEventListener("click", () => {
    const input = $("dictationInput").value.trim();
    if (!input) {
      $("dictationResult").textContent = "اكتب أولًا كلمة أو جملة أو فقرة حتى يتم تصحيحها.";
      return;
    }
    renderDictationReview(input);
  });

  $("retryErrorsBtn")?.addEventListener("click", () => {
    if (!lastErrorWords.length) {
      $("dictationResult").textContent = "ممتاز، لا توجد أخطاء لإعادة كتابتها الآن.";
      return;
    }
    $("dictationInput").value = lastErrorWords.join(" ");
    $("dictationPrompt").innerHTML = `<strong>أعد كتابة الكلمات التي كان فيها خطأ:</strong> ${lastErrorWords.join(" - ")}`;
    $("dictationReview").innerHTML = lastErrorWords.map(word => `<span class="error-word">${word}</span>`).join(" ");
    $("dictationResult").textContent = "أعد كتابة الكلمات السابقة بشكل صحيح ثم اضغط صحح الكتابة.";
  });
}

function setupParentActions() {
  $("downloadReportBtn")?.addEventListener("click", () => {
    const text = [
      "تقرير تقدم الطفل",
      "=================",
      `النقاط: ${score}`,
      `النجوم: ${stars}`,
      `الحروف المنجزة: ${learnedLetters.size} من ${alphabet.length}`,
      `عناصر الكتابة: ${writtenLetters.size}`,
      `حروف النطق: ${spokenLetters.size}`,
      `أفضل نتيجة نطق: ${bestPronunciation}%`,
      `نجاحات الإملاء: ${dictationSuccess}`
    ].join("\n");

    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "report.txt";
    a.click();
    URL.revokeObjectURL(url);
  });

  $("resetProgressBtn")?.addEventListener("click", () => {
    if (!confirm("هل تريد إعادة التقدم بالكامل؟")) return;

    localStorage.removeItem("arabicKidsProgressV4");
    currentIndex = 0;
    currentWordIndex = 0;
    score = 0;
    stars = 0;
    currentStage = 1;
    progress = 0;
    bestPronunciation = 0;
    dictationSuccess = 0;
    learnedLetters = new Set();
    writtenLetters = new Set();
    spokenLetters = new Set();
    lastDictationSample = dictationSamples.word[0];
    lastErrorWords = [];

    updateLessonView();
    renderLetters();
    drawGuide();
    buildQuestion();
    updateStats();
    updateDictationPrompt();

    if ($("dictationInput")) $("dictationInput").value = "";
    if ($("dictationReview")) $("dictationReview").textContent = "سيظهر النص المصحح هنا، والكلمات الخاطئة ستكون باللون الأحمر.";
    if ($("dictationResult")) $("dictationResult").textContent = "ستظهر نتيجة التصحيح هنا.";
  });
}

function init() {
  loadProgress();
  updateLessonView();
  renderLetters();
  drawGuide();
  buildQuestion();
  updateStats();
  updateDictationPrompt();
  setupTopButtons();
  setupCanvas();
  setupSpeech();
  setupDictation();
  setupParentActions();
  showTab("lessonSection");
}

document.addEventListener("DOMContentLoaded", init);