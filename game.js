const STORAGE_KEY = "uasa_math_tahun6_v1";
let progress = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};

let currentChapterIndex = 0;
let currentMode = "guided";
let currentQuestionIndex = 0;
let answered = false;

const chapterSelect = document.getElementById("chapterSelect");
const tabGuided = document.getElementById("tabGuided");
const tabQuiz = document.getElementById("tabQuiz");
const cardArea = document.getElementById("cardArea");

// Enjin Bunyi Terbina Dalam (Web Audio API — Tiada fail luar diperlukan)
function playFeedbackSound(isCorrect) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    if (isCorrect) {
      // Bunyi betul: dua nada ceria menaik (C5 -> G5)
      [523.25, 783.99].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(freq, now + i * 0.12);
        gain.gain.setValueAtTime(0.22, now + i * 0.12);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.12 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.12);
        osc.stop(now + i * 0.12 + 0.36);
      });
    } else {
      // Bunyi salah: dua nada rendah lembut (E3 -> C3)
      [164.81, 130.81].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(freq, now + i * 0.16);
        gain.gain.setValueAtTime(0.14, now + i * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.16 + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.16);
        osc.stop(now + i * 0.16 + 0.26);
      });
    }
  } catch (e) {
    // Abaikan jika pelayar menyekat audio
  }
}

function saveProgress() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  renderDropdown();
}

function getChapterScore(chId) {
  const data = progress[chId] || { guided: {}, quiz: {} };
  const gCount = Object.values(data.guided).filter(Boolean).length;
  const qCount = Object.values(data.quiz).filter(Boolean).length;
  return { gCount, qCount, total: gCount + qCount };
}

function renderDropdown() {
  chapterSelect.innerHTML = "";
  CHAPTERS.forEach((ch, idx) => {
    const { total } = getChapterScore(ch.id);
    const maxTotal = ch.guided.length + ch.quiz.length;
    const icon = total === maxTotal ? "✅" : "📄";
    const opt = document.createElement("option");
    opt.value = idx;
    opt.textContent = `${icon} ${ch.title} (${total}/${maxTotal})`;
    if (idx === currentChapterIndex) opt.selected = true;
    chapterSelect.appendChild(opt);
  });
}

function renderQuestion() {
  answered = false;
  const ch = CHAPTERS[currentChapterIndex];
  const list = currentMode === "guided" ? ch.guided : ch.quiz;

  if (currentQuestionIndex >= list.length) {
    const { gCount, qCount } = getChapterScore(ch.id);
    const score = currentMode === "guided" ? gCount : qCount;
    cardArea.innerHTML = `
      <div style="text-align:center; padding:24px 10px;">
        <h2>🎉 Tamat ${currentMode === "guided" ? "Bahagian A: Belajar Berpandu" : "Bahagian B: Kuiz UASA"}</h2>
        <p style="margin:12px 0 20px; color:#94a3b8;">Markah Anda: <strong style="color:#38bdf8;">${score} / ${list.length}</strong></p>
        <button class="next-btn" onclick="restartSection()">Ulang Semula Bahagian Ini</button>
      </div>
    `;
    return;
  }

  const item = list[currentQuestionIndex];
  const letters = ["A", "B", "C", "D"];
  const headerLeft = currentMode === "guided"
    ? `NOTA BERGAMBAR & LANGKAH ${currentQuestionIndex + 1} / ${list.length}`
    : `SOALAN ${currentQuestionIndex + 1} / ${list.length}`;
  const headerRight = item.sp ? `Standard: ${item.sp}` : "Format UASA";

  const visualHtml = (typeof renderExamDiagram === "function")
    ? renderExamDiagram(item.visual, item.question)
    : "";

  let guidedHtml = "";
  if (currentMode === "guided" && item.steps && item.steps.length > 0) {
    guidedHtml = `
      <div class="guided-box">
        <h4>📌 Nota Bergambar & Langkah Penyelesaian:</h4>
        <ol>${item.steps.map(s => `<li>${s}</li>`).join("")}</ol>
      </div>
    `;
  }

  cardArea.innerHTML = `
    <div class="q-header">
      <span>${headerLeft}</span>
      <span>${headerRight}</span>
    </div>
    ${visualHtml}
    <div class="question-stem">${currentQuestionIndex + 1}. ${item.question}</div>
    ${guidedHtml}
    <div class="options-list">
      ${item.options.map((opt, i) => `
        <button class="option-btn" data-index="${i}">
          <span class="opt-letter">${letters[i]}</span>
          <span>${opt}</span>
        </button>
      `).join("")}
    </div>
    <div id="feedbackContainer"></div>
  `;

  document.querySelectorAll(".option-btn").forEach(btn => {
    btn.addEventListener("click", () => handleAnswer(parseInt(btn.dataset.index, 10)));
  });
}

function handleAnswer(selectedIdx) {
  if (answered) return;
  answered = true;

  const ch = CHAPTERS[currentChapterIndex];
  const list = currentMode === "guided" ? ch.guided : ch.quiz;
  const item = list[currentQuestionIndex];
  const isCorrect = selectedIdx === item.answer;

  playFeedbackSound(isCorrect);

  if (!progress[ch.id]) progress[ch.id] = { guided: {}, quiz: {} };
  if (isCorrect) {
    progress[ch.id][currentMode][currentQuestionIndex] = true;
    saveProgress();
  }

  document.querySelectorAll(".option-btn").forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === item.answer) btn.classList.add("correct");
    else if (idx === selectedIdx && !isCorrect) btn.classList.add("wrong");
  });

  document.getElementById("feedbackContainer").innerHTML = `
    <div class="feedback-box">
      <div>
        <strong>${isCorrect ? "✅ Jawapan Tepat!" : "❌ Kurang Tepat."}</strong>
        <div style="font-size:0.9rem; margin-top:4px; color:#cbd5e1;">${item.explanation || ""}</div>
      </div>
      <button class="next-btn" onclick="nextQuestion()">Soalan Seterusnya →</button>
    </div>
  `;
}

function nextQuestion() { currentQuestionIndex++; renderQuestion(); }
function restartSection() { currentQuestionIndex = 0; renderQuestion(); }

chapterSelect.addEventListener("change", e => {
  currentChapterIndex = parseInt(e.target.value, 10);
  currentQuestionIndex = 0;
  renderQuestion();
});

tabGuided.addEventListener("click", () => {
  currentMode = "guided";
  currentQuestionIndex = 0;
  tabGuided.classList.add("active");
  tabQuiz.classList.remove("active");
  renderQuestion();
});

tabQuiz.addEventListener("click", () => {
  currentMode = "quiz";
  currentQuestionIndex = 0;
  tabQuiz.classList.add("active");
  tabGuided.classList.remove("active");
  renderQuestion();
});

renderDropdown();
renderQuestion();
