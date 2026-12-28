const STORAGE_KEY = "uasa_math_tahun6_v1";
const SOUND_KEY = "uasa_math_sound_enabled";
const NAME_KEY = "uasa_math_student_name";

let progress = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
let soundEnabled = localStorage.getItem(SOUND_KEY) !== "false";
let studentName = localStorage.getItem(NAME_KEY) || "Raisya Adelia";

let currentChapterIndex = 0;
let currentMode = "guided";
let currentQuestionIndex = 0;
let answered = false;

const chapterSelect = document.getElementById("chapterSelect");
const soundToggleBtn = document.getElementById("soundToggleBtn");
const tabGuided = document.getElementById("tabGuided");
const tabQuiz = document.getElementById("tabQuiz");
const cardArea = document.getElementById("cardArea");

function updateSoundButton() {
  if (!soundToggleBtn) return;
  soundToggleBtn.textContent = soundEnabled ? "🔊 Bunyi: ON" : "🔇 Bunyi: OFF";
  soundToggleBtn.classList.toggle("muted", !soundEnabled);
}

if (soundToggleBtn) {
  updateSoundButton();
  soundToggleBtn.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    localStorage.setItem(SOUND_KEY, soundEnabled);
    updateSoundButton();
    if (soundEnabled) playFeedbackSound(true);
  });
}

function playFeedbackSound(isCorrect) {
  if (!soundEnabled) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    if (isCorrect) {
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
  } catch (e) {}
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

function updateCertName(val) {
  studentName = val.trim() || "Murid Cemerlang";
  localStorage.setItem(NAME_KEY, studentName);
  const displayEl = document.getElementById("certNameDisplay");
  if (displayEl) displayEl.textContent = studentName.toUpperCase();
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
    const pct = Math.round((score / list.length) * 100);
    const grade = pct >= 80 ? "A (Cemerlang)" : pct >= 65 ? "B (Kepujian)" : pct >= 50 ? "C (Baik)" : "D (Usaha Lagi)";
    const today = new Date().toLocaleDateString("ms-MY", { day: "numeric", month: "long", year: "numeric" });
    const modeLabel = currentMode === "guided" ? "Bahagian A: Belajar Berpandu" : "Bahagian B: Kuiz Format UASA";

    cardArea.innerHTML = `
      <div class="cert-box">
        <h3>🏅 SIJIL PENCAPAIAN MATEMATIK TAHUN 6</h3>
        <p style="font-size:0.9rem; opacity:0.85;">KSSR Semakan • Makmal Matematik Interaktif</p>
        <p style="margin-top:14px;">Dengan ini disahkan bahawa</p>
        <div id="certNameDisplay" style="font-size:1.45rem; font-weight:800; color:#38bdf8; margin:6px 0; text-decoration:underline;">
          ${studentName.toUpperCase()}
        </div>
        <input class="cert-input" type="text" value="${studentName}" placeholder="Taip nama murid di sini..." oninput="updateCertName(this.value)" />
        <p style="margin-top:8px;">telah berjaya menamatkan latihan bagi:</p>
        <p style="font-weight:700; font-size:1.05rem; margin:4px 0;">${ch.title} (${modeLabel})</p>
        <div style="margin:14px auto; padding:10px 18px; border:1.5px solid #475569; border-radius:8px; display:inline-block;">
          <strong>Markah: ${score} / ${list.length} (${pct}%) • Gred: ${grade}</strong>
        </div>
        <p style="font-size:0.85rem; opacity:0.8;">Tarikh: ${today}</p>
        <div class="cert-actions">
          <button class="print-btn" onclick="window.print()">🖨️ Cetak / Simpan PDF Sijil</button>
          <button class="next-btn" onclick="restartSection()">🔄 Ulang Semula Bahagian Ini</button>
        </div>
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
// Penjana Carta Sifir 1 hingga 12
const sifirToggleBtn = document.getElementById("sifirToggleBtn");
const sifirModal = document.getElementById("sifirModal");
const closeSifirBtn = document.getElementById("closeSifirBtn");
const sifirGridContainer = document.getElementById("sifirGridContainer");

function buildSifirChart() {
  if (!sifirGridContainer) return;
  let html = "";
  for (let n = 1; n <= 12; n++) {
    let rows = "";
    for (let m = 1; m <= 12; m++) {
      rows += `<div class="sifir-row"><span>${m} × ${n} =</span><strong>${m * n}</strong></div>`;
    }
    html += `<div class="sifir-card"><h4>Sifir ${n}</h4>${rows}</div>`;
  }
  sifirGridContainer.innerHTML = html;
}

if (sifirToggleBtn && sifirModal && closeSifirBtn) {
  buildSifirChart();
  sifirToggleBtn.addEventListener("click", () => sifirModal.classList.remove("hidden"));
  closeSifirBtn.addEventListener("click", () => sifirModal.classList.add("hidden"));
  sifirModal.addEventListener("click", e => {
    if (e.target === sifirModal) sifirModal.classList.add("hidden");
  });
}

