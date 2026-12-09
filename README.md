# Logaric — portfolio

A bilingual personal portfolio: a single plain page per language, with my projects and a link to my writing. Hand-written HTML, CSS and JS (12.2 KB of JS, 13.3 KB of CSS, 40.8 KB of self-hosted woff2 fonts, unminified); no build step, CDN, analytics or dependencies. The hero is a WebGL lid drawn by hand (`docs/js/lid.js` + `lid-worker.js`) with lite and poster fallbacks.

## Preview

```bash
python -m http.server 8080 --directory docs --bind 127.0.0.1
```

Open `http://127.0.0.1:8080` for English, or `/es/` for Spanish. This command only serves the static portfolio; it does not run the archived utility script.

## GitHub Pages

In repository Settings → Pages, select **Deploy from a branch**, then **main /docs**. A public deployment URL must be verified after Pages finishes; the repository alone does not establish that hosting is live.

## Content

- `docs/index.html`: English portfolio.
- `docs/es/index.html`: Spanish portfolio.
- `docs/style.css`: dark-first tokens (light theme via `prefers-color-scheme`), visible keyboard focus.
- `docs/js/`: `boot.js` (effects level), `core.js`, `scenes.js`, `lid.js` and `lid-worker.js`.
- `docs/fonts/`: Anybody and Fragment Mono subsets (OFL 1.1, licenses included).
- `docs/assets/`: SVG favicon and a screenshot from Antena and the poster SVG of the lid.
- `Proyectos/Update/update.py`: original Arch maintenance script, preserved unchanged. It can change mirrors, upgrade packages and remove orphans/cache; inspect it before use. It is not invoked by the website.

Project claims link to public source. Antena's hardware limitations and EM's prototype status are explicit. No private project or personal contact data is included.

The Antena screenshot comes from the public GPL-3.0-or-later project [antena-arch](https://github.com/Logaric01000001/antena-arch); see its license and documentation. No production medical integration, client testimonial or performance benchmark is claimed.
