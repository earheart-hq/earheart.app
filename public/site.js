const examples = {
  correction: {
    input:
      "“Add a test for the, um, empty cart. Actually, make that the empty checkout state. Keep the public API unchanged.”",
    label: "Clean · default style",
    output:
      "Add a test for the empty checkout state. Keep the public API unchanged.",
    note: "Illustrative input and output. Clean removes fillers and false starts while aiming to preserve your wording. Review the result before submitting.",
  },
  vocabulary: {
    input: "“Use cube control to check the checkout service deployment.”",
    label: "With kubectl in your dictionary",
    output: "Use kubectl to check the checkout service deployment.",
    note: "Illustrative dictionary example. Add exact technical spellings in Settings → Cleanup → Dictionary. The dictionary guides cleanup; always review identifiers in the result.",
  },
  snippet: {
    input: "“Review checklist.”",
    label: "Saved snippet · exact expansion",
    output:
      "Check correctness and edge cases. Keep the public API stable. Run the relevant tests.",
    note: "Illustrative saved snippet. Add your own trigger phrase and text under Settings → Snippets. Snippets expand with cleanup on or off.",
  },
};
for (const button of document.querySelectorAll("[data-example]")) {
  button.addEventListener("click", () => {
    const example = examples[button.dataset.example];
    for (const item of document.querySelectorAll("[data-example]")) {
      item.setAttribute("aria-pressed", String(item === button));
    }
    for (const key of ["input", "label", "output", "note"]) {
      document.querySelector("#demo-" + key).textContent = example[key];
    }
  });
}

const platform = navigator.userAgentData?.platform || navigator.platform;
const mobile =
  /Android|iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (platform === "MacIntel" && navigator.maxTouchPoints > 1);
let detectedOS = "";
if (!mobile) {
  if (/Mac/i.test(platform)) detectedOS = "mac";
  else if (/Win/i.test(platform)) detectedOS = "windows";
  else if (/Linux/i.test(platform)) detectedOS = "linux";
}
for (const key of document.querySelectorAll("[data-mod]")) {
  key.textContent = detectedOS === "mac" ? "Cmd" : "Ctrl";
}

function selectSetupPlatform() {
  const requested = location.hash.slice(1);
  const selected = ["mac", "windows", "linux"].includes(requested)
    ? requested
    : detectedOS;
  for (const section of document.querySelectorAll(".platform-guide")) {
    section.hidden = Boolean(selected) && section.id !== selected;
  }
  for (const link of document.querySelectorAll("[data-os]")) {
    link.setAttribute("aria-current", String(link.dataset.os === selected));
  }
}
selectSetupPlatform();
window.addEventListener("hashchange", selectSetupPlatform);

let currentRelease;
function renderDownloads(release) {
  currentRelease = release;
  for (const link of document.querySelectorAll("[data-download]")) {
    const asset = release.platforms[link.dataset.download];
    if (asset) link.href = asset.url;
  }
  for (const label of document.querySelectorAll("[data-release-label]")) {
    label.textContent = "Release " + release.version;
  }
  const primary = document.querySelector("[data-primary-download]");
  if (primary && detectedOS && release.platforms[detectedOS]) {
    primary.href = release.platforms[detectedOS].url;
    primary.textContent =
      "Download for " + release.platforms[detectedOS].label + " ↓";
    document.querySelector("[data-setup-link]").href = "/setup/#" + detectedOS;
  }
}
document
  .querySelector("[data-primary-download]")
  ?.addEventListener("click", () => {
    if (currentRelease && detectedOS) {
      document.querySelector(".download-message").textContent =
        "After downloading, follow Installation & setup to get your first dictation ready.";
    }
  });

// The checked-in release keeps downloads usable when GitHub is unavailable.
async function loadDownloads() {
  try {
    const response = await fetch("/releases.json");
    if (!response.ok) return;
    renderDownloads(await response.json());
  } catch {
    return;
  }
  try {
    const response = await fetch(
      "https://api.github.com/repos/earheart-hq/earheart/releases/latest",
      {
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!response.ok) return;
    const latest = await response.json();
    const patterns = {
      mac: /^Earheart-[\d.]+-arm64\.dmg$/,
      windows: /^Earheart-Setup-[\d.]+\.exe$/,
      linux: /^Earheart-[\d.]+\.AppImage$/,
      deb: /^earheart_[\d.]+_amd64\.deb$/,
    };
    const updated = {
      version: latest.tag_name.replace(/^v/, ""),
      platforms: {},
    };
    for (const [key, pattern] of Object.entries(patterns)) {
      const asset = latest.assets.find((item) => pattern.test(item.name));
      if (
        !asset ||
        !asset.browser_download_url.startsWith(
          "https://github.com/earheart-hq/earheart/releases/download/",
        )
      )
        return;
      updated.platforms[key] = {
        ...currentRelease.platforms[key],
        url: asset.browser_download_url,
      };
    }
    renderDownloads(updated);
  } catch {
    // Static, versioned installer links remain available.
  }
}
loadDownloads();
