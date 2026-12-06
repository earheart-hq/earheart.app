# earheart.app

The presentation website for [Earheart](https://github.com/earheart-hq/earheart): talk to any AI tool or app, and it types the cleaned-up text where you need it. Deployed with Cloudflare Pages.

## Deployment

Cloudflare Pages serves `public/` directly as a static site (no build command, output directory `public`).

## Local preview

```bash
python3 -m http.server 4173 --directory public
```

## How the page works

- `public/index.html`, `public/styles.css` and `public/app.js` are the whole site. There is no framework and no build step.
- **The thread.** From 900px up, `app.js` draws one red line through the page. It measures the elements marked `data-a="…"` in the live layout and builds an SVG path through them, then reveals the path as you scroll. Every `data-a` anchor must stay in the markup: a missing one stops the thread from drawing. The path is rebuilt when the page resizes or changes height.
- **Release data.** The three download buttons ship linked to GitHub's `/releases/latest`, the release GitHub flags as Latest. On load, `app.js` asks the GitHub API for the release list, takes the highest version number (not GitHub's "Latest" flag, which follows publish order) and swaps in its direct installer links, version number, release list and the repository's star count. If the request fails, the shipped links and values stand.
- **Motion.** Motion is on by default for every visitor. Pressing "Pause motion" stops everything animated and draws the thread in full.
- Fonts (Archivo, IBM Plex Mono) are self-hosted in `public/assets/fonts/` under the SIL Open Font License.

## Design tooling

This repository includes the [Impeccable](https://impeccable.style/) design skill (`.agents/skills/impeccable`), product truth ([PRODUCT.md](PRODUCT.md)), design tokens ([DESIGN.md](DESIGN.md)), and surface brief (`.impeccable/surfaces/index.md`).
