# jonathanmedor.github.io

Personal GitHub Pages website for **Jonathan Médor** ([jonathanmedor.org](https://jonathanmedor.org/)) — CySA+ certified Cybersecurity & Risk Management Specialist, IT Systems & Network Specialist, and GRC Practitioner based in New York, NY.

Built around Jonathan's mindset and operating intangibles, a 13+ year career resume with certifications and education, selected open-source security & GRC repositories, the incubating **[ThoroFair](https://github.com/ThoroFair)** venture umbrella, and a restrained personal vignette.

## Site Sections

- **Hero:** Rule-of-Thirds (`2:1`) editorial introduction, signature quote, quick navigation and profile links, and a studio portrait viewfinder frame with subtle 3D tilt parallax.
- **01 — The Intangibles (`#mindset`):** Five operating principles paired with a 3-column Core Professional Domains strip (Governance, Risk & Compliance; Networking & Infrastructure; Telemetry & Automation).
- **02 — Resume (`#resume`):** Career summary, certifications (**CompTIA CySA+**, **Splunk Core Certified User**), training & education (**Per Scholas**, **Technical Career Institutes**, **College of Westchester**), and an experience progression timeline at **smartTrade Technologies** (2012–2025).
- **03 — Selected Work (`#work`):** Interactive category filters (`All`, `GRC & Audit`, `Telemetry`, `Network & OT`) across five open-source repositories: `grc-access-auditor`, `GRC-NIST-Control-Audit-Framework`, `SIEM-Log-Telemetry-Pipeline`, `Network-Auditor-Toolkit`, and `ICS-SCADA-Defense-In-Depth-Lab`.
- **04 — ThoroFair (`#thorofair`):** Spotlight on the early-stage venture umbrella and GitHub organization.
- **05 — Off the Clock (`#influences`):** Compact 3-column personal vignette (`Light & Sound`, `Making & Curiosity`, `Home Base`).
- **06 — Let's Connect (`#connect`):** Direct links to Email, LinkedIn, GitHub, and ThoroFair.

## Design System & Architecture

- **Zero Dependencies / No Build Step:** Pure semantic HTML5, modern CSS3, and vanilla JavaScript—served directly from GitHub Pages (with `.nojekyll`). Uses `Space Grotesk`, `Instrument Serif`, `Inter`, and `JetBrains Mono` via Google Fonts with clean system fallbacks.
- **Visual Vocabulary:** Minimalist editorial foundation shaped by **circles** (`--radius-circle: 50%` badges, timeline nodes, and circular J Crest branding), **Fibonacci spacing** (`5, 8, 13, 21, 34, 55, 89` px), **Rule-of-Thirds** structural proportions (`2:1` / `1:2` / `1:1:1`) with subtle vertical guides, a **studio portrait viewfinder**, pure **radial-gradient bokeh** orbs, and a subtle **dot-grid** background pattern.
- **Performance & Motion:** Optimized for smooth 60fps+ rendering with zero CSS `filter: blur()` or `backdrop-filter` overhead—using a `contain: strict` ambient layer, compositor-only (`opacity` + `translate3d`) scroll reveals, `requestAnimationFrame`-throttled portrait tilt parallax, `IntersectionObserver` scroll-spy navigation, and full `prefers-reduced-motion` support.
- **Light & Dark Themes:** Warm-stone minimalist light default (`#f6f5f1`) that automatically serves the native deep obsidian dark mode (`#090b10`) when a visitor's OS/browser prefers dark (`prefers-color-scheme: dark`), with a manual toggle persisted in `localStorage` (`jm-theme`). Includes `<meta name="color-scheme" content="light dark">`, `<meta name="darkreader-lock">`, and a defensive Dark Reader fallback for gradient headline text so browser extensions never clash with the native palettes.

## Repository Contents

| File | Purpose |
| --- | --- |
| `index.html` | Semantic single-page layout (Hero, The Intangibles, Resume, Selected Work, ThoroFair, Off the Clock, Connect) |
| `styles.css` | Fibonacci spacing scale, Rule-of-Thirds grids, circular shape tokens, pure radial-gradient bokeh, Resume timeline & certification styles, light/dark theme tokens, and compositor-only scroll reveals |
| `script.js` | Light/dark theme toggle (`prefers-color-scheme` auto-detect + `localStorage` persistence), mobile navigation drawer, `IntersectionObserver` scroll reveals and active nav highlighting, rAF-throttled portrait 3D tilt, and project category filters |
| `assets/portrait.jpg` | Studio portrait featured in the hero viewfinder frame |
| `assets/thorofair-logo.jpg` | ThoroFair logo banner |
| `assets/j-crest.png` | Seamlessly circular-cropped J Crest PNG used as the site favicon, Apple touch icon, and header brand emblem (cache-busted via `?v=2`) |
| `CNAME` | Custom domain configuration (`jonathanmedor.org`) for GitHub Pages |
| `.nojekyll` | Disables Jekyll processing on GitHub Pages for fast static delivery |
| `favicon.svg` | Legacy geometric octagonal `JM` monogram SVG (superseded by `assets/j-crest.png`) |
| `LICENSE` | MIT License |

## Local Preview

Open `index.html` directly in a browser, or run a lightweight local server:

```powershell
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deployment (GitHub Pages)

The site is deployed directly from the `main` branch (`/ (root)`) via GitHub Pages at **`https://jonathanmedor.org/`** (configured via `CNAME` and `.nojekyll`).

To publish changes:

```powershell
git push origin main
```

In GitHub **Settings → Pages**, ensure **Source** remains set to **Deploy from a branch** (`main` / `/ (root)`) with custom domain `jonathanmedor.org`.

## License

MIT License — Copyright (c) 2026 Jonathan Médor. See [LICENSE](LICENSE).
