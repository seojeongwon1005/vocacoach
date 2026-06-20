/* ==========================================================================
   VocaCoach Application Logic (JavaScript)
   ========================================================================== */

// 1. Diagnostic Questionnaire Data
const questions = [
  {
    category: "학습 정보 선호도",
    question: "새로운 영어 단어를 만났을 때, 가장 먼저 알고 싶은 정보는 무엇인가요?",
    options: [
      { text: "단어의 정확한 한국어 일대일 대응 뜻과 스펠링", type: "mem" },
      { text: "단어가 실제 문장 속에서 다른 단어들과 결합하는 형태와 뉘앙스", type: "ctx" }
    ]
  },
  {
    category: "나만의 단어장 구성",
    question: "자신만의 단어장(Voca book)을 만든다면 어떤 형태로 구성하고 싶나요?",
    options: [
      { text: "왼쪽에는 영어 단어, 오른쪽에는 한국어 뜻을 깔끔하게 정리한 표", type: "mem" },
      { text: "단어가 포함된 짧은 신문 기사나 소설 문장, 예문 카드 위주의 구성", type: "ctx" }
    ]
  },
  {
    category: "암기 및 복습 방식",
    question: "단어를 암기하고 복습할 때 가장 효과적이라고 느끼는 방법은 무엇인가요?",
    options: [
      { text: "종이로 가리거나 앱의 플래시카드를 이용해 빠르게 자가 테스트 반복하기", type: "mem" },
      { text: "해당 단어가 사용된 오디오/비디오 클립을 보거나 직접 짧은 문장을 작문해보기", type: "ctx" }
    ]
  },
  {
    category: "어휘 기억 메커니즘",
    question: "기억에서 오랫동안 잊혀지지 않는 단어들의 공통점은 무엇인가요?",
    options: [
      { text: "시험 직전 깜지를 쓰거나 단어장에서 반복적으로 노출해 확실히 암기한 단어", type: "mem" },
      { text: "미드나 원서를 볼 때 혹은 대화 속에서 흐름상 강렬한 인상을 남겼던 단어", type: "ctx" }
    ]
  },
  {
    category: "적정 학습량과 깊이",
    question: "하루에 외울 수 있는 적정 단어량에 대한 본인의 생각은 어떠한가요?",
    options: [
      { text: "비교적 많은 양(하루 30~50개)을 규칙적으로 훑어보며 누적 회독하는 것이 좋다.", type: "mem" },
      { text: "적은 양(하루 5~10개)이라도 사전의 상세한 쓰임새와 예문을 깊이 연구하는 것이 좋다.", type: "ctx" }
    ]
  },
  {
    category: "어휘 인출과 응용",
    question: "영어 에세이를 작성할 때 모르는 단어가 생기면 어떻게 대처하나요?",
    options: [
      { text: "한국어 사전에서 유사한 뜻을 가진 영단어를 찾아 스펠링을 기입한다.", type: "mem" },
      { text: "비슷한 주제의 영문 에세이를 검색해보고, 영미권 화자들이 흔히 쓰는 표현을 통째로 빌려 쓴다.", type: "ctx" }
    ]
  }
];

// 2. Vocabulary Study Database
const vocabularyList = [
  {
    spelling: "Procrastinate",
    phonetics: "/prəʊˈkræstɪneɪt/",
    part: "동사",
    meaning: "미루다, 미루고 안 하다",
    etymology: "pro (앞으로) + crastinus (내일의) = 내일로 미루다",
    synonyms: "delay, postpone, defer, put off",
    sentenceEn: "People often <span class='highlight-word'>procrastinate</span> when faced with complex or boring tasks.",
    sentenceKo: "사람들은 종종 복잡하거나 지루한 작업에 직면했을 때 일을 미룬다.",
    collocations: [
      "procrastinate on homework (숙제를 미루다)",
      "tend to procrastinate (미루는 경향이 있다)",
      "procrastinate until the deadline (마감일까지 미루다)"
    ],
    blankSentence: "I decided not to ________ any longer and started my project immediately.",
    blankAnswer: "procrastinate",
    learned: false
  },
  {
    spelling: "Ebullient",
    phonetics: "/ɪˈbʌliənt/",
    part: "형용사",
    meaning: "패기만만한, 사기가 충천한, 활기 넘치는",
    etymology: "e (밖으로) + bullire (끓다) = 열정 등이 밖으로 끓어 넘치는",
    synonyms: "exuberant, enthusiastic, buoyant, lively",
    sentenceEn: "The team was in an <span class='highlight-word'>ebullient</span> mood after winning the championship.",
    sentenceKo: "결승전에서 승리한 후 팀은 사기가 충천한(들뜬) 분위기였다.",
    collocations: [
      "ebullient personality (쾌활하고 열정적인 성격)",
      "ebullient enthusiasm (끓어오르는 열정)",
      "in an ebullient mood (사기가 충천한 기분인)"
    ],
    blankSentence: "Her ________ expression and laughter brightened up the entire office.",
    blankAnswer: "ebullient",
    learned: false
  },
  {
    spelling: "Resilient",
    phonetics: "/rɪˈzɪliənt/",
    part: "형용사",
    meaning: "회복력 있는, 탄력 있는, 굳센",
    etymology: "re (다시) + salire (튀어 오르다) = 충격 후 다시 튀어 제자리로 돌아오는",
    synonyms: "elastic, buoyant, tough, flexible",
    sentenceEn: "He is a <span class='highlight-word'>resilient</span> businessman who quickly recovers from any failure.",
    sentenceKo: "그는 어떤 실패에서도 빠르게 극복해내는 회복력 있는 기업가이다.",
    collocations: [
      "resilient economy (위기를 견뎌내는 회복력 있는 경제)",
      "resilient material (탄성 복원력이 뛰어난 소재)",
      "mentally resilient (정신적으로 굳센)"
    ],
    blankSentence: "Children are often surprisingly ________, adapting quickly to new environments.",
    blankAnswer: "resilient",
    learned: false
  }
];

// 3. Archetype Recommendation Configurations
const recommendations = {
  mem: {
    title: "체계적인 암기형 (The Structured Memorizer)",
    icon: "📝",
    themeClass: "fill-mem",
    glowColor: "rgba(59, 130, 246, 0.45)",
    brief: "철저한 계획 아래 플래시카드와 반복적 회독을 통해 빠르고 기계적인 단어 확장에 강점을 가진 스타일입니다.",
    desc: "당신은 체계적이고 구조화된 방식으로 단어의 철자 및 뜻을 암기하는 능력이 뛰어납니다. 짧은 시간 안에 많은 단어를 훑어보고 여러 번 복습하는 누적 회독법에 알맞습니다. 다만 맥락에서 떨어뜨려 외울 경우 스펠링은 기억나지만 정작 영어 작문이나 회화에서 단어를 응용하기 어려울 수 있습니다.",
    strategies: [
      "에빙하우스 망각곡선 주기 복습: 단어 암기 후 10분 뒤, 1일 뒤, 7일 뒤, 30일 뒤 등 간격을 두어 누적으로 자가 테스트(인출)를 진행하세요.",
      "어근(Root)과 접사(Affix) 분석 학습: 단어의 어원을 분리해서 익히면 형태소들의 조합 규칙에 의해 모르는 단어도 구조적으로 암기할 수 있습니다.",
      "라이트너 박스(Leitner Box) 시스템 활용: 아는 단어는 복습 주기가 긴 박스로 보내고, 자주 헷갈리는 단어는 주기가 짧은 박스로 집중 관리하여 시간을 단축하세요."
    ],
    tools: [
      "<strong>Anki(안키) 플래시카드 앱</strong>: 망각곡선 기반의 스페이싱 리피티션(간격 반복) 알고리즘이 적용된 최강의 암기 앱",
      "<strong>단어 가리개 종이판</strong>: 단어장 오른쪽 뜻 부분을 반사판으로 가리고 즉각적으로 '알고 있는가?'를 1초 이내에 자가 판단하는 아날로그 방식 학습"
    ]
  },
  ctx: {
    title: "맥락 중심 문맥형 (The Contextualizer)",
    icon: "🌐",
    themeClass: "fill-ctx",
    glowColor: "rgba(16, 185, 129, 0.45)",
    brief: "단어의 일대일 대응 뜻 암기보다, 문맥과 뉘앙스를 통해 자연스럽게 어휘를 습득하는 능력이 뛰어난 스타일입니다.",
    desc: "당신은 단어 하나만 따로 떼서 외우기보다는 영문 책, 뉴스, 미드 등 텍스트의 맥락 속에서 단어의 쓰임새와 의미를 유추할 때 뇌가 더 활성화됩니다. 문맥을 이해하므로 실제 어휘 활용도가 매우 높지만, 상대적으로 기계적인 암기 주기를 놓치면 철자(Spelling)가 헷갈리거나 단어를 외우는 속도가 다소 더디다고 느낄 수 있습니다.",
    strategies: [
      "다독(Extensive Reading)과 오디오 섀도잉: 쉬운 어휘가 포함된 소설이나 뉴스 기사를 쭉 읽어내려 가며 자연스럽게 단어를 마주하는 횟수를 늘리세요.",
      "Collocation(연어) 위주 덩어리(Chunk) 암기: 단어 단독으로 외우지 않고 <i>'procrastinate on homework'</i>와 같이 짝을 이뤄 자주 쓰는 전치사/명사와 함께 묶어 외우세요.",
      "맥락 영작 및 아웃풋 훈련: 배운 단어로 자신의 일상을 묘사하는 1~2개 문장을 직접 영작해 보고 소리 내어 3번 읽으세요."
    ],
    tools: [
      "<strong>YouGlish(유글리쉬)</strong>: 유튜브 영상 속에서 전 세계 원어민들이 해당 단어를 실제 어떤 문장 맥락에서 발음하고 활용하는지 모아 보여주는 사이트",
      "<strong>Kindle / 전자책 리더기</strong>: 원서를 읽으며 모르는 단어가 나왔을 때, 리딩 플로우를 끊지 않고 사전 검색 및 영영 풀이 예문을 하이라이팅하는 도구"
    ]
  },
  mix: {
    title: "전천후 하이브리드형 (The Balanced Hybrid)",
    icon: "🧩",
    themeClass: "fill-mix",
    glowColor: "rgba(245, 158, 11, 0.45)",
    brief: "암기형의 신속성과 문맥형의 실용적 활용도를 동시에 가지고 있는 균형 잡힌 다재다능 학습자입니다.",
    desc: "당신은 빠르고 기계적인 플래시카드 암기와 예문을 통한 실전 쓰임새 파악 모두에 강한 면모를 보입니다. 하나의 성향에 치우치기보다 '문맥 파악 후 플래시카드 추가'로 이어지는 융합형 학습 흐름(Hybrid Workflow)을 만들었을 때 가장 강력한 시너지를 얻습니다.",
    strategies: [
      "문맥 인출식 플래시카드: 플래시카드 앞면에 단어만 적지 말고, 예문의 단어 자리를 빈칸(________)으로 뚫어두어 문맥을 보며 단어를 떠올리는 카드 덱을 구축하세요.",
      "1차 리딩 후 2차 정밀 학습: 미드나 기사를 읽으며 대략적으로 추측했던 모르는 단어들을 학습 후반부에 정밀 단어장으로 추출해 철자와 어원을 기계적으로 단단히 고정시키세요.",
      "학습 모드 주기적 전환: 주중에는 단어장을 통한 신속한 누적 암기를 진행하고, 주말에는 한 주 동안 모은 단어들로 짧은 에세이나 작문 연습을 번갈아 해보세요."
    ],
    tools: [
      "<strong>Quizlet(퀴즈렛)</strong>: 단어 카드 매칭 및 암기 모드와 문맥 퀴즈를 모두 지원하는 다목적 어휘 학습 서비스",
      "<strong>나만의 문맥 노트</strong>: 시중에 판매되는 단어장이 아닌, 내가 공부한 문맥(유튜브, 책, 수업 등)에서 추출하여 만든 1:1 맞춤형 수제 단어장"
    ]
  }
};

// 4. App State Variables
let currentQuestionIndex = 0;
let quizAnswers = [];
let activeResultType = "mix";
let currentWordIndex = 0;
let activeStudyMode = "mem";

// 5. DOM Elements
const sections = {
  intro: document.getElementById("intro-section"),
  quiz: document.getElementById("quiz-section"),
  result: document.getElementById("result-section"),
  recommendation: document.getElementById("recommendation-section"),
  study: document.getElementById("study-section"),
  completion: document.getElementById("completion-section")
};

// 6. Utility Functions for Page Transitions
function navigateToSection(targetKey) {
  // Hide all sections
  Object.values(sections).forEach(section => {
    section.classList.remove("active");
  });
  
  // Show target section
  sections[targetKey].classList.add("active");
  
  // Scroll back to top smoothly
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// 7. Quiz Flow Functions
function startQuiz() {
  currentQuestionIndex = 0;
  quizAnswers = [];
  loadQuestion(0);
  navigateToSection("quiz");
}

function loadQuestion(index) {
  const currentQ = questions[index];
  
  // Update Question UI info
  document.getElementById("current-question-num").textContent = index + 1;
  document.getElementById("quiz-category").textContent = currentQ.category;
  document.getElementById("question-title").textContent = currentQ.question;
  
  // Update progress bar
  const progressPct = ((index + 1) / questions.length) * 100;
  document.getElementById("quiz-progress-bar").style.width = `${progressPct}%`;
  
  // Set Options (Option A is index 0, Option B is index 1)
  const optionA = document.getElementById("option-a");
  const optionB = document.getElementById("option-b");
  
  document.getElementById("option-a-text").textContent = currentQ.options[0].text;
  document.getElementById("option-b-text").textContent = currentQ.options[1].text;
  
  // Store attributes data-type
  optionA.setAttribute("data-type", currentQ.options[0].type);
  optionB.setAttribute("data-type", currentQ.options[1].type);
}

function handleAnswerSelection(type) {
  quizAnswers.push(type);
  
  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex++;
    loadQuestion(currentQuestionIndex);
  } else {
    calculateResults();
  }
}

// 8. Result Calculation Logic
function calculateResults() {
  const memCount = quizAnswers.filter(type => type === "mem").length;
  const ctxCount = quizAnswers.filter(type => type === "ctx").length;
  
  // Set percentage figures
  const memPct = Math.round((memCount / questions.length) * 100);
  const ctxPct = Math.round((ctxCount / questions.length) * 100);
  
  // Determine Archetype
  if (memCount >= 5) {
    activeResultType = "mem";
  } else if (ctxCount >= 5) {
    activeResultType = "ctx";
  } else {
    activeResultType = "mix";
  }
  
  // Render Result UI
  const recData = recommendations[activeResultType];
  
  const titleEl = document.getElementById("result-title-text");
  const briefEl = document.getElementById("result-brief-text");
  const iconEl = document.getElementById("result-icon");
  const iconGlowEl = document.getElementById("result-icon-glow");
  
  titleEl.textContent = recData.title;
  briefEl.textContent = recData.brief;
  iconEl.textContent = recData.icon;
  
  // Setup icon glow color
  iconGlowEl.style.backgroundColor = recData.glowColor;
  iconEl.style.borderColor = recData.glowColor;
  
  // Reset gauge values to 0 first to animate them on entrance
  const memGauge = document.getElementById("mem-gauge-fill");
  const ctxGauge = document.getElementById("ctx-gauge-fill");
  memGauge.style.width = "0%";
  ctxGauge.style.width = "0%";
  
  document.getElementById("mem-percentage").textContent = `${memPct}%`;
  document.getElementById("ctx-percentage").textContent = `${ctxPct}%`;
  
  // Load Recommendation details ready
  renderRecommendations(recData);
  
  // Display result section
  navigateToSection("result");
  
  // Animate progress bars after transition start
  setTimeout(() => {
    memGauge.style.width = `${memPct}%`;
    ctxGauge.style.width = `${ctxPct}%`;
  }, 150);
}

// 9. Recommendation Rendering
function renderRecommendations(recData) {
  document.getElementById("recommendation-title").innerHTML = `${recData.icon} 맞춤형 추천 학습법: <span class="gradient-text">${recData.title}</span>`;
  
  // Set detailed description
  document.getElementById("recommend-desc-container").innerHTML = `<p>${recData.desc}</p>`;
  
  // Set core strategies list
  const strategyList = document.getElementById("strategy-list");
  strategyList.innerHTML = "";
  recData.strategies.forEach(strategy => {
    const li = document.createElement("li");
    li.textContent = strategy;
    strategyList.appendChild(li);
  });
  
  // Set recommended tools list
  const toolList = document.getElementById("tool-list");
  toolList.innerHTML = "";
  recData.tools.forEach(tool => {
    const li = document.createElement("li");
    li.innerHTML = tool;
    toolList.appendChild(li);
  });
}

// 10. Study Dashboard Rendering & Logic
function initializeStudyDashboard() {
  renderWordList();
  loadWord(0);
  
  // Match initial tab mode with recommendation
  const recommendedMode = (activeResultType === "ctx") ? "ctx" : "mem";
  setStudyTabMode(recommendedMode);
  
  // Show recommendation banner for the recommended mode
  const badge = document.getElementById("recommend-hint-badge");
  badge.style.display = "block";
  badge.textContent = `🎉 VocaCoach 추천: ${activeResultType === 'ctx' ? '문맥형 학습' : '암기형 학습'} 모드`;
  
  navigateToSection("study");
}

function renderWordList() {
  const container = document.getElementById("word-items-container");
  container.innerHTML = "";
  
  vocabularyList.forEach((word, idx) => {
    const button = document.createElement("button");
    button.className = `word-item ${idx === currentWordIndex ? 'active' : ''} ${word.learned ? 'learned' : ''}`;
    button.innerHTML = `
      <div>
        <span class="word-spelling">${word.spelling}</span>
        <span class="word-meaning-preview">${word.meaning}</span>
      </div>
      <span class="word-check-icon">${word.learned ? '✓' : '○'}</span>
    `;
    button.addEventListener("click", () => {
      loadWord(idx);
    });
    container.appendChild(button);
  });
  
  // Update learned count
  const learnedCount = vocabularyList.filter(w => w.learned).length;
  document.getElementById("words-learned-count").textContent = learnedCount;
}

function loadWord(index) {
  currentWordIndex = index;
  const word = vocabularyList[index];
  
  // Update Active Sidebar styling
  const items = document.querySelectorAll(".word-item");
  items.forEach((item, idx) => {
    if (idx === index) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
  
  // Update Header
  document.getElementById("target-word-part").textContent = word.part;
  document.getElementById("target-word-phonetics").textContent = word.phonetics;
  document.getElementById("target-word-title").textContent = word.spelling;
  
  // Update Flashcard (Memorizer Mode)
  const flashcard = document.getElementById("flashcard");
  flashcard.classList.remove("flipped"); // Ensure card faces front initially
  document.getElementById("fc-word").textContent = word.spelling;
  document.getElementById("fc-meaning").textContent = word.meaning;
  
  const detailsHtml = `
    <p><strong>주요 어원:</strong> ${word.etymology}</p>
    <p><strong>유사어:</strong> ${word.synonyms}</p>
  `;
  document.querySelector(".flashcard-details").innerHTML = detailsHtml;
  
  // Update check button based on state
  const knowBtn = document.getElementById("fc-know-btn");
  if (word.learned) {
    knowBtn.innerHTML = `<span>암기 완료! (체크됨)</span>`;
    knowBtn.classList.remove("btn-glow");
  } else {
    knowBtn.innerHTML = `<span>암기 완료! (체크)</span>`;
    knowBtn.classList.add("btn-glow");
  }

  // Update Context View (Contextualizer Mode)
  document.getElementById("ctx-sentence-en").innerHTML = word.sentenceEn;
  document.getElementById("ctx-sentence-ko").textContent = word.sentenceKo;
  
  // Set Collocations tags
  const colloContainer = document.getElementById("collo-tags-container");
  colloContainer.innerHTML = "";
  word.collocations.forEach(col => {
    const span = document.createElement("span");
    span.className = "collo-tag";
    span.textContent = col;
    colloContainer.appendChild(span);
  });
  
  // Set Interactive Blank
  document.getElementById("blank-sentence-text").textContent = `"${word.blankSentence.replace('________', '________ (' + word.meaning.split(',')[0] + ')')}"`;
  
  const blankInput = document.getElementById("blank-answer-input");
  blankInput.value = "";
  blankInput.style.borderColor = "";
  
  const feedback = document.getElementById("blank-feedback");
  feedback.style.display = "none";
  feedback.textContent = "";
  feedback.className = "blank-feedback-msg";
}

function setStudyTabMode(mode) {
  activeStudyMode = mode;
  
  const tabMem = document.getElementById("tab-mem");
  const tabCtx = document.getElementById("tab-ctx");
  const viewMem = document.getElementById("view-mode-mem");
  const viewCtx = document.getElementById("view-mode-ctx");
  
  if (mode === "mem") {
    tabMem.classList.add("active");
    tabCtx.classList.remove("active");
    viewMem.classList.add("active");
    viewCtx.classList.remove("active");
  } else {
    tabCtx.classList.add("active");
    tabMem.classList.remove("active");
    viewCtx.classList.add("active");
    viewMem.classList.remove("active");
  }
}

function markWordAsLearned(index, value) {
  vocabularyList[index].learned = value;
  renderWordList();
  loadWord(index); // Refresh buttons and card text
  
  // Check if all words are learned
  const allLearned = vocabularyList.every(w => w.learned);
  if (allLearned) {
    setTimeout(() => {
      navigateToSection("completion");
    }, 800);
  }
}

function resetApp() {
  currentQuestionIndex = 0;
  quizAnswers = [];
  activeResultType = "mix";
  currentWordIndex = 0;
  
  vocabularyList.forEach(w => {
    w.learned = false;
  });
  
  navigateToSection("intro");
}

function handleBlankCheck() {
  const word = vocabularyList[currentWordIndex];
  const inputVal = document.getElementById("blank-answer-input").value.trim().toLowerCase();
  const feedback = document.getElementById("blank-feedback");
  const inputField = document.getElementById("blank-answer-input");
  
  if (inputVal === word.blankAnswer.toLowerCase()) {
    feedback.textContent = "정답입니다! 문맥 속 의미가 정상적으로 입력되었습니다.";
    feedback.className = "blank-feedback-msg correct";
    inputField.style.borderColor = "var(--ctx-color)";
    
    // Mark as learned automatically when correct
    markWordAsLearned(currentWordIndex, true);
  } else {
    feedback.textContent = `틀렸습니다. 올바른 형태는 '${word.blankAnswer}' 입니다.`;
    feedback.className = "blank-feedback-msg wrong";
    inputField.style.borderColor = "#ef4444";
  }
}

// 11. Attach Event Listeners
document.addEventListener("DOMContentLoaded", () => {
  // Navigation / Start Flow
  document.getElementById("start-quiz-btn").addEventListener("click", startQuiz);
  document.getElementById("logo-btn").addEventListener("click", () => {
    navigateToSection("intro");
  });
  
  // Option Buttons
  document.getElementById("option-a").addEventListener("click", () => {
    handleAnswerSelection(document.getElementById("option-a").getAttribute("data-type"));
  });
  document.getElementById("option-b").addEventListener("click", () => {
    handleAnswerSelection(document.getElementById("option-b").getAttribute("data-type"));
  });
  
  // Result Actions
  document.getElementById("view-recommendation-btn").addEventListener("click", () => {
    navigateToSection("recommendation");
  });
  document.getElementById("restart-quiz-btn").addEventListener("click", startQuiz);
  
  // Recommendation Actions
  document.getElementById("go-to-study-btn").addEventListener("click", initializeStudyDashboard);
  
  // Mode Tab Switcher Buttons
  document.getElementById("tab-mem").addEventListener("click", () => setStudyTabMode("mem"));
  document.getElementById("tab-ctx").addEventListener("click", () => setStudyTabMode("ctx"));
  
  // Memorizer Flashcard Flip actions
  const fc = document.getElementById("flashcard");
  fc.addEventListener("click", () => {
    fc.classList.toggle("flipped");
  });
  
  document.getElementById("fc-flip-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    fc.classList.toggle("flipped");
  });
  
  document.getElementById("fc-know-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    const word = vocabularyList[currentWordIndex];
    markWordAsLearned(currentWordIndex, !word.learned);
  });
  
  // Context Blank Answer checking
  document.getElementById("blank-check-btn").addEventListener("click", handleBlankCheck);
  document.getElementById("blank-answer-input").addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      handleBlankCheck();
    }
  });
  
  // Word Prev / Next Navigation Buttons
  document.getElementById("prev-word-btn").addEventListener("click", () => {
    if (currentWordIndex > 0) {
      loadWord(currentWordIndex - 1);
    } else {
      loadWord(vocabularyList.length - 1); // Wrap around
    }
  });
  
  document.getElementById("next-word-btn").addEventListener("click", () => {
    if (currentWordIndex < vocabularyList.length - 1) {
      loadWord(currentWordIndex + 1);
    } else {
      loadWord(0); // Wrap around
    }
  });
  
  // Reset App / Restart Diagnosis
  document.getElementById("reset-to-intro-btn").addEventListener("click", resetApp);
});
