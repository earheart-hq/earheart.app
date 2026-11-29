(() => {
  const root = document.querySelector("#experience");
  if (!root) return;
  const scenarios = {
    code: {
      raw: "In the auth middleware, um, retry on a 401. Actually, don’t retry. Just surface the error and add a test.",
      clean:
        "In the auth middleware, don’t retry on a 401. Just surface the error and add a test.",
      app: "Your coding agent",
      context: "auth-service",
      label: "A prompt, ready to review.",
    },
    email: {
      raw: "Hey Alex, um, can you move the review to Thursday? Actually, Friday morning. I’ll send the draft tomorrow.",
      clean:
        "Hey Alex, can you move the review to Friday morning? I’ll send the draft tomorrow.",
      app: "Your email draft",
      context: "To: Alex",
      label: "An email, in your own words.",
    },
    notes: {
      raw: "Okay, notes from the call. Um, Maya owns the prototype. Ship on Tuesday, sorry, Thursday. Check keyboard navigation before release.",
      clean:
        "Notes from the call. Maya owns the prototype. Ship on Thursday. Check keyboard navigation before release.",
      app: "Your notes",
      context: "product-review",
      label: "A thought worth keeping.",
    },
  };
  const $ = (selector) => root.querySelector(selector);
  const result = $("#experience-result");
  const spoken = $("#spoken-text");
  const status = $("#experience-status");
  const play = $("#play-experience");
  const skip = $("#skip-experience");
  const copy = $("#copy-result");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const drafts = new Map();
  let task = "code";
  let style = "clean";
  let phase = "ready";
  let paused = false;
  let word = 0;
  let timer;
  const key = () => `${task}:${style}`;
  const sample = () =>
    style === "clean" ? scenarios[task].clean : scenarios[task].raw;
  const currentDraft = () => drafts.get(key()) ?? sample();
  const isRunning = () => phase === "listening" || phase === "cleaning";

  function sync() {
    root.dataset.state = paused ? "paused" : phase;
    root.dataset.phase = phase;
    const running = isRunning();
    result.readOnly = running;
    copy.disabled = running;
    skip.hidden = !running;
    play.querySelector("span").textContent = paused
      ? "Resume example"
      : running
        ? "Pause example"
        : phase === "complete"
          ? "Play it again"
          : reduced.matches
            ? "Show the handoff"
            : "Play a thought";
    play.classList.toggle("is-playing", running && !paused);
    $("#thought-state").textContent = paused
      ? "Paused"
      : phase === "listening"
        ? "Sample playing"
        : phase === "cleaning"
          ? "Finishing up"
          : "Sample dictation";
    $("#draft-state").textContent = paused
      ? "Paused"
      : phase === "listening"
        ? "A thought is taking shape"
        : phase === "cleaning"
          ? style === "clean"
            ? "Removing the false starts"
            : "Keeping your exact words"
          : drafts.has(key())
            ? "Your edited version"
            : style === "clean"
              ? "Your words, cleaned up"
              : "Original wording";
    for (const step of root.querySelectorAll("[data-step]")) {
      const active = step.dataset.step === phase;
      if (active) step.setAttribute("aria-current", "step");
      else step.removeAttribute("aria-current");
    }
    for (const button of root.querySelectorAll("[data-task]"))
      button.setAttribute("aria-pressed", String(button.dataset.task === task));
    for (const button of root.querySelectorAll("[data-style]"))
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.style === style),
      );
  }

  function cancel() {
    clearTimeout(timer);
    paused = false;
  }
  function showScenario() {
    cancel();
    phase = "ready";
    word = 0;
    spoken.textContent = `“${scenarios[task].raw}”`;
    result.value = currentDraft();
    $("#destination-name").textContent = scenarios[task].app;
    $("#destination-context").textContent = scenarios[task].context;
    $("#draft-label").textContent = scenarios[task].label;
    $("#style-explanation").textContent =
      style === "clean"
        ? "Fewer fillers. Your meaning stays."
        : "Keep the fillers, corrections, and original wording.";
    copy.querySelector("span").textContent = "Copy text";
    status.textContent =
      "Illustrative sample. Play it, or edit the result now. Your edits stay here as you explore.";
    sync();
  }
  function finish() {
    cancel();
    phase = "complete";
    spoken.textContent = `“${scenarios[task].raw}”`;
    result.value = currentDraft();
    status.textContent = drafts.has(key())
      ? "Your edited draft is ready. Copy it when it feels right."
      : "The thought is yours to keep. Try editing the result, or compare Clean with Verbatim.";
    sync();
  }
  function advance() {
    if (paused || !isRunning()) return;
    if (phase === "cleaning") {
      finish();
      return;
    }
    const words = scenarios[task].raw.split(" ");
    word = Math.min(words.length, word + 2);
    spoken.textContent = `“${words.slice(0, word).join(" ")}${word < words.length ? "…" : "”"}`;
    if (word === words.length) {
      phase = "cleaning";
      status.textContent =
        style === "clean"
          ? "The example now removes fillers and the false start."
          : "Verbatim keeps the original wording in this example.";
      sync();
      timer = setTimeout(advance, 700);
    } else timer = setTimeout(advance, 230);
  }
  function pause() {
    if (!isRunning() || paused) return;
    clearTimeout(timer);
    paused = true;
    sync();
    status.textContent =
      "Example paused. Resume when you’re ready, or skip to the result.";
  }
  play.addEventListener("click", () => {
    if (isRunning() && !paused) {
      pause();
      return;
    }
    if (paused) {
      paused = false;
      sync();
      status.textContent = "Example resumed.";
      timer = setTimeout(advance, 230);
      return;
    }
    if (reduced.matches) {
      finish();
      return;
    }
    cancel();
    phase = "listening";
    word = 0;
    result.value = "";
    result.placeholder = "Your draft will arrive here.";
    spoken.textContent = "“…”";
    status.textContent =
      "Playing an illustrative dictation. No microphone is active.";
    sync();
    advance();
  });
  skip.addEventListener("click", finish);
  $("#reset-experience").addEventListener("click", () => {
    drafts.delete(key());
    showScenario();
    status.textContent =
      "This example is reset. Your other drafts are unchanged.";
  });
  for (const button of root.querySelectorAll("[data-task]"))
    button.addEventListener("click", () => {
      if (task === button.dataset.task) return;
      task = button.dataset.task;
      showScenario();
    });
  for (const button of root.querySelectorAll("[data-style]"))
    button.addEventListener("click", () => {
      if (style === button.dataset.style) return;
      style = button.dataset.style;
      showScenario();
    });
  result.addEventListener("input", () => {
    if (result.value === sample()) drafts.delete(key());
    else drafts.set(key(), result.value);
    copy.querySelector("span").textContent = "Copy text";
    sync();
  });
  copy.addEventListener("click", async () => {
    const copiedKey = key();
    const text = result.value;
    try {
      await navigator.clipboard.writeText(text);
      if (copiedKey !== key() || text !== result.value) return;
      copy.querySelector("span").textContent = "Copied";
      status.textContent =
        "Copied to your clipboard. Nothing was sent to another app.";
    } catch {
      if (copiedKey !== key()) return;
      result.focus();
      result.select();
      status.textContent =
        "Clipboard access is unavailable. The text is selected; use your device’s Copy command.";
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) pause();
  });
  if ("IntersectionObserver" in window)
    new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) pause();
      },
      { threshold: 0 },
    ).observe(root);
  reduced.addEventListener("change", () => {
    if (reduced.matches && isRunning()) finish();
    else sync();
  });
  showScenario();
})();
