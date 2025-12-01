const state = {
  cards: [],
  index: 0,
};

const questionEl = document.getElementById("question");
const descriptionEl = document.getElementById("description");
const tagsEl = document.getElementById("tags");
const deckLabelEl = document.getElementById("deckLabel");
const counterEl = document.getElementById("counter");
const toastEl = document.getElementById("toast");
const cardEl = document.getElementById("card");

async function loadCards() {
  try {
    const res = await fetch("questions.json");
    state.cards = await res.json();
  } catch (e) {
    state.cards = [
      {
        deck: "Travel & Reflection",
        question: "What’s a layover you’ll never forget?",
        description: "Tell the story in 90 seconds. Where were you headed, and what made this moment legendary?",
        tags: ["Solo Travel", "Unexpected", "Story Worth Telling"],
      },
      {
        deck: "Relationship Edition",
        question: "When did you realize this relationship mattered to you?",
        description: "Share the layover, night, or quiet moment that made you say: this is different.",
        tags: ["Couples", "Gratitude", "Origin Story"],
      },
      {
        deck: "Money & Moves",
        question: "What’s one money move you wish you made five years earlier?",
        description: "No shame, just game. Talk about the lesson and how you move differently now.",
        tags: ["Financial Literacy", "Level Up", "Lessons"],
      },
    ];
  }
  renderCard();
}

function renderCard() {
  if (!state.cards.length) return;
  const card = state.cards[state.index];
  questionEl.textContent = card.question;
  descriptionEl.textContent = card.description || "";
  deckLabelEl.textContent = card.deck;
  tagsEl.innerHTML = "";
  (card.tags || []).forEach((t) => {
    const span = document.createElement("span");
    span.className = "chip";
    span.textContent = t;
    tagsEl.appendChild(span);
  });
  counterEl.textContent = `Card ${state.index + 1} / ${state.cards.length}`;
}

function nextCard() {
  if (!state.cards.length) return;
  state.index = (state.index + 1) % state.cards.length;
  renderCard();
}

function showToast() {
  toastEl.classList.add("visible");
  setTimeout(() => toastEl.classList.remove("visible"), 1200);
}

document.getElementById("skipBtn").addEventListener("click", () => {
  nextCard();
});

document.getElementById("answerBtn").addEventListener("click", () => {
  showToast();
  nextCard();
});

// Simple swipe detection
let startX = null;

cardEl.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});

cardEl.addEventListener("touchend", (e) => {
  if (startX === null) return;
  const dx = e.changedTouches[0].clientX - startX;
  if (Math.abs(dx) > 40) {
    nextCard();
  }
  startX = null;
});

window.addEventListener("load", () => {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  }
  loadCards();
});
