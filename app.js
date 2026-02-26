const STORAGE_KEY = "miniDualingoDataV1";
const TARGET_PER_DAY = 20;

const fallbackData = {
  vocab: [
    { de: "verhandeln", en: "to negotiate", example: "We need to negotiate better terms with the supplier." },
    { de: "Frist", en: "deadline", example: "The deadline for this proposal is Friday." },
    { de: "umsatzstark", en: "high-revenue", example: "It is one of our most high-revenue products." },
    { de: "zuversichtlich", en: "confident", example: "I am confident that we can deliver on time." }
  ],
  phrases: [
    { phrase: "Could you clarify your expectations for this project?", translation: "Könnten Sie Ihre Erwartungen an dieses Projekt präzisieren?" },
    { phrase: "Let's align on priorities before the next sprint.", translation: "Lassen Sie uns vor dem nächsten Sprint die Prioritäten abstimmen." }
  ],
  progress: {
    lastStudyDate: null,
    streak: 0,
    todayLearned: 0,
    reviewQueue: []
  }
};

let state = loadData();
let sessionCards = [];
let currentCard = null;

function loadData() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return structuredClone(fallbackData);
  try {
    return JSON.parse(raw);
  } catch {
    return structuredClone(fallbackData);
  }
}

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function ensureTodayProgress() {
  const today = new Date().toISOString().slice(0, 10);
  if (state.progress.lastStudyDate === today) return;

  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  state.progress.streak = state.progress.lastStudyDate === yesterday ? state.progress.streak + 1 : 1;
  state.progress.lastStudyDate = today;
  state.progress.todayLearned = 0;
}

function buildSession() {
  const vocabPool = shuffle([...state.vocab]).slice(0, TARGET_PER_DAY).map((v) => ({ ...v, type: "vocab" }));
  const phrasePool = shuffle([...state.phrases]).slice(0, 5).map((p) => ({ ...p, type: "phrase" }));
  const reviewPool = state.progress.reviewQueue.map((item) => ({ ...item, fromReview: true }));
  sessionCards = shuffle([...reviewPool, ...vocabPool, ...phrasePool]);
}

function showNextCard() {
  currentCard = sessionCards.shift() || null;
  const prompt = document.getElementById("prompt");
  const solution = document.getElementById("solution");
  const example = document.getElementById("exampleSentence");
  const type = document.getElementById("cardType");

  if (!currentCard) {
    prompt.textContent = "Session fertig 🎉";
    solution.textContent = "Stark gemacht. Morgen geht's weiter.";
    example.textContent = "";
    disableRatings(true);
    renderStats();
    return;
  }

  if (currentCard.type === "vocab") {
    const askDe = Math.random() > 0.5;
    prompt.textContent = askDe ? `Übersetze: ${currentCard.de}` : `Translate: ${currentCard.en}`;
    solution.textContent = askDe ? currentCard.en : currentCard.de;
    example.textContent = `Beispiel: ${currentCard.example}`;
    type.textContent = currentCard.fromReview ? "Vokabel (Review)" : "Vokabel";
  } else {
    prompt.textContent = currentCard.phrase;
    solution.textContent = currentCard.translation;
    example.textContent = "";
    type.textContent = currentCard.fromReview ? "Phrase (Review)" : "Phrase";
  }

  disableRatings(false);
}

function disableRatings(disabled) {
  ["ratingEasy", "ratingAlmost", "ratingHard"].forEach((id) => {
    document.getElementById(id).disabled = disabled;
  });
}

function rateCard(level) {
  if (!currentCard) return;

  state.progress.todayLearned += 1;

  if (level === "hard") {
    state.progress.reviewQueue.push(currentCard);
  } else if (level === "easy") {
    state.progress.reviewQueue = state.progress.reviewQueue.filter((c) => c !== currentCard);
  }

  saveData();
  renderStats();
  showNextCard();
}

function renderStats() {
  document.getElementById("todayTarget").textContent = TARGET_PER_DAY;
  document.getElementById("todayLearned").textContent = state.progress.todayLearned;
  document.getElementById("reviewQueue").textContent = state.progress.reviewQueue.length;
  document.getElementById("streak").textContent = state.progress.streak;
}

function renderLists() {
  const vocabList = document.getElementById("vocabList");
  const phraseList = document.getElementById("phraseList");

  vocabList.innerHTML = state.vocab
    .slice(-20)
    .reverse()
    .map((v) => `<li><strong>${v.de}</strong> ↔ ${v.en}<br/><small>${v.example}</small></li>`)
    .join("");

  phraseList.innerHTML = state.phrases
    .slice(-20)
    .reverse()
    .map((p) => `<li><strong>${p.phrase}</strong><br/><small>${p.translation}</small></li>`)
    .join("");
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function hookEvents() {
  document.getElementById("startSessionBtn").addEventListener("click", () => {
    ensureTodayProgress();
    buildSession();
    showNextCard();
    saveData();
    renderStats();
  });

  document.getElementById("ratingEasy").addEventListener("click", () => rateCard("easy"));
  document.getElementById("ratingAlmost").addEventListener("click", () => rateCard("almost"));
  document.getElementById("ratingHard").addEventListener("click", () => rateCard("hard"));

  document.getElementById("vocabForm").addEventListener("submit", (event) => {
    event.preventDefault();
    state.vocab.push({
      de: document.getElementById("deWord").value.trim(),
      en: document.getElementById("enWord").value.trim(),
      example: document.getElementById("example").value.trim()
    });
    event.target.reset();
    saveData();
    renderLists();
  });

  document.getElementById("phraseForm").addEventListener("submit", (event) => {
    event.preventDefault();
    state.phrases.push({
      phrase: document.getElementById("phraseText").value.trim(),
      translation: document.getElementById("phraseTranslation").value.trim()
    });
    event.target.reset();
    saveData();
    renderLists();
  });

  document.getElementById("importFile").addEventListener("change", async (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const text = await file.text();
    const imported = JSON.parse(text);

    if (Array.isArray(imported.vocab)) state.vocab.push(...imported.vocab);
    if (Array.isArray(imported.phrases)) state.phrases.push(...imported.phrases);

    saveData();
    renderLists();
    alert("Import erfolgreich ✅");
  });
}

hookEvents();
ensureTodayProgress();
saveData();
renderStats();
renderLists();
