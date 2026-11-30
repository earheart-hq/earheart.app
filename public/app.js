/* ==========================================================================
   Earheart Presentation Website — Distilled Interactive Engine
   Pure static ES module · Zero dependencies
   ========================================================================== */

const VERSION = "0.57.3";
const RELEASE_BASE = `https://github.com/earheart-hq/earheart/releases/download/v${VERSION}`;

const RELEASES = {
  macos: {
    label: "Download for macOS",
    url: `${RELEASE_BASE}/Earheart-${VERSION}-arm64.dmg`,
    hotkey: "Cmd+Shift+Space",
  },
  windows: {
    label: "Download for Windows",
    url: `${RELEASE_BASE}/Earheart-Setup-${VERSION}.exe`,
    hotkey: "Ctrl+Shift+Space",
  },
  linux: {
    label: "Download for Linux",
    url: `${RELEASE_BASE}/Earheart-${VERSION}.AppImage`,
    hotkey: "Ctrl+Shift+Space",
  },
};

function detectOS() {
  const ua = (navigator.userAgent || "").toLowerCase();
  const plat = (navigator.userAgentData?.platform || navigator.platform || "").toLowerCase();
  if (plat.includes("mac") || ua.includes("macintosh")) return "macos";
  if (plat.includes("win") || ua.includes("windows")) return "windows";
  return "linux";
}

/* ==========================================================================
   1. Theme Toggle (Mist Dark / Mist Light)
   ========================================================================== */

const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const iconSun = document.getElementById("theme-icon-sun");
const iconMoon = document.getElementById("theme-icon-moon");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  const isLight = theme === "light";
  if (iconSun) iconSun.hidden = isLight;
  if (iconMoon) iconMoon.hidden = !isLight;
  if (themeToggle) {
    themeToggle.setAttribute(
      "aria-label",
      isLight ? "Switch to dark appearance" : "Switch to light appearance"
    );
  }
}

const savedTheme = localStorage.getItem("earheart-theme");
applyTheme(savedTheme || "dark");

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    localStorage.setItem("earheart-theme", next);
    applyTheme(next);
  });
}

/* ==========================================================================
   2. OS Detection & WAI-ARIA Tabs
   ========================================================================== */

const detectedOS = detectOS();
const heroDownloadBtn = document.getElementById("hero-download-btn");
const heroDownloadLabel = document.getElementById("hero-download-label");
const hotkeyHint = document.getElementById("hotkey-hint");

if (heroDownloadBtn) heroDownloadBtn.href = RELEASES[detectedOS].url;
if (heroDownloadLabel) heroDownloadLabel.textContent = RELEASES[detectedOS].label;
if (hotkeyHint) hotkeyHint.textContent = RELEASES[detectedOS].hotkey;

function bindTablistKeyboard(tabs, onSelect) {
  const list = Array.from(tabs);
  list.forEach((tab, idx) => {
    tab.addEventListener("keydown", (event) => {
      let next = null;
      if (event.key === "ArrowRight") next = (idx + 1) % list.length;
      else if (event.key === "ArrowLeft") next = (idx - 1 + list.length) % list.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = list.length - 1;
      if (next !== null) {
        event.preventDefault();
        list[next].focus();
        onSelect(list[next]);
      }
    });
  });
}

const osTabs = document.querySelectorAll(".os-tab");
const osPanels = document.querySelectorAll(".os-panel");

function selectOS(os) {
  osTabs.forEach((tab) => {
    const active = tab.dataset.os === os;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
  });
  osPanels.forEach((panel) => {
    panel.hidden = panel.dataset.osPanel !== os;
  });
}

selectOS(detectedOS);
osTabs.forEach((tab) => tab.addEventListener("click", () => selectOS(tab.dataset.os)));
bindTablistKeyboard(osTabs, (tab) => selectOS(tab.dataset.os));

/* ==========================================================================
   3. Hero Signal Workbench (One Crisp Scenario + Step-Through & Auto-Play)
   ========================================================================== */

const TAKE = {
  words: [
    { t: "In" }, { t: "the" }, { t: "auth" }, { t: "middleware," },
    { t: "um,", filler: true }, { t: "don't" }, { t: "retry" }, { t: "on" }, { t: "a" }, { t: "401," },
    { t: "wait,", filler: true }, { t: "keep" }, { t: "the" }, { t: "backoff" }, { t: "on" }, { t: "503s," },
    { t: "surface" }, { t: "the" }, { t: "error" }, { t: "and" }, { t: "add" }, { t: "a" }, { t: "regression" }, { t: "test" },
    { t: "using" }, { t: "pee en pee em", replaceWith: "pnpm" }, { t: "test." },
  ],
  clean:
    "In the auth middleware, don't retry on a 401 — keep the backoff on 503s, surface the error, and add a regression test using pnpm test.",
  cleanHtml:
    'In the auth middleware, don\'t retry on a 401 — keep the backoff on 503s, surface the error, and add a regression test using <span class="fixed">pnpm</span> test.',
};

const BTS_STAGES = [
  {
    note: "Global hotkey captures locally while NVIDIA Parakeet TDT 0.6B streams words on CPU.",
    bridge: "Listening below — terminal above keeps focus",
    nextLabel: "Next: Flag fillers",
  },
  {
    note: "Granite 4.0 Micro flags fillers for deletion and Always Replace maps misheard jargon.",
    bridge: "Cleaning locally in-process (0 KB outbound)",
    nextLabel: "Next: Clean prompt",
  },
  {
    note: "Fillers and false starts are removed while your instructions and terms stay intact.",
    bridge: "Clean prompt ready to paste upward into terminal",
    nextLabel: "Next: Paste upward",
  },
  {
    note: "Pasted straight into the focused terminal above. Your previous clipboard is restored.",
    bridge: "Pasted into Claude Code above · clipboard restored",
    nextLabel: "Start over",
  },
];

const wb = {
  state: "idle", // idle | listening | cleaning | done
  stepIndex: 0,
  autoMode: true,
  hasPlayedOnce: false,
  wordIdx: 0,
  speechEnergy: 0,
  elapsedMs: 0,
  timerHandle: null,
  wordHandle: null,
  cleanRaf: null,
};

const wbSrStatusEl = document.getElementById("wb-sr-status");
const agentComposerEl = document.getElementById("agent-composer");
const composerTextEl = document.getElementById("composer-text");
const barTranscriptEl = document.getElementById("bar-transcript");
const barDotEl = document.getElementById("bar-dot");
const barStatusTextEl = document.getElementById("bar-status-text");
const barTimerEl = document.getElementById("bar-timer");
const pasteBridgeEl = document.getElementById("paste-bridge");
const pasteBridgeLabelEl = document.getElementById("paste-bridge-label");
const btsNoteEl = document.getElementById("bts-note");
const btsPrevBtn = document.getElementById("bts-prev-btn");
const btsNextBtn = document.getElementById("bts-next-btn");
const btsNextLabel = document.getElementById("bts-next-label");
const btsPlayFullBtn = document.getElementById("bts-play-full-btn");
const tryHotkeyBtn = document.getElementById("try-hotkey-btn");

function clearTimers() {
  clearInterval(wb.timerHandle);
  clearTimeout(wb.wordHandle);
  if (wb.cleanRaf) cancelAnimationFrame(wb.cleanRaf);
  wb.timerHandle = null;
  wb.wordHandle = null;
  wb.cleanRaf = null;
}

function formatTime(ms) {
  const totalSec = Math.floor(ms / 1000);
  const m = Math.floor(totalSec / 60);
  const s = String(totalSec % 60).padStart(2, "0");
  return `${m}:${s}`;
}

function setDotState(cls) {
  if (barDotEl) barDotEl.className = "status-dot" + (cls ? ` ${cls}` : "");
}

function updateBtsUI(stepIdx, userInitiated = false) {
  wb.stepIndex = stepIdx;
  const s = BTS_STAGES[stepIdx] || BTS_STAGES[0];
  if (btsNoteEl) btsNoteEl.textContent = s.note;
  if (btsNextLabel) btsNextLabel.textContent = s.nextLabel;
  if (btsPrevBtn) btsPrevBtn.disabled = stepIdx === 0;
  if (pasteBridgeLabelEl) pasteBridgeLabelEl.textContent = s.bridge;
  if (pasteBridgeEl) pasteBridgeEl.classList.toggle("is-pasting", stepIdx === 3);
  if (userInitiated && wbSrStatusEl) wbSrStatusEl.textContent = s.note;
}

function renderStreamWords(phaseMode = "stream") {
  const visible = TAKE.words.slice(0, wb.wordIdx);
  if (!visible.length) {
    barTranscriptEl.innerHTML = `<span class="raw">Listening to microphone…</span>`;
    return;
  }
  const settledCutoff = Math.max(0, visible.length - 3);
  let shownFillerTag = false;
  barTranscriptEl.innerHTML = visible
    .map((w, idx) => {
      if (phaseMode === "mark" || phaseMode === "strip") {
        const stripping = phaseMode === "strip";
        if (w.filler) {
          const tag = !stripping && !shownFillerTag ? `<span class="filler-tag">× delete</span>` : "";
          shownFillerTag = true;
          return `<span class="filler-wrap">${tag}<span class="filler${stripping ? " is-stripping" : ""}">${w.t}</span></span>`;
        }
        if (w.replaceWith) {
          return `<span class="jargon-old${stripping ? " is-stripping" : ""}">${w.t}</span><span class="replace-arrow" aria-hidden="true">→</span><span class="fixed">${w.replaceWith}</span>`;
        }
        return `<span class="settled">${w.t}</span>`;
      }
      const isNewest = idx === visible.length - 1;
      const cls = idx < settledCutoff ? "settled" : "raw";
      return `<span class="${cls}${isNewest ? " word-in" : ""}">${w.t}</span>`;
    })
    .join(" ");
}

function startTake(userInitiated = false) {
  clearTimers();
  wb.state = "listening";
  wb.wordIdx = 0;
  wb.speechEnergy = 0.6;
  wb.elapsedMs = 0;
  agentComposerEl.classList.remove("is-pasted");
  setDotState("is-listening");
  barStatusTextEl.textContent = "Listening…";
  barTimerEl.textContent = "0:00";
  composerTextEl.innerHTML = `<span class="composer-placeholder">Earheart pastes here without stealing focus. You review and press Enter.</span><span class="composer-cursor" aria-hidden="true"></span>`;
  updateBtsUI(0, userInitiated);
  renderStreamWords("stream");

  wb.timerHandle = setInterval(() => {
    if (wb.state === "listening") {
      wb.elapsedMs += 200;
      barTimerEl.textContent = formatTime(wb.elapsedMs);
    }
  }, 200);

  scheduleNextWord();
}

function scheduleNextWord() {
  if (wb.state !== "listening") return;
  if (wb.wordIdx >= TAKE.words.length) {
    wb.speechEnergy = 0.14;
    if (wb.autoMode) {
      wb.wordHandle = setTimeout(() => {
        if (wb.state === "listening") finishTake();
      }, 620);
    } else {
      clearInterval(wb.timerHandle);
      wb.timerHandle = null;
      barStatusTextEl.textContent = "Captured";
    }
    return;
  }

  const prev = wb.wordIdx > 0 ? TAKE.words[wb.wordIdx - 1].t : "";
  const isPausePunct = /[,—.]$/.test(prev);
  const delay = wb.wordIdx === 0 ? 200 : isPausePunct ? 200 : 100 + (wb.wordIdx % 3) * 16;

  wb.wordHandle = setTimeout(() => {
    if (wb.state !== "listening") return;
    wb.wordIdx += 1;
    wb.speechEnergy = isPausePunct ? 0.35 : 0.72 + (wb.wordIdx % 4) * 0.08;
    renderStreamWords("stream");
    scheduleNextWord();
  }, delay);
}

function showFlagStep(userInitiated = false) {
  clearTimers();
  wb.state = "cleaning";
  wb.wordIdx = TAKE.words.length;
  wb.speechEnergy = 0.16;
  agentComposerEl.classList.remove("is-pasted");
  setDotState("is-cleaning");
  barStatusTextEl.textContent = "Flagging fillers…";
  composerTextEl.innerHTML = `<span class="composer-placeholder">Earheart pastes here without stealing focus. You review and press Enter.</span><span class="composer-cursor" aria-hidden="true"></span>`;
  renderStreamWords("mark");
  updateBtsUI(1, userInitiated);
}

function showCleanSettleStep(userInitiated = false) {
  clearTimers();
  wb.state = "cleaning";
  wb.wordIdx = TAKE.words.length;
  wb.speechEnergy = 0.08;
  agentComposerEl.classList.remove("is-pasted");
  setDotState("is-cleaning");
  barStatusTextEl.textContent = "Cleaned locally";
  composerTextEl.innerHTML = `<span class="composer-placeholder">Earheart pastes here without stealing focus. You review and press Enter.</span><span class="composer-cursor" aria-hidden="true"></span>`;
  barTranscriptEl.innerHTML = `<span class="settled word-in">${TAKE.cleanHtml}</span>`;
  updateBtsUI(2, userInitiated);
}

function deliverTake(userInitiated = false) {
  clearTimers();
  wb.state = "done";
  wb.hasPlayedOnce = true;
  wb.autoMode = false;
  wb.speechEnergy = 0;

  setDotState("is-done");
  barStatusTextEl.textContent = "Pasted";
  barTranscriptEl.innerHTML = `<span class="settled">${TAKE.clean}</span>`;

  agentComposerEl.classList.add("is-pasted");
  composerTextEl.innerHTML = `<span class="composer-pasted-text">${TAKE.clean}</span><span class="composer-cursor" aria-hidden="true"></span>`;
  updateBtsUI(3, userInitiated);
}

function finishTake() {
  if (!wb.autoMode) {
    showFlagStep();
    return;
  }
  clearTimers();
  wb.state = "cleaning";
  wb.speechEnergy = 0.15;
  setDotState("is-cleaning");
  barStatusTextEl.textContent = "Flagging fillers…";
  renderStreamWords("mark");
  updateBtsUI(1);

  let beat = "mark";
  const duration = 2600;
  const startTs = performance.now();

  function stepClean(now) {
    if (wb.state !== "cleaning" || !wb.autoMode) return;
    const t = Math.min(1, (now - startTs) / duration);

    if (t >= 0.44 && beat === "mark") {
      beat = "strip";
      barStatusTextEl.textContent = "Removing fillers…";
      renderStreamWords("strip");
    }

    if (t >= 0.72 && beat === "strip") {
      beat = "settled";
      barStatusTextEl.textContent = "Cleaned locally";
      barTranscriptEl.innerHTML = `<span class="settled word-in">${TAKE.cleanHtml}</span>`;
      updateBtsUI(2);
    }

    if (t < 1) {
      wb.cleanRaf = requestAnimationFrame(stepClean);
    } else {
      wb.cleanRaf = null;
      deliverTake();
    }
  }

  wb.cleanRaf = requestAnimationFrame(stepClean);
}

function goToStep(stepIdx, userInitiated = false) {
  if (stepIdx === 0) startTake(userInitiated);
  else if (stepIdx === 1) showFlagStep(userInitiated);
  else if (stepIdx === 2) showCleanSettleStep(userInitiated);
  else deliverTake(userInitiated);
}

if (btsPrevBtn) {
  btsPrevBtn.addEventListener("click", () => {
    wb.autoMode = false;
    wb.hasPlayedOnce = true;
    goToStep(Math.max(0, wb.stepIndex - 1), true);
  });
}

if (btsNextBtn) {
  btsNextBtn.addEventListener("click", () => {
    wb.autoMode = false;
    wb.hasPlayedOnce = true;
    goToStep((wb.stepIndex + 1) % 4, true);
  });
}

if (btsPlayFullBtn) {
  btsPlayFullBtn.addEventListener("click", () => {
    wb.autoMode = true;
    startTake(true);
  });
}

if (tryHotkeyBtn) {
  tryHotkeyBtn.addEventListener("click", () => {
    document.getElementById("workbench").scrollIntoView({ behavior: "smooth" });
    wb.autoMode = true;
    startTake(true);
  });
}

// Real keyboard shortcut on the page: Ctrl/Cmd + Shift + Space
document.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.shiftKey && event.code === "Space") {
    event.preventDefault();
    wb.autoMode = true;
    startTake(true);
  }
});

// 60fps Per-Bar Damped Canvas Waveform Renderer
const waveCanvas = document.getElementById("wave-canvas");
const waveCtx = waveCanvas ? waveCanvas.getContext("2d") : null;
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let phase = 0;
let barAmps = [];
let smoothEnergy = 0;

function drawWaveform() {
  if (!waveCanvas || !waveCtx) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const rect = waveCanvas.getBoundingClientRect();
  const w = Math.max(120, Math.floor(rect.width));
  const h = Math.max(28, Math.floor(rect.height));

  if (waveCanvas.width !== w * dpr || waveCanvas.height !== h * dpr) {
    waveCanvas.width = w * dpr;
    waveCanvas.height = h * dpr;
  }

  waveCtx.save();
  waveCtx.scale(dpr, dpr);
  waveCtx.clearRect(0, 0, w, h);

  const styles = getComputedStyle(root);
  const coral = styles.getPropertyValue("--coral").trim() || "#fb4d5c";
  const faint = styles.getPropertyValue("--fg-faint").trim() || "rgba(255,255,255,0.28)";

  const barCount = Math.floor(w / 5);
  if (barAmps.length !== barCount) barAmps = new Array(barCount).fill(0.08);
  const gap = w / barCount;
  const mid = h / 2;

  const targetEnergy = wb.state === "listening" ? wb.speechEnergy : wb.state === "cleaning" ? 0.22 : 0;
  smoothEnergy += (targetEnergy - smoothEnergy) * 0.14;

  for (let i = 0; i < barCount; i++) {
    let target = 0.08;
    if (wb.state === "listening") {
      const env = Math.sin((i / barCount) * Math.PI);
      const wave1 = Math.abs(Math.sin(i * 0.34 + phase * 2.4));
      const wave2 = Math.abs(Math.cos(i * 0.16 - phase * 1.6));
      target = Math.max(0.09, env * smoothEnergy * (0.28 + 0.72 * wave1 * wave2));
    } else if (wb.state === "cleaning") {
      const env = Math.sin((i / barCount) * Math.PI);
      target = 0.09 + env * 0.18 * Math.abs(Math.sin(i * 0.25 + phase * 3));
    }

    barAmps[i] += (target - barAmps[i]) * 0.18;
    const barH = Math.max(2, barAmps[i] * (h - 4));
    const x = i * gap + gap * 0.25;
    waveCtx.fillStyle = wb.state === "listening" || wb.state === "cleaning" ? coral : faint;
    waveCtx.beginPath();
    waveCtx.roundRect(x, mid - barH / 2, Math.max(2, gap * 0.5), barH, 1.5);
    waveCtx.fill();
  }

  waveCtx.restore();
  if (!prefersReducedMotion) phase += 0.028;
  requestAnimationFrame(drawWaveform);
}

requestAnimationFrame(drawWaveform);
if (!prefersReducedMotion) {
  setTimeout(() => {
    if (wb.state === "idle") startTake();
  }, 650);
} else {
  deliverTake();
}

/* ==========================================================================
   4. Pipeline Mode Switcher (In-process vs Custom Endpoint)
   ========================================================================== */

const PIPELINE_MODES = {
  local: {
    tagStt: { text: "IN-PROCESS", cls: "stage-tag--local" },
    titleStt: "NVIDIA Parakeet",
    engStt: "Parakeet TDT 0.6B v3 · sherpa-onnx",
    descStt:
      "25 languages, faster than realtime on CPU. Streams live words as you speak. Switch to int8 Parakeet or Fluid Speech Pro anytime.",
    tagClean: { text: "IN-PROCESS", cls: "stage-tag--local" },
    titleClean: "Granite 4.0 Micro",
    engClean: "node-llama-cpp · local GGUF",
    descClean:
      "Removes ums, false starts, and backtracking without rewriting instructions. Gemma 3 and Qwen3 are built-in alternatives.",
    hops: { text: "0", cls: "is-good" },
    bytes: { text: "0 bytes", cls: "is-good" },
    deps: "None (bundled)",
    note: "First-run wizard downloads Parakeet (~2.5 GB) and Granite (~2.1 GB) once.",
  },
  custom: {
    tagStt: { text: "MODULAR HTTP", cls: "stage-tag--external" },
    titleStt: "OpenAI-compatible STT",
    engStt: "earheart-stt · Groq · OpenAI · custom URL",
    descStt:
      "Run the shared Python earheart-stt server on a GPU box (http://127.0.0.1:8484/v1) or point Settings → Speech-to-text at any OpenAI-compatible API.",
    tagClean: { text: "MODULAR HTTP", cls: "stage-tag--external" },
    titleClean: "Ollama or hosted LLM",
    engClean: "http://127.0.0.1:11434/v1 · OpenRouter · Groq",
    descClean:
      "Point Settings → Cleanup at Ollama on your LAN or any OpenAI-compatible chat endpoint. Switching is just a base URL and model name.",
    hops: { text: "Your choice", cls: "is-warn" },
    bytes: { text: "Only to your URL", cls: "is-warn" },
    deps: "Optional uv / Ollama",
    note: "Every stage is replaceable independently: keep local STT with remote cleanup, or vice versa.",
  },
};

document.querySelectorAll("[data-pipeline]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const cfg = PIPELINE_MODES[btn.dataset.pipeline];
    document
      .querySelectorAll("[data-pipeline]")
      .forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));

    const tagStt = document.getElementById("tag-stt");
    tagStt.textContent = cfg.tagStt.text;
    tagStt.className = `stage-tag ${cfg.tagStt.cls}`;
    document.getElementById("title-stt").textContent = cfg.titleStt;
    document.getElementById("eng-stt").textContent = cfg.engStt;
    document.getElementById("desc-stt").textContent = cfg.descStt;

    const tagClean = document.getElementById("tag-clean");
    tagClean.textContent = cfg.tagClean.text;
    tagClean.className = `stage-tag ${cfg.tagClean.cls}`;
    document.getElementById("title-clean").textContent = cfg.titleClean;
    document.getElementById("eng-clean").textContent = cfg.engClean;
    document.getElementById("desc-clean").textContent = cfg.descClean;

    const hops = document.getElementById("tel-hops");
    hops.textContent = cfg.hops.text;
    hops.className = `telemetry-v tabular ${cfg.hops.cls}`;

    const bytes = document.getElementById("tel-bytes");
    bytes.textContent = cfg.bytes.text;
    bytes.className = `telemetry-v tabular ${cfg.bytes.cls}`;

    document.getElementById("tel-deps").textContent = cfg.deps;
    document.getElementById("tel-note").textContent = cfg.note;
  });
});

/* ==========================================================================
   5. Cleanup Style & Always Replace Lab
   ========================================================================== */

let activeStyle = "clean";
const activeAliases = { earheart: true, k8s: true, pnpm: true, useeffect: true };

const STYLE_NOTES = {
  verbatim:
    "Verbatim keeps every word as spoken. Always Replace rules still run deterministically even with cleanup off.",
  clean:
    "Clean is the default for coding agents: removes fillers and restarts while keeping your wording and constraints intact.",
  polished:
    "Polished restructures sentences for email and prose. Use Clean for coding-agent prompts so instructions aren't rewritten.",
};

function renderLabOutput() {
  const eh = activeAliases.earheart ? "<mark>Earheart</mark>" : "air heart";
  const k8s = activeAliases.k8s ? "<mark>Kubernetes</mark>" : "cooper netties";
  const pnpm = activeAliases.pnpm ? "<mark>pnpm</mark>" : "pee en pee em";
  const ue = activeAliases.useeffect ? "<mark>useEffect</mark>" : "use effect";

  const outputs = {
    verbatim: `Um in ${eh} check the uh the ${k8s} deployment manifest, wait no, the helm values file, and switch ${pnpm} to frozen lockfile before the ${ue} hook runs.`,
    clean: `In ${eh}, check the ${k8s} Helm values file and switch ${pnpm} to --frozen-lockfile before the ${ue} hook runs.`,
    polished: `Please update the ${k8s} Helm values file in ${eh} to run ${pnpm} with --frozen-lockfile prior to executing the ${ue} hook.`,
  };

  const labels = {
    verbatim: "Delivered prompt · Verbatim",
    clean: "Delivered prompt · Clean (default)",
    polished: "Delivered prompt · Polished",
  };

  document.getElementById("lab-output-label").textContent = labels[activeStyle];
  document.getElementById("lab-output-text").innerHTML = outputs[activeStyle];
  document.getElementById("lab-style-note").textContent = STYLE_NOTES[activeStyle];
}

document.querySelectorAll("[data-style]").forEach((btn) => {
  btn.addEventListener("click", () => {
    activeStyle = btn.dataset.style;
    document
      .querySelectorAll("[data-style]")
      .forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    if (document.startViewTransition && !prefersReducedMotion) {
      document.startViewTransition(() => renderLabOutput());
    } else {
      renderLabOutput();
    }
  });
});

document.querySelectorAll(".alias-toggle").forEach((input) => {
  input.addEventListener("change", () => {
    activeAliases[input.dataset.alias] = input.checked;
    renderLabOutput();
  });
});

renderLabOutput();

/* ==========================================================================
   6. Real Surfaces & 48s Demo Switcher
   ========================================================================== */

const SURFACES = {
  demo: {
    title: "Hotkey → speak → clean up → paste in 48 seconds",
    text: "Live dictation, before-and-after cleanup stripping fillers and false starts, and pasting straight into an active prompt.",
    html: `<video controls preload="metadata" poster="assets/demo-poster.jpg" playsinline>
      <source src="assets/earheart-demo.mp4" type="video/mp4">
      Your browser does not support embedded video. <a href="assets/earheart-demo.mp4">Download the demo MP4</a>.
    </video>`,
  },
  overlay: {
    title: "The Quiet Transcription Bar — Dark & Light",
    text: "Pinned low at the bottom edge with a live coral waveform and streaming words. Follows your OS appearance without stealing focus.",
    html: `<div class="overlay-pair">
      <img src="assets/screenshots/overlay-recording.png" alt="Earheart overlay transcribing live in dark appearance">
      <img src="assets/screenshots/overlay-recording-light.png" alt="Earheart overlay transcribing live in light appearance">
      <img src="assets/screenshots/overlay-done.png" alt="Earheart overlay confirming the prompt was pasted">
    </div>`,
  },
  palette: {
    title: "Keyboard Command Palette (Ctrl/Cmd+Shift+K)",
    text: "Search Settings, copy or correct your last transcription, and jump straight to any entry in History without touching the mouse.",
    html: `<img src="assets/screenshots/palette-dark.png" alt="Earheart keyboard command palette">`,
  },
  settings: {
    title: "Settings — engines, dictionary, snippets & history",
    text: "Switch built-in models, connect Ollama or OpenAI-compatible endpoints, manage formatting profiles by app, and review local usage stats.",
    html: `<img src="assets/screenshots/settings.png" alt="Earheart settings window">`,
  },
};

const surfacePanel = document.getElementById("surface-panel");
const surfaceMediaFrame = document.getElementById("surface-media-frame");
const surfaceCaptionTitle = document.getElementById("surface-caption-title");
const surfaceCaptionText = document.getElementById("surface-caption-text");
const surfaceTabs = document.querySelectorAll(".surface-tab");

function selectSurface(tab) {
  const item = SURFACES[tab.dataset.surface];
  surfaceTabs.forEach((t) => {
    const active = t === tab;
    t.setAttribute("aria-selected", String(active));
    t.tabIndex = active ? 0 : -1;
  });
  if (surfacePanel && tab.id) surfacePanel.setAttribute("aria-labelledby", tab.id);
  surfaceMediaFrame.innerHTML = item.html;
  surfaceCaptionTitle.textContent = item.title;
  surfaceCaptionText.textContent = item.text;
}

surfaceTabs.forEach((tab) => tab.addEventListener("click", () => selectSurface(tab)));
bindTablistKeyboard(surfaceTabs, selectSurface);

/* ==========================================================================
   7. Top Navigation Scroll-Spy & Copy Buttons
   ========================================================================== */

const navLinks = document.querySelectorAll(".topnav a[data-nav]");
const sections = Array.from(navLinks)
  .map((a) => document.getElementById(a.dataset.nav))
  .filter(Boolean);

if ("IntersectionObserver" in window && sections.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach((a) => {
            if (a.dataset.nav === id) a.setAttribute("aria-current", "location");
            else a.removeAttribute("aria-current");
          });
        }
      });
    },
    { rootMargin: "-25% 0px -60% 0px", threshold: 0.01 }
  );
  sections.forEach((s) => observer.observe(s));
}

document.querySelectorAll(".copy-btn").forEach((btn) => {
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      const prev = btn.textContent;
      btn.textContent = "Copied";
      setTimeout(() => {
        btn.textContent = prev;
      }, 1600);
    } catch {
      btn.textContent = "Select & copy";
    }
  });
});

/* ==========================================================================
   8. Scroll-Driven Ambient Acoustic Signal Field
   ========================================================================== */

const fieldCanvas = document.getElementById("signal-field");
const fieldCtx = fieldCanvas ? fieldCanvas.getContext("2d") : null;
const pipelineCols = Array.from(document.querySelectorAll(".stage-col"));
const pipelineSection = document.getElementById("pipeline");

let targetScroll = 0;
let smoothScroll = 0;
let fieldTime = 0;
let pointerRatioY = 0.5;
let fieldRaf = null;

function computeScrollProgress() {
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  targetScroll = Math.min(1, Math.max(0, window.scrollY / maxScroll));
  root.style.setProperty("--scroll-progress", targetScroll.toFixed(4));

  if (pipelineSection && pipelineCols.length) {
    const rect = pipelineSection.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const localProgress = Math.min(1, Math.max(0, (vh * 0.78 - rect.top) / (rect.height * 0.85)));
    const activeCount = Math.ceil(localProgress * pipelineCols.length);
    pipelineCols.forEach((col, idx) => col.classList.toggle("is-energized", idx < activeCount));
  }
}

window.addEventListener("scroll", computeScrollProgress, { passive: true });
window.addEventListener("resize", computeScrollProgress, { passive: true });
window.addEventListener(
  "pointermove",
  (e) => {
    pointerRatioY = e.clientY / Math.max(1, window.innerHeight);
  },
  { passive: true }
);

const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (v) => Math.min(1, Math.max(0, v));

function renderSignalField() {
  if (!fieldCanvas || !fieldCtx) return;

  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const w = window.innerWidth;
  const h = window.innerHeight;
  if (fieldCanvas.width !== Math.floor(w * dpr) || fieldCanvas.height !== Math.floor(h * dpr)) {
    fieldCanvas.width = Math.floor(w * dpr);
    fieldCanvas.height = Math.floor(h * dpr);
  }

  smoothScroll += (targetScroll - smoothScroll) * (prefersReducedMotion ? 1 : 0.12);

  fieldCtx.save();
  fieldCtx.scale(dpr, dpr);
  fieldCtx.clearRect(0, 0, w, h);

  const isLight = root.getAttribute("data-theme") === "light";
  const coralRgb = isLight ? [212, 42, 60] : [251, 77, 92];
  const privateRgb = isLight ? [0, 104, 105] : [22, 187, 188];
  const deliveredRgb = isLight ? [4, 120, 87] : [52, 211, 153];

  let rgb;
  if (smoothScroll < 0.48) {
    const t = clamp01(smoothScroll / 0.48);
    rgb = [0, 1, 2].map((i) => Math.round(lerp(coralRgb[i], privateRgb[i], t)));
  } else {
    const t = clamp01((smoothScroll - 0.48) / 0.52);
    rgb = [0, 1, 2].map((i) => Math.round(lerp(privateRgb[i], deliveredRgb[i], t)));
  }

  const quantizeWeight =
    smoothScroll < 0.2
      ? clamp01(smoothScroll / 0.2) * 0.4
      : smoothScroll < 0.48
      ? 1 - Math.abs(smoothScroll - 0.34) / 0.2
      : clamp01(1 - (smoothScroll - 0.48) / 0.2);

  const noiseLevel = 1 - clamp01((smoothScroll - 0.38) / 0.32);
  const baseY = h * lerp(0.54, 0.78, smoothScroll) + (pointerRatioY - 0.5) * (prefersReducedMotion ? 0 : 18);
  const voiceBoost = wb.state === "listening" ? 1.35 : 0.85;

  fieldCtx.beginPath();
  const steps = Math.max(80, Math.floor(w / 10));
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    const x = u * w;
    const envelope = Math.sin(u * Math.PI);
    const rawWave =
      Math.sin(u * 14 + fieldTime * 1.4) * 26 +
      Math.sin(u * 29 - fieldTime * 2.1) * 11 * noiseLevel +
      Math.cos(u * 7 + fieldTime * 0.8) * 14;
    const y = baseY + rawWave * envelope * voiceBoost * (0.45 + 0.55 * noiseLevel);
    if (i === 0) fieldCtx.moveTo(x, y);
    else fieldCtx.lineTo(x, y);
  }
  fieldCtx.strokeStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${isLight ? 0.14 : 0.18})`;
  fieldCtx.lineWidth = 1.5;
  fieldCtx.stroke();

  if (quantizeWeight > 0.04) {
    const bars = Math.floor(w / 22);
    fieldCtx.fillStyle = `rgba(${rgb[0]}, ${rgb[1]}, ${rgb[2]}, ${(isLight ? 0.11 : 0.14) * quantizeWeight})`;
    for (let i = 0; i < bars; i++) {
      const u = i / bars;
      const env = Math.sin(u * Math.PI);
      const amp = Math.abs(Math.sin(u * 18 + fieldTime * 1.6) * Math.cos(u * 9 - fieldTime));
      const bh = Math.max(3, amp * 46 * env * quantizeWeight);
      fieldCtx.fillRect(i * 22 + 8, baseY - bh / 2, 3, bh);
    }
  }

  fieldCtx.restore();

  if (!prefersReducedMotion) {
    fieldTime += 0.016;
    fieldRaf = requestAnimationFrame(renderSignalField);
  }
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden && fieldRaf) {
    cancelAnimationFrame(fieldRaf);
    fieldRaf = null;
  } else if (!document.hidden && !prefersReducedMotion && !fieldRaf) {
    fieldRaf = requestAnimationFrame(renderSignalField);
  }
});

computeScrollProgress();
if (!prefersReducedMotion) {
  fieldRaf = requestAnimationFrame(renderSignalField);
} else {
  renderSignalField();
}
