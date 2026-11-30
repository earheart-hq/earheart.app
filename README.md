# earheart.app

The presentation website for [Earheart](https://github.com/earheart-hq/earheart) — fully local voice dictation for coding agents — deployed with Cloudflare Pages.

## Deployment

Cloudflare Pages serves `public/` directly as a static site (no build command, output directory `public`).

## Local preview

```bash
python3 -m http.server 4173 --directory public
```

## Design tooling

This repository includes the [Impeccable](https://impeccable.style/) design skill (`.agents/skills/impeccable`), product truth ([PRODUCT.md](PRODUCT.md)), design tokens ([DESIGN.md](DESIGN.md)), and surface brief (`.impeccable/surfaces/index.md`).
