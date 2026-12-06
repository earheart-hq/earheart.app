# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: developers who work with coding agents.** People prompting Claude Code, Codex, Cursor, or an agent web UI for hours a day — in a terminal, an editor chat pane, or a browser. They already know good prompts are long (context, constraints, what they already tried) and that typing them is the slow part of the loop. Their prompts contain proprietary code, file layouts, architecture, and unshipped work, so on-device processing is a requirement rather than a preference.

**Secondary: keyboard-centric technical users and RSI/motor-relief users.** People dictating into email, issues, notes, and docs who want a single global hotkey that works everywhere with zero cloud dependency.

## Product Purpose

`earheart.app` is the presentation and download website for **Earheart** (`https://github.com/earheart-hq/earheart`) — the open-source, fully local voice input layer for coding agents on Windows, macOS, and Linux.

Press a global hotkey (`Ctrl/Cmd+Shift+Space`), speak your prompt, press again: NVIDIA Parakeet TDT 0.6B v3 transcribes speech in-process faster than realtime on CPU, IBM Granite 4.0 Micro cleans up fillers and false starts in-process, and Earheart pastes the clean prompt straight into whatever app has focus — Claude Code, Codex, Cursor, or any text field — without stealing focus and without audio or prompts ever leaving the machine.

**Success:** Visitors understand the mechanism within seconds, feel how fast and private voice-to-agent prompting is, and download the installer for their OS or explore the GitHub repository.

## Positioning

**Lead claim: Talk to your coding agents, privately.**
- **100% local by default:** NVIDIA Parakeet TDT 0.6B v3 (25 languages) + IBM Granite 4.0 Micro run in-process on your machine. No account, no API key, no telemetry, no audio leaving your computer.
- **Zero integration required:** Global hotkey pastes into whatever window has focus without stealing focus. Works in terminals (Claude Code, Codex CLI), editors (Cursor, VS Code, JetBrains), and web composers.
- **Built for technical speech:** Clean / Verbatim / Polished cleanup styles, custom technical dictionary (plus Starter Packs and Learn from a folder), exact Always Replace aliases (`air heart -> Earheart`), spoken snippets, live streaming transcript, pause/resume, audio ducking, local history, and optional encrypted recordings.
- **Open and modular:** Apache-2.0 open source (`earheart-hq/earheart`). Swap in any OpenAI-compatible STT or cleanup endpoint (Ollama, Groq, OpenAI, or local `earheart-stt`).
- **Cross-platform equal citizen:** Native installers for macOS (Apple Silicon, Apple Developer ID signed & notarized), Windows (installer + portable exe), and Linux (AppImage + `.deb`, X11 and Wayland).

**Not claimed (do not advertise as shipped):** Earheart pastes your prompt so you review and press Enter yourself; it does not auto-submit or speak agent replies back.

## Operating Context

- Deployed as a static site on Cloudflare Pages (`public/` output directory, no build command).
- Must work cleanly on desktop and mobile viewports, and load fast. Motion is on by default for every visitor (owner decision, December 2026); the page's "Pause motion" button stops it.
- Links to `https://github.com/earheart-hq/earheart` and `https://github.com/earheart-hq/earheart/releases/latest` (GitHub marks `v0.62.1` as latest at the time of the December 2026 redesign; the page refreshes version and download links from the Releases API).
