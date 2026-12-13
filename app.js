import { lessons, topics } from "./lessons.js";

const translations = {
  en: {
    greeting: "A little Luganda every day",
    heroTitle: "Learn Luganda<br />the joyful way.",
    heroIntro: "Build confidence with friendly lessons, useful phrases and playful practice.",
    welcome: "Tukusanyukidde! (Welcome!)",
    welcomeText: "Choose a lesson and take your first little step. Learn at your own pace.",
    progress: "Your progress",
    completed: "lessons completed",
    start: "Start learning",
    lessons: "Your learning path",
    lessonsIntro: "Small steps today, confident conversations tomorrow.",
    learn: "Learn",
    practice: "Practice",
    play: "Play",
    all: "All",
    beginner: "Beginner",
    intermediate: "Intermediate",
    advanced: "Advanced",
    open: "Open lesson",
    phrases: "phrases",
    lesson: "Lesson",
    sayIt: "Listen",
    pronunciation: "Pronunciation",
    tryIt: "Quick check",
    checkPrompt: "Choose the best answer:",
    check: "Check answer",
    next: "Next question",
    correct: "That's right! Bulungi nnyo! (Very good!)",
    tryAgain: "Not quite. Have another go!",
    done: "Mark lesson complete",
    completedButton: "Lesson complete ✓",
    progressSaved: "Your progress is saved on this device.",
    practiceIntro: "A quick check-in keeps new words fresh.",
    playIntro: "Match each Luganda word with its English meaning.",
    english: "English",
    luganda: "Luganda",
    newGame: "New round",
    matchFound: "Perfect match!",
    allMatched: "You matched them all — nnyo nnyo! (Amazing!)",
    footer: "Made with care for every Luganda learner. Always free.",
    offline: "Install Yiga Oluganda on your phone for a handy home-screen shortcut.",
    noLessons: "No lessons here yet. Try another level or topic.",
    install: "Install app"
  },
  lg: {
    greeting: "Katono ku Luganda buli lunaku",
    heroTitle: "Yiga Oluganda<br />mu ssanyu.",
    heroIntro: "Yongera obuvumu ng'oyita mu masomo amangu n'ebigambo eby'omugaso.",
    welcome: "Tukusanyukidde!",
    welcomeText: "Londa essomo otandike. Yiga mpola mu budde bwo.",
    progress: "Enkulaakulana yo",
    completed: "amasomo gamaliddwa",
    start: "Tandika okuyiga",
    lessons: "Ekkubo lyo ery'okuyiga",
    lessonsIntro: "Yiga katono leero, oyogere n'obuvumu enkya.",
    learn: "Yiga",
    practice: "Gezesa",
    play: "Zannya",
    all: "Byonna",
    beginner: "Olubereberye",
    intermediate: "Wakati",
    advanced: "Olukugu",
    open: "Ggulawo essomo",
    phrases: "ebigambo",
    lesson: "Essomo",
    sayIt: "Wulira",
    pronunciation: "Engeri y'okwogera",
    tryIt: "Gezesa amangu",
    checkPrompt: "Londa eky'okuddamu ekituufu:",
    check: "Kebera eky'okuddamu",
    next: "Ekibuuzo ekiddako",
    correct: "Kituufu! Bulungi nnyo!",
    tryAgain: "Si kye kituufu. Ddamu ogezeeko!",
    done: "Maliriza essomo",
    completedButton: "Essomo limaliddwa ✓",
    progressSaved: "Enkulaakulana yo eterekeddwa ku kyuma kino.",
    practiceIntro: "Gezesa ebigambo by'oyize.",
    playIntro: "Gatta ekigambo ky'Oluganda n'amakulu gaakyo mu Lungereza.",
    english: "Lungereza",
    luganda: "Oluganda",
    newGame: "Ddamu okutandika",
    matchFound: "Kituufu!",
    allMatched: "Obigasse byonna — nnyo nnyo!",
    footer: "Byakolebwa n'okufaayo eri abayiga Oluganda bonna. Bwereere bulijjo.",
    offline: "Teeka Yiga Oluganda ku ssimu yo ofune akabonero ku lutimbe olusooka.",
    noLessons: "Tewali masomo mu kitundu kino. Gezaako eddaala oba omulamwa omulala.",
    install: "Teeka app"
  }
};

const app = document.querySelector("#app");
const announcer = document.querySelector("#announcer");
const state = {
  language: "en",
  level: "beginner",
  topic: "all",
  page: "learn",
  activeLesson: null,
  completed: new Set(),
  xp: 0,
  quizIndex: 0,
  quizFeedback: "",
  quizAnswer: "",
  selectedEnglish: null,
  matched: new Set(),
  matchRound: []
};
const saveKey = "yiga-oluganda-progress-v1";

try {
  const saved = JSON.parse(localStorage.getItem(saveKey) || "{}");
  state.completed = new Set(Array.isArray(saved.completed) ? saved.completed : []);
  state.xp = Number.isFinite(saved.xp) ? saved.xp : 0;
} catch (error) {
  console.warn("Could not load saved learning progress.", error);
}

const t = (key) => translations[state.language][key];
const topicInfo = (id) => topics.find((topic) => topic.id === id);
const phraseCount = (lesson) => lesson.phrases.length;
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[char]);
const display = (value) => escapeHTML(value[state.language] || value.en);

function persist() {
  try {
    localStorage.setItem(saveKey, JSON.stringify({
      completed: [...state.completed],
      xp: state.xp
    }));
  } catch (error) {
    console.warn("Could not save learning progress.", error);
  }
}

function visibleLessons() {
  return lessons.filter((lesson) =>
    (state.level === "all" || lesson.level === state.level) &&
    (state.topic === "all" || lesson.topic === state.topic)
  );
}

function renderHeader() {
  return `<header class="topbar">
    <a class="brand" href="#" data-action="home" aria-label="Yiga Oluganda home">
      <span class="brand-mark" aria-hidden="true">🌿</span>
      <span class="brand-name">Yiga Oluganda<small>Learn Luganda</small></span>
    </a>
    <div class="top-actions">
      <div class="language-toggle" role="group" aria-label="Choose interface language">
        <button data-action="language" data-language="en" class="${state.language === "en" ? "active" : ""}" aria-pressed="${state.language === "en"}">EN</button>
        <button data-action="language" data-language="lg" class="${state.language === "lg" ? "active" : ""}" aria-pressed="${state.language === "lg"}">LU</button>
      </div>
      <button class="install-button" data-action="install" hidden>${t("install")}</button>
    </div>
  </header>`;
}

function renderHero() {
  const progress = Math.round((state.completed.size / lessons.length) * 100);
  return `<section class="hero">
    <div class="hero-copy">
      <p class="eyebrow">${t("greeting")}</p>
      <h1>${t("heroTitle")}</h1>
      <p>${t("heroIntro")}</p>
    </div>
    <div class="hero-art" aria-hidden="true">🦒</div>
  </section>
  <section class="dashboard" aria-label="${t("progress")}">
    <div class="welcome-card">
      <div class="avatar" aria-hidden="true">👋🏾</div>
      <div class="welcome-copy"><h2>${t("welcome")}</h2><p>${t("welcomeText")}</p></div>
    </div>
    <div class="progress-card">
      <div class="progress-top"><span>${t("progress")}</span><strong>${state.xp} XP</strong></div>
      <div class="progress-track" role="progressbar" aria-label="${t("progress")}" aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="100"><div class="progress-fill" style="width:${progress}%"></div></div>
      <p class="progress-caption">${state.completed.size} / ${lessons.length} ${t("completed")}</p>
    </div>
  </section>`;
}

function renderLessonCards() {
  const filtered = visibleLessons();
  if (!filtered.length) return `<div class="empty-state">${t("noLessons")}</div>`;
  return `<div class="lesson-grid">${filtered.map((lesson) => {
    const topic = topicInfo(lesson.topic);
    const done = state.completed.has(lesson.id);
    return `<article class="lesson-card">
      <div class="card-meta"><span class="topic-icon" aria-hidden="true">${topic.icon}</span><span class="level-tag">${t(lesson.level)}</span></div>
      <h3>${display(lesson.title)}${done ? " ✓" : ""}</h3>
      <p>${display(lesson.intro)}</p>
      <div class="card-footer"><span class="phrase-count">${phraseCount(lesson)} ${t("phrases")}</span><button class="text-button" data-action="lesson" data-id="${lesson.id}">${t("open")} →</button></div>
    </article>`;
  }).join("")}</div>`;
}

function renderLearn() {
  if (state.activeLesson) return renderLessonDetail();
  return `<section class="view active" aria-label="${t("learn")}">
    <div class="section-heading"><div><h2>${t("lessons")}</h2><p>${t("lessonsIntro")}</p></div></div>
    <div class="tabs" role="group" aria-label="Filter by level">
      ${["all", "beginner", "intermediate", "advanced"].map((level) =>
        `<button data-action="level" data-level="${level}" class="${state.level === level ? "active" : ""}" aria-pressed="${state.level === level}">${t(level)}</button>`
      ).join("")}
    </div>
    <div class="topic-list" role="group" aria-label="Filter by topic">
      <button class="topic-chip ${state.topic === "all" ? "active" : ""}" data-action="topic" data-topic="all" aria-pressed="${state.topic === "all"}">✨ ${t("all")}</button>
      ${topics.map((topic) => `<button class="topic-chip ${state.topic === topic.id ? "active" : ""}" data-action="topic" data-topic="${topic.id}" aria-pressed="${state.topic === topic.id}">${topic.icon} ${escapeHTML(topic[state.language])}</button>`).join("")}
    </div>
    ${renderLessonCards()}
  </section>`;
}

function renderQuestion(question, context) {
  const answered = Boolean(state.quizAnswer);
  return `<div class="exercise" data-quiz-context="${context}">
    <h3>${t("tryIt")}</h3><p class="exercise-question">${escapeHTML(question.prompt)}</p>
    <div class="answer-options">
      ${question.options.map((option) => {
        const status = answered && option === question.answer ? "correct" :
          answered && option === state.quizAnswer ? "incorrect" : "";
        return `<button class="answer-option ${status}" data-action="answer" data-option="${escapeHTML(option)}" ${answered ? "disabled" : ""}>${escapeHTML(option)}</button>`;
      }).join("")}
    </div>
    <p class="feedback" aria-live="polite">${state.quizFeedback}</p>
    ${answered && context === "practice" ? `<button class="primary-button" data-action="next-quiz">${t("next")}</button>` : ""}
  </div>`;
}

function renderLessonDetail() {
  const lesson = lessons.find((item) => item.id === state.activeLesson);
  if (!lesson) {
    state.activeLesson = null;
    return renderLearn();
  }
  const done = state.completed.has(lesson.id);
  return `<section class="view active" aria-label="${display(lesson.title)}">
    <article class="lesson-detail">
      <button class="back-button" data-action="back">← ${t("learn")}</button>
      <p class="eyebrow">${t("lesson")} · ${t(lesson.level)} · ${escapeHTML(topicInfo(lesson.topic)[state.language])}</p>
      <h2 class="detail-title">${display(lesson.title)}</h2>
      <p class="detail-intro">${display(lesson.intro)}</p>
      <div class="phrase-list">${lesson.phrases.map((phrase) => `<article class="phrase-card">
        <div class="phrase-top"><h3 lang="lg">${escapeHTML(phrase.lg)}</h3><button class="audio-button" data-action="speak" data-text="${escapeHTML(phrase.lg)}" aria-label="${t("sayIt")}: ${escapeHTML(phrase.lg)}" title="${t("sayIt")}">🔊</button></div>
        <p class="phrase-translation">${escapeHTML(phrase.en)}</p>
        <p class="pronunciation">${t("pronunciation")}: ${escapeHTML(phrase.say || phrase.lg)}</p>
        ${phrase.tip ? `<p class="tip">${escapeHTML(phrase.tip)}</p>` : ""}
      </article>`).join("")}</div>
      ${renderQuestion(lesson.question, "lesson")}
      <div class="detail-actions"><button class="primary-button" data-action="complete" data-id="${lesson.id}" ${done ? "disabled" : ""}>${done ? t("completedButton") : t("done")}</button><span class="phrase-count">${t("progressSaved")}</span></div>
    </article>
  </section>`;
}

function renderPractice() {
  const question = lessons[state.quizIndex % lessons.length].question;
  const lesson = lessons[state.quizIndex % lessons.length];
  return `<section class="view active" aria-label="${t("practice")}">
    <div class="section-heading"><div><h2>${t("practice")}</h2><p>${t("practiceIntro")}</p></div></div>
    <article class="practice-card">
      <p class="practice-label">${t(lesson.level)} · ${escapeHTML(topicInfo(lesson.topic)[state.language])}</p>
      <h3>${escapeHTML(question.prompt)}</h3>
      <p>${display(lesson.title)}</p>
      ${renderQuestion(question, "practice")}
    </article>
  </section>`;
}

function createMatchRound() {
  const pool = lessons.flatMap((lesson) => lesson.phrases)
    .filter((phrase) => phrase.lg && phrase.en)
    .filter((phrase, index, list) => list.findIndex((other) => other.lg === phrase.lg) === index);
  const chosen = pool.slice(0, 4);
  state.matchRound = chosen.map((phrase, index) => ({ id: String(index), lg: phrase.lg, en: phrase.en }));
  state.matchRound.sort(() => Math.random() - 0.5);
  state.matched = new Set();
  state.selectedEnglish = null;
}

function renderGame() {
  if (!state.matchRound.length) createMatchRound();
  const english = [...state.matchRound].sort((a, b) => a.id.localeCompare(b.id));
  const luganda = [...state.matchRound].sort((a, b) => a.lg.localeCompare(b.lg));
  const allDone = state.matched.size === state.matchRound.length;
  return `<section class="view active" aria-label="${t("play")}">
    <div class="section-heading"><div><h2>${t("play")}</h2><p>${t("playIntro")}</p></div></div>
    <article class="game-card">
      <p class="practice-label">✨ Match-up</p><h3>${t("play")} &amp; learn</h3><p>${t("playIntro")}</p>
      <div class="game-columns">
        <div class="game-column"><h4>${t("english")}</h4>${english.map((item) => `<button class="match-choice ${state.selectedEnglish === item.id ? "selected" : ""} ${state.matched.has(item.id) ? "matched" : ""}" data-action="select-english" data-id="${item.id}" ${state.matched.has(item.id) ? "disabled" : ""}>${escapeHTML(item.en)}</button>`).join("")}</div>
        <div class="game-column"><h4>${t("luganda")}</h4>${luganda.map((item) => `<button class="match-choice ${state.matched.has(item.id) ? "matched" : ""}" data-action="select-luganda" data-id="${item.id}" ${state.matched.has(item.id) ? "disabled" : ""} lang="lg">${escapeHTML(item.lg)}</button>`).join("")}</div>
      </div>
      <p class="feedback" aria-live="polite">${allDone ? t("allMatched") : state.quizFeedback}</p>
      <button class="secondary-button" data-action="new-game">${t("newGame")}</button>
    </article>
  </section>`;
}

function renderApp() {
  document.documentElement.lang = state.language;
  const page = state.page === "practice" ? renderPractice() : state.page === "play" ? renderGame() : renderLearn();
  app.innerHTML = `<div class="app-shell">
    ${renderHeader()}
    ${state.activeLesson || state.page !== "learn" ? "" : renderHero()}
    <nav class="tabs app-nav" aria-label="Main navigation">
      <button data-action="page" data-page="learn" class="${state.page === "learn" ? "active" : ""}">${t("learn")}</button>
      <button data-action="page" data-page="practice" class="${state.page === "practice" ? "active" : ""}">${t("practice")}</button>
      <button data-action="page" data-page="play" class="${state.page === "play" ? "active" : ""}">${t("play")}</button>
    </nav>
    <main>${page}</main>
    <footer class="site-footer"><span>${t("footer")}</span><span>${t("offline")} <button class="footer-link" data-action="reset">Reset progress</button></span></footer>
  </div>`;
  const installButton = app.querySelector('[data-action="install"]');
  installButton.hidden = !installPrompt;
}

let installPrompt = null;
window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  renderApp();
});

app.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-action], a[data-action]");
  if (!button) return;
  const action = button.dataset.action;

  if (action === "language") state.language = button.dataset.language;
  if (action === "home" || action === "back") {
    state.activeLesson = null;
    state.page = "learn";
  }
  if (action === "page") {
    state.page = button.dataset.page;
    state.activeLesson = null;
    state.quizFeedback = "";
    state.quizAnswer = "";
  }
  if (action === "level") state.level = button.dataset.level;
  if (action === "topic") state.topic = button.dataset.topic;
  if (action === "lesson") {
    state.activeLesson = button.dataset.id;
    state.page = "learn";
    state.quizFeedback = "";
    state.quizAnswer = "";
  }
  if (action === "speak") {
    const text = button.dataset.text;
    if (!("speechSynthesis" in window)) {
      announcer.textContent = "Audio playback is not available in this browser.";
    } else {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "lg-UG";
      utterance.rate = 0.82;
      window.speechSynthesis.speak(utterance);
      announcer.textContent = `Playing pronunciation: ${text}`;
    }
    return;
  }
  if (action === "answer") {
    const lesson = state.page === "practice"
      ? lessons[state.quizIndex % lessons.length]
      : lessons.find((item) => item.id === state.activeLesson);
    if (lesson) {
      state.quizAnswer = button.dataset.option;
      const correct = state.quizAnswer === lesson.question.answer;
      state.quizFeedback = correct ? t("correct") : t("tryAgain");
      if (correct && state.page === "practice") {
        state.xp += 2;
        persist();
      }
    }
  }
  if (action === "complete") {
    if (!state.completed.has(button.dataset.id)) {
      state.completed.add(button.dataset.id);
      state.xp += 10;
      persist();
    }
  }
  if (action === "next-quiz") {
    state.quizIndex = (state.quizIndex + 1) % lessons.length;
    state.quizFeedback = "";
    state.quizAnswer = "";
  }
  if (action === "select-english") {
    state.selectedEnglish = button.dataset.id;
    state.quizFeedback = "";
  }
  if (action === "select-luganda") {
    const clicked = state.matchRound.find((item) => item.id === button.dataset.id);
    const selected = state.matchRound.find((item) => item.id === state.selectedEnglish);
    if (clicked && selected && clicked.id === selected.id) {
      state.matched.add(clicked.id);
      state.selectedEnglish = null;
      state.xp += 1;
      persist();
      state.quizFeedback = state.matched.size === state.matchRound.length ? t("allMatched") : t("matchFound");
      announcer.textContent = t("matchFound");
    } else {
      state.selectedEnglish = null;
      state.quizFeedback = t("tryAgain");
      announcer.textContent = t("tryAgain");
    }
  }
  if (action === "new-game") {
    createMatchRound();
    state.quizFeedback = "";
  }
  if (action === "install" && installPrompt) {
    await installPrompt.prompt();
    installPrompt = null;
  }
  if (action === "reset") {
    if (window.confirm("Reset all saved lesson progress on this device?")) {
      state.completed.clear();
      state.xp = 0;
      persist();
    } else return;
  }
  renderApp();
});

renderApp();

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register(new URL("./service-worker.js", import.meta.url)).catch((error) => {
      console.error("Offline support could not be enabled.", error);
    });
  });
}
