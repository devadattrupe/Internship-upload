const sentences = [
  "JavaScript makes the web interactive.",
  "Practice daily to improve your coding skills.",
  "Async and await make promises easier to use.",
  "Typing fast is fun when accuracy is high."
];

let current = "";
let startTime = null;
const sentenceEl = document.getElementById("sentence");
const inputEl = document.getElementById("input");
const statsEl = document.getElementById("stats");

document.getElementById("start").addEventListener("click", () => {
  current = sentences[Math.floor(Math.random() * sentences.length)];
  sentenceEl.textContent = current;
  inputEl.value = "";
  inputEl.disabled = false;
  inputEl.focus();
  startTime = Date.now();
  statsEl.textContent = "Timer started. Type the sentence above.";
});

document.getElementById("reset").addEventListener("click", reset);

inputEl.addEventListener("input", () => {
  const typed = inputEl.value;
  highlightProgress(typed, current);
  if (typed === current) finish();
});

function highlightProgress(typed, target) {
  let html = "";
  for (let i = 0; i < target.length; i++) {
    const ch = target[i];
    const typedCh = typed[i];
    if (typedCh == null) {
      html += ch;
    } else if (typedCh === ch) {
      html += `<span class="correct">${ch}</span>`;
    } else {
      html += `<span class="incorrect">${ch}</span>`;
    }
  }
  sentenceEl.innerHTML = html;
}

function finish() {
  const durationSec = (Date.now() - startTime) / 1000;
  const words = current.trim().split(/\s+/).length;
  const wpm = Math.round((words / durationSec) * 60);
  statsEl.textContent = `Done! Time: ${durationSec.toFixed(1)}s | Words: ${words} | WPM: ${wpm}`;
  inputEl.disabled = true;
}

function reset() {
  current = "";
  sentenceEl.textContent = "";
  inputEl.value = "";
  inputEl.disabled = true;
  statsEl.textContent = "Reset.";
}
reset();
