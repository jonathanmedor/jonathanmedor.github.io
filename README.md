# jonathanmedor.github.io

Personal GitHub Pages website for **Jonathan Médor** — IT Systems & Network Specialist, Cybersecurity Analyst, and GRC Practitioner based in New York, NY.

Built around Jonathan's mindset, operating intangibles, selected open-source security & GRC repositories, the incubating **[ThoroFair](https://github.com/ThoroFair)** venture umbrella, and a restrained personal vignette.

## Design System & Architecture

- **Zero Dependencies / No Build Step:** Pure semantic HTML5, modern CSS3, and vanilla JavaScript—ready to serve directly from GitHub Pages.
- **Visual Vocabulary:** Minimalist editorial foundation shaped by **octagons**, **Fibonacci spacing and concentric ring ratios** (`5, 8, 13, 21, 34, 55, 89`), **Rule-of-Thirds** structural proportions (`2:1` / `1:2` / `1:1:1`), soft analogue-inspired **bokeh gradients**, subtle **background patterns**, and kinetic **moving parts** with gentle **motion-blur** reveals (honoring `prefers-reduced-motion`).
- **Dark & Light Themes:** A warm-stone minimalist light default with a Deep obsidian dark mode toggle persisted in `localStorage`.

## Repository Contents

| File | Purpose |
| --- | --- |
| `index.html` | Semantic single-page layout (Hero, Intangibles, Selected Work, ThoroFair, Off the Clock, Connect) |
| `styles.css` | Fibonacci spacing scale, Rule-of-Thirds grids, octagon clip-paths, bokeh gradients, theme tokens |
| `script.js` | Portrait parallax tilt, scroll-reveal motion blur, project filters, theme toggle |
| `assets/portrait.jpg` | Studio portrait featured in the hero viewfinder frame |
| `assets/thorofair-logo.jpg` | ThoroFair logo banner |
| `assets/j-crest.png` | J Crest site favicon and header brand icon |
| `.nojekyll` | Disables Jekyll processing on GitHub Pages for fast static delivery |

## Local Preview

Open `index.html` directly in a browser, or run a lightweight local server:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publishing to GitHub Pages

1. Create a public repository named **`jonathanmedor.github.io`** under `https://github.com/jonathanmedor` (do not initialize with a README or license).
2. Push this repository:
   ```powershell
   git push -u origin main
   ```
3. In GitHub, open **Settings → Pages**, verify **Source** is set to **Deploy from a branch** (`main` / `/ (root)`), and save.
4. Your site will go live at **`https://jonathanmedor.org/`** (configured via `CNAME`).

## License

MIT License — Copyright (c) 2026 Jonathan Médor. See [LICENSE](LICENSE).
