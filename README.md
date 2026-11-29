# earheart.app

Static presentation website for [Earheart](https://github.com/earheart-hq/earheart).

Run `python3 -m http.server 8000 --directory public` to preview. Cloudflare Pages serves `public/` with no build command.

## Downloads

`public/releases.json` contains verified fallback installer links. HTML contains the same links for visitors without JavaScript. On load, the site checks GitHub's latest release API and updates links only when all four supported installer types are present. If the API is unavailable or rate-limited, the bundled version remains usable. Refresh the JSON and HTML fallback links together when updating the bundled release. The separately labeled portable Windows link is pinned.

## Design

Impeccable 4.11.1 lives under `.agents/skills/impeccable`, with its Codex design hook. Product and design context live in PRODUCT.md and DESIGN.md. Run `.agents/skills/impeccable/scripts/impeccable detect public/index.html public/site.css public/setup/index.html` for a design check.

The icon, screenshots, fonts and illustrated film come from the Earheart product repository. Font and media licenses are in `public/assets/`. The interactive examples illustrate behavior and do not run local inference. A real-time recording of default Clean dictation remains a future media asset.

The homepage uses `home.css` for its light editorial art direction while `site.css` supplies shared styling and the dark setup page. The hero combines a generated everyday laptop illustration with the actual Earheart recording overlay; the illustration prompt is retained beside the asset. The replayable workflow is illustrative and requests no microphone permission.

## Interactive homepage

`experience.js` and `experience.css` own the guided Code, Email, and Notes examples. Sample playback is illustrative and never captures audio or runs inference. Visitors can pause, resume, skip, switch Clean/Verbatim, edit drafts, and copy the result. Draft edits remain in memory per workflow/style until reset or page reload; they are never transmitted or persisted. Playback pauses offscreen or when the tab is hidden. Reduced motion presents the completed handoff immediately.
