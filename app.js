// Awesome Phonics — interactive letter sounds, word families, and quiz.
"use strict";

const LETTER_DATA = {
  a: { sound: "a as in apple", word: "apple" },
  b: { sound: "b as in ball", word: "ball" },
  c: { sound: "c as in cat", word: "cat" },
  d: { sound: "d as in dog", word: "dog" },
  e: { sound: "e as in egg", word: "egg" },
  f: { sound: "f as in fish", word: "fish" },
  g: { sound: "g as in goat", word: "goat" },
  h: { sound: "h as in hat", word: "hat" },
  i: { sound: "i as in igloo", word: "igloo" },
  j: { sound: "j as in jam", word: "jam" },
  k: { sound: "k as in kite", word: "kite" },
  l: { sound: "l as in lion", word: "lion" },
  m: { sound: "m as in moon", word: "moon" },
  n: { sound: "n as in nest", word: "nest" },
  o: { sound: "o as in octopus", word: "octopus" },
  p: { sound: "p as in pig", word: "pig" },
  q: { sound: "q as in queen", word: "queen" },
  r: { sound: "r as in rain", word: "rain" },
  s: { sound: "s as in sun", word: "sun" },
  t: { sound: "t as in tiger", word: "tiger" },
  u: { sound: "u as in umbrella", word: "umbrella" },
  v: { sound: "v as in van", word: "van" },
  w: { sound: "w as in whale", word: "whale" },
  x: { sound: "x as in fox", word: "fox" },
  y: { sound: "y as in yellow", word: "yellow" },
  z: { sound: "z as in zebra", word: "zebra" },
};

const WORD_FAMILIES = [
  { ending: "-at", words: ["cat", "hat", "bat", "rat", "mat", "sat"] },
  { ending: "-an", words: ["can", "man", "pan", "ran", "fan", "van"] },
  { ending: "-ig", words: ["big", "dig", "fig", "pig", "wig", "zip"] },
  { ending: "-op", words: ["hop", "mop", "top", "pop", "stop", "shop"] },
  { ending: "-ug", words: ["bug", "hug", "jug", "mug", "rug", "tug"] },
  { ending: "-et", words: ["get", "jet", "let", "net", "pet", "wet"] },
];

const QUIZ_WORDS = [
  { letter: "a", word: "apple", distractors: ["dog", "sun", "mop"] },
  { letter: "b", word: "ball", distractors: ["egg", "fan", "pig"] },
  { letter: "c", word: "cat", distractors: ["hat", "rain", "jug"] },
  { letter: "d", word: "dog", distractors: ["moon", "fish", "wet"] },
  { letter: "f", word: "fish", distractors: ["kite", "nest", "ball"] },
  { letter: "m", word: "moon", distractors: ["sun", "jam", "hat"] },
  { letter: "s", word: "sun", distractors: ["van", "egg", "top"] },
  { letter: "t", word: "tiger", distractors: ["rain", "goat", "cup"] },
];

/* ---------- Letter sounds grid ---------- */
const letterGrid = document.getElementById("letter-grid");
const soundFeedback = document.getElementById("sound-feedback");

Object.keys(LETTER_DATA).forEach((letter) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "letter-btn";
  btn.textContent = letter.toUpperCase();
  btn.setAttribute("aria-label", `Hear the sound of ${LETTER_DATA[letter].sound}`);
  btn.addEventListener("click", () => {
    const data = LETTER_DATA[letter];
    soundFeedback.textContent = `"${data.sound}" — ${data.word}!`;
    speak(`${data.sound}. ${data.word}.`);
  });
  letterGrid.appendChild(btn);
});

function speak(text) {
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.85;
    window.speechSynthesis.speak(utterance);
  }
}

/* ---------- Word families ---------- */
const familyGrid = document.getElementById("family-grid");
WORD_FAMILIES.forEach((family) => {
  const card = document.createElement("div");
  card.className = "family-card";
  const title = document.createElement("h3");
  title.textContent = family.ending;
  const words = document.createElement("div");
  words.className = "family-words";
  family.words.forEach((word) => {
    const chip = document.createElement("span");
    chip.textContent = word;
    words.appendChild(chip);
  });
  card.append(title, words);
  familyGrid.appendChild(card);
});

/* ---------- Quiz ---------- */
const quizLetter = document.getElementById("quiz-letter");
const quizOptions = document.getElementById("quiz-options");
const quizFeedback = document.getElementById("quiz-feedback");
const scoreEl = document.getElementById("score");
const askedEl = document.getElementById("asked");
const nextBtn = document.getElementById("quiz-next");

let currentQuestion = null;
let score = 0;
let asked = 0;

function shuffle(arr) {
  const copy = arr.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function newQuestion() {
  currentQuestion = QUIZ_WORDS[Math.floor(Math.random() * QUIZ_WORDS.length)];
  quizLetter.textContent = currentQuestion.letter.toUpperCase();
  quizFeedback.textContent = "";
  speak(`Which word starts with the "${LETTER_DATA[currentQuestion.letter].sound}" sound?`);

  quizOptions.innerHTML = "";
  shuffle([currentQuestion.word, ...currentQuestion.distractors]).forEach((word) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "option-btn";
    btn.textContent = word;
    btn.addEventListener("click", () => answer(btn, word));
    quizOptions.appendChild(btn);
  });
}

function answer(btn, word) {
  if (word === currentQuestion.word) {
    btn.classList.add("correct");
    quizFeedback.textContent = "🎉 Correct! Great job!";
    speak(`Yes! ${currentQuestion.word} starts with the letter ${currentQuestion.letter}.`);
    score += 1;
  } else {
    btn.classList.add("wrong");
    quizFeedback.textContent = `Oops — it was "${currentQuestion.word}". Try the next one!`;
    speak(`Not quite. It was ${currentQuestion.word}.`);
  }
  asked += 1;
  scoreEl.textContent = score;
  askedEl.textContent = asked;
  Array.from(quizOptions.children).forEach((b) => (b.disabled = true));
}

nextBtn.addEventListener("click", newQuestion);
newQuestion();
