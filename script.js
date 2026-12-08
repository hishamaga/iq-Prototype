const questionBank = [];

function addQuestion(category, text, answers, correct, difficulty) {
  questionBank.push({ category, text, answers, correct, difficulty });
}

for (let i = 1; i <= 40; i++) {
  const a = i + 4;
  const b = i * 3;
  const result = a + b;
  addQuestion("رياضيات", `ما ناتج جمع ${a} و${b}؟`, [result - 3, result + 1, result, result + 5], 2);

  const start = i + 5;
  const next = start + i;
  addQuestion("أنماط", `أكمل التسلسل: ${start}، ${start + i}، ${start + i * 2}، ...`, [next + i * 2 - 1, next + i * 2, next + i * 2 + 2, next + i * 2 + 4], 1);
}

for (let i = 1; i <= 30; i++) {
  const boxes = i % 4 + 2;
  const amount = i;
  const divisibleTotal = boxes * amount;
  addQuestion(
    "منطق",
    `وزعت ${divisibleTotal} كرة بالتساوي على ${boxes} صناديق. كم كرة في كل صندوق؟`,
    [amount - 1, amount, amount + 1, amount + 2],
    1
  );

  const half = i * 2;
  addQuestion("رياضيات", `كم يساوي نصف العدد ${half * 2}؟`, [half - 2, half, half + 2, half * 2], 1);
}

for (let i = 1; i <= 25; i++) {
  const younger = i + 3;
  const older = younger + i;
  addQuestion(
    "منطق",
    `كان عمر زيد ${younger} عاماً وعمر كريم أكبر منه بـ${i} سنوات. كم عمر كريم؟`,
    [older - 2, older - 1, older, older + 2],
    2
  );
}

for (let i = 1; i <= 15; i++) {
  const words = [
    ["الشمس", "القمر", "الكوكب", "المقلمة"],
    ["تفاح", "برتقال", "كمثرى", "سيارة"],
    ["طيار", "طبيب", "مهندس", "قطار"],
    ["مربع", "مثلث", "دائرة", "كرسي"],
    ["أحمر", "أزرق", "أخضر", "دراجة"]
  ];
  const group = words[i % words.length];
  addQuestion("لغة", `أي كلمة لا تنتمي إلى المجموعة؟`, group, 3);
}

for (let i = 1; i <= 12; i++) {
  const next = i * 2 + 2;
  addQuestion("أنماط", `ما العدد التالي؟ ${i * 2}، ${i * 3}، ${i * 4}، ${i * 5}، ...`, [i * 5 + i - 1, i * 6, i * 6 + 2, i * 7], 1);
}

[
  ["منطق", "كل الطيور لها أجنحة، والعصفور طائر، إذن:", ["العصفور بلا جناح", "العصفور له جناحان", "الجناح طائر", "كل ما له جناح طائر"], 1],
  ["منطق", "إذا كان اليوم ثلاثاء، فبعد يومين يكون:", ["الخميس", "الجمعة", "الأحد", "الاثنين"], 0],
  ["لغة", "ما مرادف «سعيد»؟", ["حزين", "مسرور", "غاضب", "خائف"], 1],
  ["لغة", "ما عكس «قديم»؟", ["قديم جداً", "حديث", "قريب", "بارد"], 1],
  ["رياضيات", "ما ناتج 9 × 7؟", ["56", "63", "72", "81"], 1],
  ["رياضيات", "ما ناتج 100 ÷ 5؟", ["10", "20", "25", "50"], 1],
  ["حكمة", "ما الشيء الذي يزداد كلما أخذت منه؟", ["الماء", "الحفرة", "المال", "الوقت"], 1],
  ["حكمة", "ماذا يكون أخضر في الأرض وأحمر في السماء؟", ["الورق", "البروكلي", "الطماطم", "الضوء"], 2]
].forEach((q) => addQuestion(q[0], q[1], q[2], q[3]));

for (let i = 1; i <= 32; i++) {
  const first = i * 2 + 10;
  const second = i * 3 + 5;
  const sum = first + second;
  addQuestion("رياضيات", `احسب ${first} + ${second}.`, [sum - 4, sum - 1, sum, sum + 3], 2);

  const difference = i * 8 - i;
  addQuestion("رياضيات", `احسب ${i * 8} - ${i}.`, [difference - 3, difference, difference + 3, difference + 6], 1);

  const product = i * (i + 2);
  addQuestion("رياضيات", `اضرب ${i} في ${i + 2}.`, [product - i, product, product + i, product + i * 2], 1);

  const divided = i * 6;
  addQuestion("رياضيات", `اقسم ${divided} على 6.`, [i - 1, i, i + 1, i + 2], 1);

  const sequence = i * 5;
  addQuestion("أنماط", `أكمل التسلسل: 5، 10، 15، 20، ...`, [sequence - 5, sequence, sequence + 5, sequence + 10], 1);
}

[
  ["تاريخ", "من هو مؤسس الإمبراطورية المغولية؟", ["جنكيز خان", "هولاكو", "قوبلاي خان", "تيمورلنك"], 0],
  ["تاريخ", "في أي عام سقطت الأندلس؟", ["1492", "1453", "1517", "1236"], 0],
  ["تاريخ", "من بنى الكعبة التي نعرفها اليوم؟", ["النبي إسماعيل", "النبي إبراهيم", "لا أحد", "النبي محمد"], 1],
  ["تاريخ", "ما اسم أول جامعة في العالم؟", ["القرويين", "الأزهر", "بولونيا", "كامبريدج"], 0],
  ["تاريخ", "من قاد الثورة الفرنسية؟", ["الأحرار", "الشعب الفرنسي", "الملكية", "النبلاء وحدهم"], 1],
  ["تاريخ", "أين نشأت الحضارة الفرعونية؟", ["نهر النيل", "نهر دجلة", "نهر الفرات", "نهر اليانغتسي"], 0],
  ["تاريخ", "من رسم لوحة الموناليزا؟", ["ميكيلانجيلو", "رافائيل", "ليوناردو دافنشي", "بيكاسو"], 2],
  ["تاريخ", "في أي بلد نشأت الألعاب الأولمبية؟", ["اليونان", "إيطاليا", "فرنسا", "مصر"], 0],
  ["تاريخ", "من اكتشف أمركة؟", ["كولومبوس", "فاسكو دا غاما", "ماجلان", "نيلسون"], 0],
  ["تاريخ", "ما عاصمة الدولة العباسية؟", ["بغداد", "دمشق", "القاهرة", "قرطبة"], 0],
  ["عالم", "أي كوكب هو الأكبر في المجموعة الشمسية؟", ["المريخ", "زحل", "المشتري", "نبتون"], 2],
  ["عالم", "ما أسرع حيوان بري؟", ["الأسد", "الفهد", "الغزال", "الحصان"], 1],
  ["عالم", "أي غاز تنبعث منه الأشجار؟", ["الأكسجين", "النيتروجين", "الهيدروجين", "ثاني أكسيد الكربون"], 0],
  ["عالم", "كم كوكباً يدور حول الشمس؟", ["7", "8", "9", "10"], 1],
  ["عالم", "أين يقع تاج محل؟", ["الهند", "باكستان", "إيران", "تركيا"], 0],
  ["عالم", "ما أطول نهر في العالم؟", ["الأمازون", "النيل", "الدانوب", "الميكونغ"], 1],
  ["عالم", "ما عاصمة اليابان؟", ["طوكيو", "سيول", "بكين", "أوساكا"], 0],
  ["عالم", "ما أكبر محيط؟", ["الهادئ", "الأطلسي", "الهندي", "المتجمد"], 0],
  ["عالم", "ما الدولة التي لها علم يظهر ورقة القيقب؟", ["كندا", "النرويج", "فنلندا", "سويسرا"], 0],
  ["عالم", "كم قارة توجد في العالم؟", ["5", "6", "7", "8"], 2],
  ["شعر", "من هو شاعر النيل؟", ["أحمد شوقي", "حافظ إبراهيم", "نزار قباني", "المتنبي"], 1],
  ["شعر", "من قال «على قدر أهل العزم تأتي العزائم»؟", ["أحمد شوقي", "المتنبي", "أبو الطيب المتنبي", "البحتري"], 1],
  ["شعر", "من كتب معلقة امرؤ القيس؟", ["امرؤ القيس", "عنترة", "زهير بن أبي سلمى", "لبيد"], 0],
  ["شعر", "ما بحر بيت «إذا غامرت في شرف مروم»؟", ["الطويل", "البسيط", "الكامل", "الوافر"], 1],
  ["شعر", "من شاعر برز في العصر العباسي؟", ["المتنبي", "إيليا أبو ماضي", "جبران خليل جبران", "محمود درويش"], 0],
  ["أمثلة عالمية", "أي اختراع صنعته آن توده؟", ["آلة نفخ الهواء", "آلة حفر الأنفاق", "فأرة الحاسوب", "شبكة Wi-Fi"], 2],
  ["أمثلة عالمية", "من عرف بنظرية النسبية؟", ["إينشتاين", "نيوتن", "تسلا", "غاليليو"], 0],
  ["أمثلة عالمية", "ما اسم مكتشف جاذبية الأرض؟", ["نيوتن", "داروين", "كوبرنيكوس", "أرخميدس"], 0],
  ["أمثلة عالمية", "من وضع نظرية التطور؟", ["داروين", "لامارك", "مندل", "هوك"], 0],
  ["أمثلة عالمية", "أي دولة صنعت أول طابعة أبتكرها جوتنبرغ؟", ["ألمانيا", "فرنسا", "إيطاليا", "إنجلترا"], 0],
  ["كتب", "من مؤلف رواية البؤساء؟", ["فيكتور هوجو", "دوستويفسكي", "تولستوي", "هوميروس"], 0],
  ["كتب", "من مؤلف رواية الأمير؟", ["ميكافيلي", "مونتسكيو", "لوك", "روسو"], 0],
  ["كتب", "من مؤلف ألف ليلة وليلة؟", ["مؤلف مجهول", "الجاحظ", "الطبري", "ابن المقفع"], 0],
  ["كتب", "من كتب رواية الحرب والسلام؟", ["تولستوي", "دوستويفسكي", "شيكسبير", "بروست"], 0],
  ["كتب", "من مؤلف رواية الجريمة والعقاب؟", ["دوستويفسكي", "كافكا", "هيمنغواي", "أورويل"], 0],
  ["علوم", "ما وحدة قياس قوة التيار؟", ["الأمبير", "الفولت", "الواط", "الأوم"], 0],
  ["علوم", "ما أسرع سرعة في الكون؟", ["سرعة الضوء", "سرعة الصوت", "سرعة الرياح", "سرعة الأرض"], 0],
  ["علوم", "ما أكثر العناصر وفرة في الشمس؟", ["الهيدروجين", "الأكسجين", "الكربون", "النيون"], 0],
  ["علوم", "ما اسم أكبر عضو في جسم الإنسان؟", ["الجلد", "الكبد", "الرئة", "المعدة"], 0],
  ["علوم", "ما نوع الكائن الذي ينتج الأكسجين في المحيط؟", ["العوالق النباتية", "قنديل البحر", "المرجان", "الحوت"], 0]
].forEach((q) => addQuestion(q[0], q[1], q[2], q[3]));

if (questionBank.length !== 400) {
  throw new Error(`تم بناء ${questionBank.length} سؤالاً بدلاً من 400`);
}

questionBank.forEach((question, index) => {
  if (index < 134) question.difficulty = "easy";
  else if (index < 267) question.difficulty = "medium";
  else question.difficulty = "hard";
});

let currentIndex = 0;
let score = 0;
let answered = false;
let selectedQuestions = [];
let elapsedSeconds = 0;
let selectedDifficulty = "medium";
let skipRemaining = 3;
let timerId = null;
let musicContext = null;
let musicNodes = null;

const startCard = document.getElementById("startCard");
const quizCard = document.getElementById("quizCard");
const resultCard = document.getElementById("resultCard");
const questionNumber = document.getElementById("questionNumber");
const progressFill = document.getElementById("progressFill");
const category = document.getElementById("category");
const questionText = document.getElementById("questionText");
const answersContainer = document.getElementById("answers");
const nextButton = document.getElementById("nextButton");
const scoreElement = document.getElementById("score");
const toast = document.getElementById("toast");
const timerElement = document.getElementById("timer");
const timerValue = document.getElementById("timerValue");
const skipButton = document.getElementById("skipButton");
const skipCount = document.getElementById("skipCount");
const withdrawButton = document.getElementById("withdrawButton");
const bestScoreElement = document.getElementById("bestScore");
let bestScore = Number(localStorage.getItem("iq-best-score") || 0);
bestScoreElement.textContent = bestScore;

const volumeControl = document.getElementById("volumeControl");
const volumeValue = document.getElementById("volumeValue");
const volumeButton = document.getElementById("volumeButton");
const volumePanel = document.getElementById("volumePanel");
let volumeLevel = Number(localStorage.getItem("iq-volume") || 150) / 100;
volumeControl.value = String(Math.round(volumeLevel * 100));
volumeValue.textContent = `${volumeControl.value}%`;

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function renderQuestion() {
  const question = selectedQuestions[currentIndex];
  answered = false;
  skipButton.disabled = skipRemaining === 0;
  skipCount.textContent = skipRemaining;
  questionNumber.textContent = `${currentIndex + 1} من 20`;
  progressFill.style.width = `${((currentIndex + 1) / 20) * 100}%`;
  category.textContent = question.category;
  questionText.textContent = question.text;
  answersContainer.innerHTML = "";
  nextButton.disabled = true;
  nextButton.innerHTML = currentIndex === 19
    ? 'عرض النتيجة <span aria-hidden="true">←</span>'
    : 'السؤال التالي <span aria-hidden="true">←</span>';

  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer";
    button.innerHTML = `<span class="answer-letter">${String.fromCharCode(65 + index)}</span><span>${answer}</span>`;
    button.addEventListener("click", () => selectAnswer(index, button));
    answersContainer.appendChild(button);
  });
}

function selectAnswer(index, selectedButton) {
  if (answered) return;
  answered = true;
  const question = selectedQuestions[currentIndex];
  const buttons = [...answersContainer.querySelectorAll(".answer")];
  const isCorrect = index === question.correct;
  buttons.forEach((button) => button.disabled = true);

  if (isCorrect) {
    score++;
    selectedButton.classList.add("correct");
    playAnswerSound(true);
  } else {
    score = Math.max(0, score - 1);
    selectedButton.classList.add("wrong");
    buttons[question.correct].classList.add("correct");
    playAnswerSound(false);
  }

  scoreElement.textContent = score;
  scoreElement.classList.remove("bump");
  void scoreElement.offsetWidth;
  scoreElement.classList.add("bump");
  showToast(isCorrect ? "إجابة صحيحة! +1" : "إجابة خاطئة! -1");
  nextButton.disabled = false;
}

function playAnswerSound(isCorrect) {
  const context = musicContext || new (window.AudioContext || window.webkitAudioContext)();
  musicContext ||= context;
  if (context.state === "suspended") context.resume();

  const now = context.currentTime;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = isCorrect ? "sine" : "triangle";

  if (isCorrect) {
    oscillator.frequency.setValueAtTime(520, now);
    oscillator.frequency.exponentialRampToValueAtTime(780, now + 0.12);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.34 * volumeLevel, now + 0.02);
  } else {
    oscillator.frequency.setValueAtTime(180, now);
    oscillator.frequency.exponentialRampToValueAtTime(110, now + 0.18);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.30 * volumeLevel, now + 0.02);
  }

  gain.gain.exponentialRampToValueAtTime(0.0001, now + (isCorrect ? 0.24 : 0.28));
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(now);
  oscillator.stop(now + (isCorrect ? 0.26 : 0.30));
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 1100);
}

function updateTimer() {
  const minutes = Math.floor(elapsedSeconds / 60);
  const seconds = elapsedSeconds % 60;
  timerValue.textContent = `${minutes}:${String(seconds).padStart(2, "0")}`;
  timerElement.classList.toggle("warning", elapsedSeconds >= 540);
  if (elapsedSeconds >= 600) {
    clearInterval(timerId);
    timerId = null;
    showResult();
  } else {
    elapsedSeconds++;
  }
}

function startQuiz() {
  currentIndex = 0;
  score = 0;
  elapsedSeconds = 0;
  skipRemaining = 3;
  scoreElement.textContent = "0";
  const pool = questionBank.filter((question) => question.difficulty === selectedDifficulty);
  selectedQuestions = shuffle(pool).slice(0, 20);
  startCard.classList.add("hidden");
  resultCard.classList.add("hidden");
  quizCard.classList.remove("hidden");
  renderQuestion();
  updateTimer();
  clearInterval(timerId);
  timerId = setInterval(updateTimer, 1000);
}

function showResult() {
  clearInterval(timerId);
  timerId = null;
  quizCard.classList.add("hidden");
  resultCard.classList.remove("hidden");

  const completedInTime = elapsedSeconds < 600;
  const speedBonus = completedInTime
    ? Math.max(0, 10 - Math.floor(elapsedSeconds / 60))
    : 0;
  const finalScore = score + speedBonus;
  document.getElementById("finalScore").textContent = finalScore;

  if (finalScore > bestScore) {
    bestScore = finalScore;
    localStorage.setItem("iq-best-score", String(bestScore));
    bestScoreElement.textContent = bestScore;
    bestScoreElement.classList.remove("bump");
    void bestScoreElement.offsetWidth;
    bestScoreElement.classList.add("bump");
  }

  const resultMinutes = Math.floor(elapsedSeconds / 60);
  const resultSeconds = elapsedSeconds % 60;
  document.getElementById("speedDetails").textContent =
    `إجابات: ${score} من 20  •  مكافأة السرعة: +${speedBonus}  •  الزمن: ${resultMinutes}:${String(resultSeconds).padStart(2, "0")}`;

  let title = "نتيجة جيدة";
  let message = "أظهرت قدرات جيدة، ومع مزيد من التدريب ستصبح أفضل.";
  if (finalScore >= 27) {
    title = "عبقري!";
    message = "نتيجة مذهلة! تفكيرك المنطقي والرياضي في مستوى ممتاز.";
  } else if (finalScore >= 21) {
    title = "ذكي جداً";
    message = "نتيجة قوية تثبت أن لديك مهارات تحليلية مميزة.";
  } else if (finalScore >= 14) {
    title = "نتيجة جيدة";
    message = "لديك أساس جيد، والمحاولة المستمرة سترفع نتيجتك.";
  } else {
    title = "تحتاج للممارسة";
    message = "لا تقلق، الذكاء مهارة قابلة للنمو. جرّب مرة أخرى!";
  }
  document.getElementById("resultTitle").textContent = title;
  document.getElementById("resultMessage").textContent = message;
}

function goToStart() {
  clearInterval(timerId);
  timerId = null;
  quizCard.classList.add("hidden");
  resultCard.classList.add("hidden");
  startCard.classList.remove("hidden");
  score = 0;
  scoreElement.textContent = "0";
}

nextButton.addEventListener("click", () => {
  if (!answered) return;
  if (currentIndex < 19) {
    currentIndex++;
    renderQuestion();
  } else {
    showResult();
  }
});

skipButton.addEventListener("click", () => {
  if (skipRemaining <= 0) return;
  skipRemaining--;
  skipCount.textContent = skipRemaining;
  showToast("تم تخطي السؤال");

  if (currentIndex < 19) {
    currentIndex++;
    renderQuestion();
  } else {
    showResult();
  }
});

withdrawButton.addEventListener("click", () => {
  const confirmed = window.confirm("هل تريد الانسحاب وإنهاء الاختبار؟");
  if (!confirmed) return;

  clearInterval(timerId);
  timerId = null;
  quizCard.classList.add("hidden");
  resultCard.classList.remove("hidden");

  const speedBonus = elapsedSeconds < 600
    ? Math.max(0, 10 - Math.floor(elapsedSeconds / 60))
    : 0;
  const finalScore = score + speedBonus;

  document.getElementById("finalScore").textContent = finalScore;
  document.getElementById("resultTitle").textContent = "تم الانسحاب";
  document.getElementById("resultMessage").textContent =
    "تم إنهاء الاختبار مبكراً. يمكنك المحاولة مرة أخرى وتحسين نتيجتك.";

  const minutes = Math.floor(elapsedSeconds / 60);
  const seconds = elapsedSeconds % 60;
  document.getElementById("speedDetails").textContent =
    `إجابات: ${score} من 20  •  مكافأة السرعة: +${speedBonus}  •  الزمن: ${minutes}:${String(seconds).padStart(2, "0")}`;

  if (finalScore > bestScore) {
    bestScore = finalScore;
    localStorage.setItem("iq-best-score", String(bestScore));
    bestScoreElement.textContent = bestScore;
  }
});

document.getElementById("startButton").addEventListener("click", startQuiz);
document.getElementById("restartButton").addEventListener("click", goToStart);
document.getElementById("brandButton").addEventListener("click", goToStart);

document.querySelectorAll(".difficulty-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".difficulty-button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    selectedDifficulty = button.dataset.difficulty;
  });
});

const dailyFacts = [
  "العقل يحتاج إلى النوم لترتيب الذكريات وتقوية التعلم.",
  "تنويع التعلم قد يساعد على تحسين قوة الاسترجاع.",
  "قراءة الشعر تنشط مناطق لغوية وإبداعية متنوعة.",
  "حل الأسئلة الزمنية يحسن الانتباه واتخاذ القرار."
];
const dailyFact = document.getElementById("dailyFact");
dailyFact.textContent = dailyFacts[Math.floor(Math.random() * dailyFacts.length)];

const themeButton = document.getElementById("themeButton");
const savedTheme = localStorage.getItem("iq-theme");
if (savedTheme === "dark") document.documentElement.dataset.theme = "dark";

themeButton.addEventListener("click", () => {
  const isDark = document.documentElement.dataset.theme === "dark";
  if (isDark) {
    delete document.documentElement.dataset.theme;
    localStorage.setItem("iq-theme", "light");
  } else {
    document.documentElement.dataset.theme = "dark";
    localStorage.setItem("iq-theme", "dark");
  }
});

const musicButton = document.getElementById("musicButton");

function stopMusic() {
  if (!musicNodes) return;
  clearInterval(musicNodes.sequence);
  musicNodes.master.gain.setTargetAtTime(0, musicContext.currentTime, 0.12);
  window.setTimeout(() => {
    musicNodes.oscillators.forEach((oscillator) => {
      try { oscillator.stop(); } catch (_) {}
    });
    musicNodes = null;
  }, 400);
  musicButton.classList.remove("active");
  musicButton.setAttribute("aria-label", "تشغيل الموسيقى");
}

function startMusic() {
  musicContext ||= new (window.AudioContext || window.webkitAudioContext)();
  if (musicContext.state === "suspended") musicContext.resume();
  const master = musicContext.createGain();
  const warmth = musicContext.createBiquadFilter();
  warmth.type = "lowpass";
  warmth.frequency.value = 1800;
  master.gain.value = 0;
  warmth.connect(master);
  master.connect(musicContext.destination);
  master.gain.setTargetAtTime(0.20 * volumeLevel, musicContext.currentTime, 0.7);

  const oscillators = new Set();
  const notes = [261.63, 329.63, 392.00, 493.88, 392.00, 329.63, 293.66, 349.23];
  let noteIndex = 0;

  function playChime() {
    if (!musicNodes) return;
    const now = musicContext.currentTime;
    const oscillator = musicContext.createOscillator();
    const overtone = musicContext.createOscillator();
    const gain = musicContext.createGain();
    const overtoneGain = musicContext.createGain();
    const frequency = notes[noteIndex % notes.length];
    noteIndex++;

    oscillator.type = "sine";
    overtone.type = "triangle";
    oscillator.frequency.setValueAtTime(frequency, now);
    overtone.frequency.setValueAtTime(frequency * 2, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.42 * volumeLevel, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.8);
    overtoneGain.gain.setValueAtTime(0.08 * volumeLevel, now);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, now + 1.5);

    oscillator.connect(gain);
    overtone.connect(overtoneGain);
    gain.connect(warmth);
    overtoneGain.connect(warmth);
    oscillator.start(now);
    overtone.start(now);
    oscillator.stop(now + 3);
    overtone.stop(now + 1.6);
    oscillators.add(oscillator);
    oscillators.add(overtone);
  }

  playChime();
  const sequence = setInterval(playChime, 1450);
  musicNodes = { master, oscillators, sequence };
  musicButton.classList.add("active");
  musicButton.setAttribute("aria-label", "إيقاف الموسيقى");
}

musicButton.addEventListener("click", () => {
  if (musicNodes) stopMusic();
  else startMusic();
});

volumeButton.addEventListener("click", (event) => {
  event.stopPropagation();
  volumePanel.classList.toggle("open");
  volumeButton.classList.toggle("active");
});

volumeControl.addEventListener("input", () => {
  const percent = Number(volumeControl.value);
  volumeLevel = percent / 100;
  volumeValue.textContent = `${percent}%`;
  localStorage.setItem("iq-volume", String(percent));

  if (musicNodes) {
    musicNodes.master.gain.setTargetAtTime(0.20 * volumeLevel, musicContext.currentTime, 0.08);
  }
});

document.addEventListener("click", (event) => {
  if (!volumePanel.contains(event.target) && event.target !== volumeButton) {
    volumePanel.classList.remove("open");
    volumeButton.classList.remove("active");
  }
});
