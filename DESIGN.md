---
name: Earheart Web
description: Acoustic Instrument & Signal Rail — obsidian studio ground, calibrated hairline signal rail, one coral voice, and teal actions.
colors:
  ink: "#090b0c"
  surface: "#121618"
  surface-raised: "#161b1d"
  surface-active: "#1f2629"
  field: "#0e1214"
  fg: "#f9fbfb"
  fg-status: "#d4dbdc"
  fg-dim: "#9ca8ab"
  primary: "#077a70"
  primary-hover: "#05635b"
  primary-text: "#f0fdfa"
  focus: "#65b9b2"
  coral: "#fb4d5c"
  delivered: "#34d399"
  private: "#16bbbc"
  external: "#ea9941"
  ink-light: "#f7f9f9"
  surface-light: "#ffffff"
  surface-raised-light: "#f1f4f4"
  fg-light: "#090b0c"
  fg-dim-light: "#526368"
  primary-light: "#00786f"
  primary-hover-light: "#00625b"
  coral-light: "#d42a3c"
  delivered-light: "#047857"
  private-light: "#006869"
typography:
  display:
    fontFamily: "Bricolage Grotesque, system-ui, sans-serif"
    fontWeight: 700
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
  mono:
    fontFamily: "JetBrains Mono, ui-monospace, monospace"
    fontSize: "13px"
    fontWeight: 500
---

# Design System: Earheart Web (`earheart.app`)

## Visual World: Acoustic Instrument & Signal Rail

`earheart.app` translates Earheart's desktop Quiet Transcription Bar (`#090b0c` Bar Ink, `#fb4d5c` Coral Voice, `#077a70` Teal action) into an interactive web instrument:

- **Calibrated Signal Rail:** Fixed left margin rail on desktop where each section registers as a hairline tick; the active section blooms into a doubled coral emission tick, paired with live local-engine telemetry (`0 KB` outbound, `Parakeet 0.6B`, `Granite 4.0`).
- **Dual-Palette Grammar:** Ships Mist Dark by default and Mist Light via `[data-theme="light"]`, maintaining ≥4.5:1 text contrast across every state (verified via `impeccable detect`).
- **Self-Hosted Variable Fonts:** `Bricolage Grotesque` (display), `Hanken Grotesk` (body), and `JetBrains Mono` (timers, hotkeys, terminal readouts), stored in `public/assets/fonts/`.
- **Strict Restraint:** Zero eyebrow kickers, zero gradient text, zero icon-card grids, zero emoji icons; real product screenshots, a 48-second inline demo video, and an interactive dictation workbench with 60fps Canvas coral waveform and live `Ctrl/Cmd+Shift+Space` trigger.
