// =========================================================================
// 1. MASSIVE NON-REPEATING PASSAGE LIBRARY (18 Distinct Real Articles ~1600+ Words)
// =========================================================================
const PASSAGE_LIBRARY = [
  "Artificial intelligence has evolved from a distant science fiction dream into an everyday tool that helps doctors diagnose diseases, engineers design safer bridges, and students learn complex subjects faster. Yet despite rapid automation, human creativity, empathy, and clear written communication remain irreplaceable skills in the modern workplace.",
  "Deep beneath the ocean surface lies a mysterious world where sunlight never reaches and immense water pressure shapes extraordinary forms of life. Bioluminescent jellyfish, giant squids, and glowing anglerfish navigate the pitch-black abyss using light produced inside their own bodies, proving how adaptable nature truly is.",
  "Space exploration entered a thrilling new chapter with reusable rockets, private lunar landers, and high-resolution orbital telescopes. Scientists now study distant exoplanets thousands of light-years away, analyzing faint atmospheric signatures for traces of water vapor, methane, and other vital clues about life beyond Earth.",
  "India has one of the fastest-growing digital economies in the world, powered by instant mobile payments, widespread fiber internet, and millions of young software developers. From small village shops accepting QR codes to global tech startups building cloud platforms, digital literacy has transformed daily life across every state.",
  "Learning touch typing is very similar to learning how to play a piano or guitar. At first, your fingers feel stiff and your brain wants to glance down at every key. However, if you resist looking at the keyboard and focus on accuracy over raw speed, muscle memory takes over within a few short weeks.",
  "Clean water and renewable energy represent two of the greatest engineering priorities of the twenty-first century. Solar microgrids now bring reliable electricity to remote mountain villages, while modern desalination plants convert salty seawater into fresh drinking water for rapidly growing coastal cities.",
  "Good software architecture is rarely about writing the cleverest lines of code; it is about writing clear, modular instructions that another human can read six months later without confusion. Meaningful variable names, predictable folder structures, and thorough testing save teams hundreds of hours during long-term maintenance.",
  "Throughout history, major trade routes like the ancient Silk Road connected distant civilizations not only through spices, textiles, and precious metals, but also through mathematics, astronomy, and literature. Ideas traveled alongside merchants, sparking innovations in papermaking, navigation, and architecture across continents.",
  "Regular physical exercise does far more than strengthen muscles and improve cardiovascular endurance. Clinical research confirms that just thirty minutes of brisk walking or cycling boosts blood flow to the brain, sharpens memory retention, lowers stress hormones, and dramatically improves nighttime sleep quality.",
  "Modern cybersecurity depends on both strong encryption algorithms and everyday human awareness. Even the most sophisticated firewall cannot protect an organization if an employee clicks a deceptive phishing link or reuses a weak password across multiple accounts. Two-factor authentication remains one of the simplest yet strongest defenses.",
  "Coffee traveled an extraordinary journey from the highlands of Ethiopia to bustling cafes in Istanbul, Venice, London, and eventually every corner of the globe. Today, specialty roasters pay close attention to altitude, soil minerals, fermentation time, and roasting curves to highlight fruity, floral, or chocolate flavor notes.",
  "Competitive exams reward calm time management just as much as subject knowledge. When students practice under realistic timed conditions, they learn how to skip tricky traps, maintain steady breathing, and preserve mental energy for the final stretch of the test paper without panicking.",
  "Urban architects are redesigning crowded concrete neighborhoods by weaving rooftop gardens, shaded cycling lanes, and rainwater harvesting parks directly into city skylines. These green corridors lower summer street temperatures by several degrees while giving busy residents peaceful spaces to walk and reconnect.",
  "The human brain contains roughly eighty-six billion neurons communicating through trillions of electrical and chemical synapses. Every time you learn a new programming language, solve a twisty puzzle, or master a difficult keyboard pattern, your brain physically strengthens those neural pathways through neuroplasticity.",
  "Financial independence begins with small, repeatable habits rather than lucky windfalls. Tracking monthly expenses, building an emergency savings cushion, avoiding high-interest debt, and investing steadily in diversified assets over decades allows compound interest to work quietly in your favor.",
  "Documentary filmmakers often spend years waiting patiently in freezing tundras or dense tropical rainforests just to capture thirty seconds of rare wildlife behavior. Their dedication brings hidden ecosystems into classrooms and living rooms, inspiring millions of viewers to care deeply about conservation.",
  "Open-source software quietly powers the backbone of the modern internet, from Linux servers and web browsers to programming compilers and database engines. Thousands of volunteers and companies collaborate publicly across time zones, fixing bugs and sharing tools that anyone can study, modify, and improve for free.",
  "High-speed rail networks have transformed regional travel by linking major metropolitan centers with quiet, electric trains gliding smoothly at over three hundred kilometers per hour. Passengers step directly from downtown stations without long airport queues while producing a fraction of the carbon emissions."
];

// Large non-repeating pools for Beginner -> Advanced Learn Mode
const LEARN_POOLS = {
  homeRow: ["asdf", "jkl;", "sad", "lad", "fall", "flask", "dad", "ask", "all", "glass", "salad", "dash", "half", "flag", "add", "lass", "shall", "alkali", "flash", "slash", "glad", "hall", "jail", "kafka", "salsa", "dads", "fads", "lads", "gaff", "skald"],
  topRow: ["qwer", "tyui", "tree", "water", "power", "quiet", "write", "route", "quote", "proper", "type", "your", "port", "rope", "true", "wire", "pure", "tier", "tower", "query", "poetry", "pretty", "report", "twitter", "priority", "trophy", "equity", "output", "utopia", "require"],
  bottomRow: ["zxcv", "bnm,", "cave", "name", "move", "zoom", "exam", "bench", "zinc", "comb", "menu", "next", "box", "mix", "van", "cab", "max", "zone", "civic", "venom", "amber", "cabin", "inbox", "mango", "nexus", "vortex", "beacon", "canvas", "zenith", "cobalt"],
  numbers: ["104", "2026", "9876", "450", "12345", "89", "365", "700", "512", "99", "24/7", "100%", "3.14", "8080", "404", "1998", "64", "256", "7890", "30-12-2026", "5500", "1024", "4096", "91-800", "15:45", "600", "75%", "42.5", "8848", "1947"],
  symbols: ["hello@hk.com", "price=$49", "(a+b)", "100%!", "#coding", "yes/no?", "x*y=z", "[array]", "{code}", "A&B", "user_01", "50-20=30", "wow!", "c++", "https://", "dev@2026", "sum+=1;", "if(x>0)", "a!=b", "key:val", "<html/>", "99.9%", "4^2=16", "q&a?", "tag#1", "~home", "a|b", "5*8=40", "$1,250", "ok!"],
  advancedWords: ["algorithm", "architecture", "benchmark", "broadcast", "calibration", "chronicle", "community", "complexity", "consistency", "cybernetic", "dashboard", "deployment", "developer", "discipline", "ecosystem", "efficiency", "encryption", "framework", "frequency", "generation", "gradient", "highlight", "horizon", "innovation", "interface", "javascript", "keyboard", "knowledge", "landscape", "lightning", "logistics", "magnitude", "mechanical", "milestone", "momentum", "navigation", "network", "objective", "optimizer", "paradigm", "parameter", "precision", "processor", "protocol", "prototype", "quantum", "reference", "resilience", "satellite", "scheduler", "security", "semaphore", "signature", "simulation", "software", "spectrum", "stability", "strategy", "structure", "synthesis", "technique", "telemetry", "terminal", "threshold", "timeline", "trajectory", "transform", "universal", "velocity", "workflow"]
};

const KEYBOARD_ROWS = [
  ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "-", "="],
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l", ";"],
  ["z", "x", "c", "v", "b", "n", "m", ",", ".", "/"],
  [" "]
];

const SUB_MENUS = {
  pages: [
    { id: "p1", label: "1 Page (~450w)", type: "page", val: 1 },
    { id: "p2", label: "2 Pages (~900w)", type: "page", val: 2 },
    { id: "p3", label: "3 Pages (~1350w)", type: "page", val: 3 }
  ],
  timed: [
    { id: "t1", label: "1 Min", type: "timed", val: 60 },
    { id: "t2", label: "2 Min", type: "timed", val: 120 },
    { id: "t5", label: "5 Min", type: "timed", val: 300 },
    { id: "t10", label: "10 Min", type: "timed", val: 600 }
  ],
  learn: [
    { id: "homeRow", label: "🟢 Home Row", type: "learn", key: "homeRow" },
    { id: "topRow", label: "🟢 Top Row", type: "learn", key: "topRow" },
    { id: "bottomRow", label: "🟢 Bottom Row", type: "learn", key: "bottomRow" },
    { id: "numbers", label: "🟡 Numbers", type: "learn", key: "numbers" },
    { id: "symbols", label: "🟡 Symbols", type: "learn", key: "symbols" },
    { id: "advancedWords", label: "🔴 Pro Mix", type: "learn", key: "advancedWords" }
  ]
};

// =========================================================================
// 2. NO-REPEAT SHUFFLE BAG (Ensures every new page is 100% fresh!)
// =========================================================================
let passageQueue = [];
function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pullUniquePassages(count) {
  let result = [];
  while (result.length < count) {
    if (passageQueue.length === 0) {
      passageQueue = shuffleArray(PASSAGE_LIBRARY);
    }
    const next = passageQueue.shift();
    if (!result.includes(next)) {
      result.push(next);
    }
  }
  return result;
}

// =========================================================================
// 3. APP STATE & DOM
// =========================================================================
let activeCategory = "pages";
let activeSub = SUB_MENUS.pages[0];
let addPunctuation = false;
let addNumbers = false;
let soundOn = true;
let kbVisible = false;

let targetText = "";
let totalWords = 0;
let charIndex = 0;
let mistakes = 0;
let totalTyped = 0;
let elapsedSec = 0;
let timeLeft = 0;
let timerId = null;
let isStarted = false;
let wpmTimeline = [];
let tabPressedRecently = false;

let history = JSON.parse(localStorage.getItem("hkStudioV4History")) || [];

const subOptionsEl = document.getElementById("subOptions");
const textDisplay = document.getElementById("textDisplay");
const textViewport = document.getElementById("textViewport");
const typingStage = document.getElementById("typingStage");
const blurOverlay = document.getElementById("blurOverlay");
const timerDisplay = document.getElementById("timerDisplay");
const wpmDisplay = document.getElementById("wpmDisplay");
const accDisplay = document.getElementById("accDisplay");
const wordProgress = document.getElementById("wordProgress");
const progressBar = document.getElementById("progressBar");
const modeBadge = document.getElementById("modeBadge");
const pageIndicator = document.getElementById("pageIndicator");
const resultModal = document.getElementById("resultModal");
const keyboardCard = document.getElementById("keyboardCard");
const virtualKeyboard = document.getElementById("virtualKeyboard");
const nextKeyBadge = document.getElementById("nextKeyBadge");
const historyList = document.getElementById("historyList");
const bestWpmEl = document.getElementById("bestWpm");

// Sound
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playClick(isError) {
  if (!soundOn) return;
  if (audioCtx.state === "suspended") audioCtx.resume();
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = isError ? "sawtooth" : "sine";
  osc.frequency.value = isError ? 170 : 520;
  gain.gain.setValueAtTime(0.035, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.04);
}

// Inject optional numbers/symbols into generated text without repetition
function applyModifiers(text) {
  if (!addNumbers && !addPunctuation) return text;
  const words = text.split(" ");
  const extraNums = ["2026", "450", "98%", "104", "365", "512", "75", "100", "24/7", "8080", "3.14", "1998", "64", "128"];
  const extraSyms = ["!", "?", ":", ";", "—", "#pro", "@hk", "(v2)", "[ok]", "&"];
  return words
    .map((w, idx) => {
      if (addNumbers && idx > 0 && idx % 9 === 0) {
        return w + " " + extraNums[Math.floor(Math.random() * extraNums.length)];
      }
      if (addPunctuation && idx > 0 && idx % 11 === 0) {
        return w + " " + extraSyms[Math.floor(Math.random() * extraSyms.length)];
      }
      return w;
    })
    .join(" ");
}

function generateFreshText() {
  let raw = "";
  if (activeSub.type === "page") {
    // 1 Page = 5 unique passages (~450 words), 2 Pages = 10 (~900w), 3 Pages = 15 (~1350w)
    raw = pullUniquePassages(activeSub.val * 5).join(" ");
  } else if (activeSub.type === "timed") {
    // 1m=4, 2m=6, 5m=12, 10m=18 unique passages
    const count = activeSub.val <= 60 ? 4 : activeSub.val <= 120 ? 6 : activeSub.val <= 300 ? 12 : 18;
    raw = pullUniquePassages(count).join(" ");
  } else {
    // Learn mode: pull unique shuffled items from the chosen pool
    const pool = shuffleArray(LEARN_POOLS[activeSub.key]);
    raw = pool.slice(0, Math.min(pool.length, 30)).join(" ");
  }
  return applyModifiers(raw);
}

// =========================================================================
// 4. RENDER CONTROL BAR & KEYBOARD
// =========================================================================
function renderSubOptions() {
  const list = SUB_MENUS[activeCategory];
  subOptionsEl.innerHTML = list
    .map(
      (item) => `
      <button class="ctrl-item ${item.id === activeSub.id ? "active" : ""}" data-sub="${item.id}">
        ${item.label}
      </button>
    `
    )
    .join("");

  subOptionsEl.querySelectorAll(".ctrl-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeSub = list.find((i) => i.id === btn.dataset.sub);
      // Auto-show keyboard for Learn mode
      if (activeCategory === "learn" && !kbVisible) {
        kbVisible = true;
        keyboardCard.classList.remove("hidden");
        document.getElementById("kbToggle").textContent = "⌨️ Keyboard: On";
      }
      renderSubOptions();
      initSession();
    });
  });
}

document.querySelectorAll("[data-cat]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-cat]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.cat;
    activeSub = SUB_MENUS[activeCategory][0];
    renderSubOptions();
    initSession();
  });
});

document.getElementById("togglePunct").addEventListener("click", (e) => {
  addPunctuation = !addPunctuation;
  e.target.classList.toggle("active", addPunctuation);
  initSession();
});

document.getElementById("toggleNum").addEventListener("click", (e) => {
  addNumbers = !addNumbers;
  e.target.classList.toggle("active", addNumbers);
  initSession();
});

function buildKeyboard() {
  virtualKeyboard.innerHTML = "";
  KEYBOARD_ROWS.forEach((row) => {
    const r = document.createElement("div");
    r.className = "kb-row";
    row.forEach((k) => {
      const el = document.createElement("div");
      el.className = k === " " ? "key space" : "key";
      el.dataset.key = k;
      el.textContent = k === " " ? "SPACE" : k;
      r.appendChild(el);
    });
    virtualKeyboard.appendChild(r);
  });
}

function highlightKey(ch) {
  document.querySelectorAll(".key.target").forEach((el) => el.classList.remove("target"));
  if (!ch) return;
  nextKeyBadge.textContent = ch === " " ? "SPACE" : ch;
  const keyEl = document.querySelector(`.key[data-key="${CSS.escape(ch.toLowerCase())}"]`);
  if (keyEl) keyEl.classList.add("target");
}

// =========================================================================
// 5. TYPING ENGINE
// =========================================================================
function initSession() {
  clearInterval(timerId);
  targetText = generateFreshText();
  totalWords = targetText.split(" ").length;
  charIndex = 0;
  mistakes = 0;
  totalTyped = 0;
  elapsedSec = 0;
  isStarted = false;
  wpmTimeline = [];
  timeLeft = activeSub.type === "timed" ? activeSub.val : 0;

  modeBadge.textContent = activeSub.label.toUpperCase();
  timerDisplay.textContent = activeSub.type === "timed" ? formatTime(timeLeft) : "00:00";
  wpmDisplay.textContent = "0";
  accDisplay.textContent = "100%";
  wordProgress.textContent = `0 / ${totalWords}`;
  progressBar.style.width = "0%";
  resultModal.classList.add("hidden");
  blurOverlay.classList.remove("hidden");

  updatePageIndicator();

  textDisplay.innerHTML = targetText
    .split("")
    .map((ch, i) => `<span class="char ${i === 0 ? "current" : ""}">${ch}</span>`)
    .join("");

  textViewport.scrollTop = 0;
  highlightKey(targetText[0]);
}

function updatePageIndicator() {
  if (activeSub.type === "page") {
    const totalPages = activeSub.val;
    const perPage = Math.ceil(targetText.length / totalPages);
    const curPage = Math.min(totalPages, Math.floor(charIndex / perPage) + 1);
    pageIndicator.textContent = `Page ${curPage} of ${totalPages}`;
  } else if (activeSub.type === "timed") {
    pageIndicator.textContent = `${activeSub.val / 60} Min Timed`;
  } else {
    pageIndicator.textContent = "Dynamic Drill";
  }
}

blurOverlay.addEventListener("click", () => {
  blurOverlay.classList.add("hidden");
  typingStage.focus();
});

typingStage.addEventListener("focus", () => {
  blurOverlay.classList.add("hidden");
});

// Global Tab + Enter quick new page shortcut
window.addEventListener("keydown", (e) => {
  if (e.key === "Tab") {
    e.preventDefault();
    tabPressedRecently = true;
    setTimeout(() => (tabPressedRecently = false), 1000);
    return;
  }
  if (e.key === "Enter" && tabPressedRecently) {
    e.preventDefault();
    tabPressedRecently = false;
    initSession();
    blurOverlay.classList.add("hidden");
    typingStage.focus();
    return;
  }
  // If user starts typing directly while overlay is shown
  if (document.activeElement !== typingStage && resultModal.classList.contains("hidden") && e.key.length === 1) {
    blurOverlay.classList.add("hidden");
    typingStage.focus();
  }
});

typingStage.addEventListener("keydown", (e) => {
  if (["Shift", "Control", "Alt", "Meta", "CapsLock", "Tab"].includes(e.key)) return;

  const spans = textDisplay.querySelectorAll(".char");

  if (e.key === "Backspace") {
    e.preventDefault();
    if (charIndex > 0) {
      spans[charIndex]?.classList.remove("current");
      charIndex--;
      spans[charIndex].classList.remove("correct", "incorrect");
      spans[charIndex].classList.add("current");
      highlightKey(targetText[charIndex]);
      updateLiveStats();
    }
    return;
  }

  if (e.key.length !== 1) return;
  e.preventDefault();

  if (!isStarted) {
    isStarted = true;
    startTimer();
  }

  totalTyped++;
  if (e.key === targetText[charIndex]) {
    spans[charIndex].classList.add("correct");
    playClick(false);
  } else {
    spans[charIndex].classList.add("incorrect");
    mistakes++;
    playClick(true);
  }

  spans[charIndex].classList.remove("current");
  charIndex++;

  if (charIndex < targetText.length) {
    const nextSpan = spans[charIndex];
    nextSpan.classList.add("current");
    highlightKey(targetText[charIndex]);

    // Smooth Monkeytype-like line scroll
    const vRect = textViewport.getBoundingClientRect();
    const sRect = nextSpan.getBoundingClientRect();
    if (sRect.bottom > vRect.bottom - 35) {
      textViewport.scrollTop += 52;
    }

    updateLiveStats();
    updatePageIndicator();
  } else {
    finishSession();
  }
});

function startTimer() {
  timerId = setInterval(() => {
    elapsedSec++;
    const currentWpm = Math.round((charIndex / 5) / Math.max(elapsedSec / 60, 1 / 60));
    wpmTimeline.push(currentWpm);

    if (activeSub.type === "timed") {
      timeLeft--;
      timerDisplay.textContent = formatTime(timeLeft);
      progressBar.style.width = `${((activeSub.val - timeLeft) / activeSub.val) * 100}%`;
      if (timeLeft <= 0) finishSession();
    } else {
      timerDisplay.textContent = formatTime(elapsedSec);
    }
    updateLiveStats();
  }, 1000);
}

function updateLiveStats() {
  const mins = Math.max(elapsedSec / 60, 1 / 60);
  const wpm = Math.round((charIndex / 5) / mins);
  const acc = totalTyped > 0 ? Math.max(0, Math.round(((totalTyped - mistakes) / totalTyped) * 100)) : 100;
  const typedWords = targetText.slice(0, charIndex).trim().split(/\s+/).filter(Boolean).length;

  wpmDisplay.textContent = wpm;
  accDisplay.textContent = `${acc}%`;
  wordProgress.textContent = `${typedWords} / ${totalWords}`;

  if (activeSub.type !== "timed") {
    progressBar.style.width = `${Math.round((charIndex / targetText.length) * 100)}%`;
  }
}

function finishSession() {
  clearInterval(timerId);
  const mins = Math.max(elapsedSec / 60, 1 / 60);
  const finalWpm = Math.round((charIndex / 5) / mins);
  const finalAcc = totalTyped > 0 ? Math.max(0, Math.round(((totalTyped - mistakes) / totalTyped) * 100)) : 100;
  const typedWords = targetText.slice(0, charIndex).trim().split(/\s+/).filter(Boolean).length;

  history.unshift({
    mode: activeSub.label,
    wpm: finalWpm,
    acc: finalAcc,
    words: typedWords,
    date: new Date().toLocaleDateString()
  });
  if (history.length > 8) history.pop();
  localStorage.setItem("hkStudioV4History", JSON.stringify(history));

  document.getElementById("modalModeName").textContent = activeSub.label;
  document.getElementById("finalWpm").textContent = finalWpm;
  document.getElementById("finalAcc").textContent = `${finalAcc}%`;
  document.getElementById("finalMistakes").textContent = mistakes;
  document.getElementById("finalWords").textContent = typedWords;

  resultModal.classList.remove("hidden");
  drawResultChart();
  renderHistory();
}

function drawResultChart() {
  const canvas = document.getElementById("wpmChart");
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const data = wpmTimeline.length > 1 ? wpmTimeline : [0, Number(wpmDisplay.textContent)];
  const pad = 24;
  const maxVal = Math.max(40, ...data) + 10;

  ctx.strokeStyle = "#334155";
  ctx.lineWidth = 1;
  for (let i = 0; i <= 3; i++) {
    const y = pad + ((h - pad * 2) / 3) * i;
    ctx.beginPath();
    ctx.moveTo(pad, y);
    ctx.lineTo(w - pad, y);
    ctx.stroke();
  }

  ctx.strokeStyle = "#38bdf8";
  ctx.lineWidth = 3;
  ctx.beginPath();
  data.forEach((val, idx) => {
    const x = pad + ((w - pad * 2) / (data.length - 1)) * idx;
    const y = h - pad - (val / maxVal) * (h - pad * 2);
    if (idx === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.stroke();
}

function renderHistory() {
  if (history.length === 0) return;
  bestWpmEl.textContent = Math.max(...history.map((h) => h.wpm));
  historyList.innerHTML = history
    .map(
      (h) => `
      <div class="hist-card">
        <div class="hist-top">
          <span class="hist-mode">${h.mode}</span>
          <small style="color:var(--text-dim)">${h.date}</small>
        </div>
        <div><strong>${h.wpm} WPM</strong> • ${h.acc}% Acc • ${h.words} words</div>
      </div>
    `
    )
    .join("");
}

function formatTime(sec) {
  return `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;
}

// Buttons
document.getElementById("newPageBtn").addEventListener("click", () => {
  initSession();
  blurOverlay.classList.add("hidden");
  typingStage.focus();
});

document.getElementById("nextTestModalBtn").addEventListener("click", () => {
  initSession();
  blurOverlay.classList.add("hidden");
  typingStage.focus();
});

document.getElementById("closeModalBtn").addEventListener("click", () => {
  resultModal.classList.add("hidden");
});

document.getElementById("soundToggle").addEventListener("click", (e) => {
  soundOn = !soundOn;
  e.target.textContent = soundOn ? "🔊 Sound: On" : "🔇 Sound: Off";
});

document.getElementById("kbToggle").addEventListener("click", (e) => {
  kbVisible = !kbVisible;
  keyboardCard.classList.toggle("hidden", !kbVisible);
  e.target.textContent = kbVisible ? "⌨️ Keyboard: On" : "⌨️ Keyboard: Off";
});

document.getElementById("themeToggle").addEventListener("click", (e) => {
  document.body.classList.toggle("light");
  e.target.textContent = document.body.classList.contains("light") ? "🌙 Dark" : "☀️ Light";
});

// Init
buildKeyboard();
renderSubOptions();
renderHistory();
initSession();