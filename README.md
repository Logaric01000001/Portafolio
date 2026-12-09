# Logaric — portfolio

A bilingual personal portfolio: a single plain page per language, with my projects and a link to my writing. Static HTML, CSS and ~1 KB of JS; no build step, external fonts, analytics or dependencies.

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
- `docs/style.css`: responsive layout with light and dark themes and visible keyboard focus.
- `docs/assets/`: SVG favicon and a screenshot from Antena.
- `Proyectos/Update/update.py`: original Arch maintenance script, preserved unchanged. It can change mirrors, upgrade packages and remove orphans/cache; inspect it before use. It is not invoked by the website.

Project claims link to public source. Antena's hardware limitations and EM's prototype status are explicit. No private project or personal contact data is included.

The Antena screenshot comes from the public GPL-3.0-or-later project [antena-arch](https://github.com/Logaric01000001/antena-arch); see its license and documentation. No production medical integration, client testimonial or performance benchmark is claimed.
