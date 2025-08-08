const sentences = [
  "The quick brown fox jumps over the lazy dog.",
  "Typing tests are fun and challenging.",
  "Practice makes perfect when learning to type.",
  "JavaScript powers interactive web experiences.",
  "Speed and accuracy are key to typing well."
];

let currentSentence = "";
let startTime;
let timerInterval;

const testSentence = document.getElementById("test-sentence");
const inputArea = document.getElementById("input-area");
const timerDisplay = document.getElementById("timer");
const wpmDisplay = document.getElementById("wpm");
const accuracyDisplay = document.getElementById("accuracy");
const errorsDisplay = document.getElementById("errors");
const resetBtn = document.getElementById("reset-btn");
const stopBtn = document.getElementById("stop-btn");
const themeToggle = document.getElementById("toggle-theme");

function setNewSentence() {
  const randomIndex = Math.floor(Math.random() * sentences.length);
  currentSentence = sentences[randomIndex];
  testSentence.textContent = currentSentence;
  inputArea.value = "";
  inputArea.disabled = false; // re-enable typing
  resetStats();
}

function resetStats() {
  timerDisplay.textContent = 0;
  wpmDisplay.textContent = 0;
  accuracyDisplay.textContent = 0;
  errorsDisplay.textContent = 0;
  clearInterval(timerInterval);
  startTime = null;
}

function startTimer() {
  startTime = new Date();
  timerInterval = setInterval(() => {
    const elapsedTime = Math.floor((new Date() - startTime) / 1000);
    timerDisplay.textContent = elapsedTime;
  }, 1000);
}

function calculateResults() {
  const inputText = inputArea.value;
  const elapsedTime = Math.floor((new Date() - startTime) / 1000);
  const wordsTyped = inputText.trim().split(/\s+/).length;
  const wpm = elapsedTime > 0 ? Math.round((wordsTyped / elapsedTime) * 60) : 0;
  wpmDisplay.textContent = wpm;

  let correctChars = 0;
  let errors = 0;
  const minLength = Math.min(currentSentence.length, inputText.length);

  for (let i = 0; i < minLength; i++) {
    if (inputText[i] === currentSentence[i]) {
      correctChars++;
    } else {
      errors++;
    }
  }

  errors += Math.abs(currentSentence.length - inputText.length);
  const totalChars = inputText.length;
  const accuracy = totalChars > 0 ? Math.round((correctChars / totalChars) * 100) : 0;

  errorsDisplay.textContent = errors;
  accuracyDisplay.textContent = accuracy;
}

inputArea.addEventListener("input", () => {
  if (!startTime) {
    startTimer();
  }
  calculateResults();
});

resetBtn.addEventListener("click", setNewSentence);

stopBtn.addEventListener("click", () => {
  clearInterval(timerInterval); // stop timer
  calculateResults();           // final calculation
  inputArea.disabled = true;    // lock typing
});

themeToggle.addEventListener("change", () => {
  document.body.classList.toggle("dark");
});

// Init on load
window.addEventListener("load", setNewSentence);
