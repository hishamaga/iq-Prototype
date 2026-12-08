const questionBank = [];

function addSet(difficulty, questions) {
  questions.forEach(([category, text, correctAnswer, wrongAnswers]) => {
    questionBank.push({ difficulty, category, text, correctAnswer, wrongAnswers });
  });
}

addSet("easy", [
  ["رياضيات", "ما ناتج 7 + 5؟", "12", ["10", "11", "13"]],
  ["رياضيات", "ما ناتج 8 × 7؟", "56", ["48", "54", "63"]],
  ["رياضيات", "ما ناتج 72 ÷ 8؟", "9", ["8", "10", "12"]],
  ["رياضيات", "كم يساوي ربع العدد 80؟", "20", ["15", "25", "40"]],
  ["رياضيات", "أكمل النمط: 3، 6، 9، 12، ...", "15", ["14", "16", "18"]],
  ["حزورة", "ما الشيء الذي يجففك، لكنه يصبح مبللاً أثناء عمله؟", "المنشفة", ["الصابون", "المروحة", "المشط"]],
  ["حزورة", "له عقارب ووجه، لكنه لا يصفق ولا يتكلم. ما هو؟", "الساعة", ["الدمية", "المرآة", "الكتاب"]],
  ["حزورة", "فيه مدن بلا بيوت وأنهار بلا ماء. ما هو؟", "الخريطة", ["الحديقة", "الكتاب", "الصورة"]],
  ["حزورة", "شيء يخصك، لكن الآخرين يستعملونه أكثر منك. ما هو؟", "اسمك", ["قلمك", "مفتاحك", "حذاؤك"]],
  ["حزورة", "كم شهراً في السنة يحتوي على 28 يوماً على الأقل؟", "12 شهراً", ["شهراً واحداً", "شهران", "6 أشهر"]],
  ["علوم", "كم كوكباً معترفاً به في مجموعتنا الشمسية؟", "8 كواكب", ["7 كواكب", "9 كواكب", "10 كواكب"]],
  ["علوم", "ما أكبر كواكب المجموعة الشمسية؟", "المشتري", ["الأرض", "زحل", "نبتون"]],
  ["تاريخ", "من أول إنسان مشى على سطح القمر؟", "نيل أرمسترونغ", ["يوري غاغارين", "باز ألدرين", "مايكل كولينز"]],
  ["جغرافيا", "ما أكبر محيط على الأرض من حيث المساحة؟", "المحيط الهادئ", ["المحيط الأطلسي", "المحيط الهندي", "المحيط المتجمد الشمالي"]],
  ["علوم", "ما الصيغة الكيميائية للماء؟", "H₂O", ["CO₂", "O₂", "NaCl"]],
  ["كتب", "من مؤلف رواية «البؤساء»؟", "فيكتور هوغو", ["ليو تولستوي", "تشارلز ديكنز", "فيودور دوستويفسكي"]],
  ["كتب", "من ابتكر شخصية المحقق شيرلوك هولمز؟", "آرثر كونان دويل", ["أغاثا كريستي", "جول فيرن", "تشارلز ديكنز"]],
  ["شعر", "من لُقّب بشاعر النيل؟", "حافظ إبراهيم", ["أحمد شوقي", "نزار قباني", "إيليا أبو ماضي"]],
  ["فن", "من رسم لوحة الموناليزا؟", "ليوناردو دافنشي", ["رافائيل", "فنسنت فان غوخ", "كلود مونيه"]],
  ["جغرافيا", "ما عاصمة اليابان؟", "طوكيو", ["كيوتو", "أوساكا", "هيروشيما"]]
]);

addSet("medium", [
  ["رياضيات", "ما ناتج 15٪ من 200؟", "30", ["25", "35", "40"]],
  ["رياضيات", "إذا كان 5x − 7 = 18، فما قيمة x؟", "5", ["4", "6", "7"]],
  ["رياضيات", "ما ناتج ثلاثة أرباع العدد 80؟", "60", ["40", "50", "70"]],
  ["رياضيات", "ما ناتج 144 ÷ 12؟", "12", ["10", "11", "14"]],
  ["رياضيات", "أكمل النمط: 2، 6، 12، 20، ...", "30", ["28", "32", "36"]],
  ["منطق", "إذا كانت 5 آلات تصنع 5 قطع في 5 دقائق، فكم دقيقة تحتاج 100 آلة لصنع 100 قطعة بالمعدل نفسه؟", "5 دقائق", ["1 دقيقة", "20 دقيقة", "100 دقيقة"]],
  ["منطق", "أبوان وابنان ذهبوا في نزهة، وكان عددهم ثلاثة أشخاص فقط. كيف ذلك؟", "جد وأب وابن", ["أخوان وابن", "ثلاثة آباء", "أب وثلاثة أبناء"]],
  ["حزورة", "لديك 6 بيضات. كسرتَ بيضتين وطبختَ البيضتين نفسيهما وأكلتهما. كم بيضة بقيت؟", "4 بيضات", ["بيضتان", "3 بيضات", "6 بيضات"]],
  ["حزورة", "دخلت غرفة مظلمة ومعك عود ثقاب واحد، وفيها شمعة ومصباح وموقد. ما أول شيء تشعله؟", "عود الثقاب", ["الشمعة", "المصباح", "الموقد"]],
  ["منطق", "كل الورود أزهار، وبعض الأزهار تذبل سريعاً. هل يلزم أن الورود تذبل سريعاً؟", "لا، لا يلزم ذلك", ["نعم، كل الورود تذبل سريعاً", "لا توجد ورود", "كل الأزهار ورود"]],
  ["تاريخ", "في أي عام بدأت الثورة الفرنسية؟", "1789", ["1776", "1815", "1848"]],
  ["تاريخ", "أي حضارة أنشأت مدينة ماتشو بيتشو؟", "حضارة الإنكا", ["الرومان", "المايا", "الفايكنغ"]],
  ["جغرافيا", "ما عاصمة كندا؟", "أوتاوا", ["تورونتو", "فانكوفر", "مونتريال"]],
  ["كتب", "من مؤلف رواية «دون كيخوته»؟", "ميغيل دي ثيربانتس", ["ويليام شكسبير", "فيكتور هوغو", "دانتي أليغييري"]],
  ["علوم", "ما الرمز الكيميائي للذهب؟", "Au", ["Ag", "Fe", "Gd"]],
  ["تاريخ", "في أي عام انتهت الحرب العالمية الثانية؟", "1945", ["1939", "1944", "1950"]],
  ["فن وتاريخ", "في أي مدينة هندية يقع تاج محل؟", "أغرا", ["دلهي", "مومباي", "جايبور"]],
  ["موسيقى", "من ألّف السيمفونية التاسعة الشهيرة؟", "لودفيغ فان بيتهوفن", ["فولفغانغ أماديوس موزارت", "يوهان سباستيان باخ", "فريدريك شوبان"]],
  ["علوم", "ما الغاز الذي تمتصه النباتات من الهواء أثناء البناء الضوئي؟", "ثاني أكسيد الكربون", ["الأكسجين", "النيتروجين", "الهيدروجين"]],
  ["علوم", "كم عدد عظام جسم الإنسان البالغ عادةً؟", "206 عظمات", ["186 عظمة", "196 عظمة", "226 عظمة"]]
]);

addSet("hard", [
  ["رياضيات", "ما الجذر التربيعي للعدد 2025؟", "45", ["35", "40", "55"]],
  ["رياضيات", "إذا كان 3(x − 4) = 33، فما قيمة x؟", "15", ["11", "13", "17"]],
  ["رياضيات", "عند رمي حجرَي نرد متوازنين، ما احتمال أن يكون مجموع الرقمين 7؟", "1⁄6", ["1⁄12", "1⁄4", "1⁄3"]],
  ["رياضيات", "أكمل النمط: 5، 9، 17، 33، ...", "65", ["49", "57", "66"]],
  ["رياضيات", "ما ناتج ثلثي 90 مضافاً إليه 15؟", "75", ["65", "70", "80"]],
  ["منطق", "ثلاثة مفاتيح خارج غرفة، وداخلها مصباح تقليدي يسخن عند إضاءته. يمكنك دخول الغرفة مرة واحدة فقط. كيف تعرف المفتاح الصحيح؟", "شغّل الأول دقائق ثم أطفئه، ثم شغّل الثاني؛ المضيء للثاني، والدافئ للأول، والبارد للثالث", ["شغّل المفاتيح الثلاثة وادخل", "جرّب كل مفتاح بعد دخول الغرفة", "لا يمكن معرفة ذلك"]],
  ["منطق", "ذئب وماعز وملفوفة تحتاج لعبور نهر بقارب يحمل واحداً منها معك. ما أقل عدد من الرحلات ذهاباً أو إياباً لعبورها كلها دون ترك الذئب مع الماعز أو الماعز مع الملفوفة؟", "7 رحلات", ["5 رحلات", "6 رحلات", "9 رحلات"]],
  ["حزورة", "لديك قطعتان نقديتان مجموعهما 30. إحداهما ليست من فئة 10. ما القطعتان؟", "قطعة 20 وقطعة 10", ["قطعتا 15", "قطعة 25 وقطعة 5", "قطعتان من فئة 10"]],
  ["منطق", "في سباق، تجاوزتَ المتسابق الذي في المركز الثاني. في أي مركز أصبحت؟", "المركز الثاني", ["المركز الأول", "المركز الثالث", "المركز الأخير"]],
  ["حزورة", "رجل ينظر إلى صورة ويقول: ليس لي إخوة أو أخوات، لكن والد هذا الشخص هو ابن أبي. من في الصورة؟", "ابنه", ["أبوه", "عمه", "جده"]],
  ["فيزياء", "ما قيمة سرعة الضوء في الفراغ بالتعريف الدقيق؟", "299,792,458 متراً في الثانية", ["300,000 متراً في الثانية", "29,979,245 متراً في الثانية", "299,792,458 كيلومتراً في الثانية"]],
  ["تاريخ", "في أي عام وُقّع الميثاق الأعظم (Magna Carta)؟", "1215", ["1066", "1315", "1415"]],
  ["كتب", "من ألّف «الكوميديا الإلهية»؟", "دانتي أليغييري", ["جيوفاني بوكاتشيو", "فرانشيسكو بترارك", "ميغيل دي ثيربانتس"]],
  ["جغرافيا", "ما أكبر صحراء في العالم من حيث المساحة، إذا شملت الصحارى القطبية؟", "صحراء القارة القطبية الجنوبية", ["الصحراء الكبرى", "صحراء غوبي", "صحراء شبه الجزيرة العربية"]],
  ["تاريخ الطباعة", "من ارتبط اسمه بتطوير الطباعة بالحروف المتحركة في أوروبا في القرن الخامس عشر؟", "يوهان غوتنبرغ", ["ماركو بولو", "ليوناردو دافنشي", "نيكولاس كوبرنيكوس"]],
  ["علوم", "ما العدد الذري لعنصر الكربون؟", "6", ["4", "8", "12"]],
  ["علوم", "عند أي درجة مئوية يغلي الماء النقي عند ضغط جوي واحد تقريباً؟", "100 درجة مئوية", ["0 درجة مئوية", "90 درجة مئوية", "120 درجة مئوية"]],
  ["تاريخ", "في أي عام سقط جدار برلين؟", "1989", ["1979", "1991", "2001"]],
  ["علوم", "أي قاعدة نيتروجينية توجد في RNA بدلاً من الثايمين الموجود في DNA؟", "اليوراسيل", ["الأدينين", "السيتوسين", "الغوانين"]],
  ["فلسفة", "من ألّف كتاب «الجمهورية»؟", "أفلاطون", ["أرسطو", "سقراط", "هيرودوت"]]
]);

for (const difficulty of ["easy", "medium", "hard"]) {
  const set = questionBank.filter((question) => question.difficulty === difficulty);
  const mathCount = set.filter((question) => question.category === "رياضيات").length;
  if (set.length !== 20 || mathCount !== 5) {
    throw new Error(`مجموعة ${difficulty} تحتاج 20 سؤالاً وخمسة أسئلة رياضيات بالضبط.`);
  }
}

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

  question.displayAnswers.forEach((answer, index) => {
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
  const isCorrect = index === question.displayCorrect;
  buttons.forEach((button) => button.disabled = true);

  if (isCorrect) {
    score++;
    selectedButton.classList.add("correct");
    playAnswerSound(true);
  } else {
    score = Math.max(0, score - 1);
    selectedButton.classList.add("wrong");
    buttons[question.displayCorrect].classList.add("correct");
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
  const answerSlots = shuffle(Array.from({ length: 20 }, (_, index) => Math.floor(index / 5)));
  selectedQuestions.forEach((question, index) => {
    question.displayCorrect = answerSlots[index];
    question.displayAnswers = shuffle(question.wrongAnswers);
    question.displayAnswers.splice(question.displayCorrect, 0, question.correctAnswer);
  });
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
