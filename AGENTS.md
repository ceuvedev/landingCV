# PROJECT KNOWLEDGE BASE

**Generated:** 2026-12-20
**Commit:** f77d091
**Branch:** testing

## OVERVIEW
Static personal CV/portfolio landing page ("Web Landing Curricular"). Vanilla HTML, CSS, and JavaScript; no build step.
Missing personal content is deliberately marked `TODO-CONTENT`.

## STRUCTURE
```
landingCV/
├── index.html    # All six sections (Inicio/Hero, Sobre mí, Habilidades, Idiomas, Proyectos y laboratorio, Trayectoria)
├── style.css     # Responsive theme, CSS variables, light/dark color schemes
└── script.js     # Mobile nav, smooth scroll, active nav highlight, reduced-motion class
```

## WHERE TO LOOK
| Task | Location | Notes |
|------|----------|-------|
| Page structure/content | `index.html` | Every missing content slot is `TODO-CONTENT` |
| Visual design | `style.css` | Theme tokens in `:root` |
| Interactions | `script.js` | Vanilla JS, no dependencies |

## COMMANDS
No package manager, build, lint, or test configuration exists. Open `index.html` directly in a browser.

## NOTES
- Habilidades uses grouped plain-text skill lists and Idiomas shows language + level as text; no bars, stars, or slider controls.
- Keep `TODO-CONTENT` markers until real content replaces them.
