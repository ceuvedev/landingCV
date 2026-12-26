# cv-landing-refocus - Work Plan

## TL;DR (For humans)

**I treated this as an open-ended refocus and chose best-practice defaults; if you had a specific outcome in mind, say so and I will switch to asking.**

**Who this is for and what changes for them:** Whoever opens the CV landing sees an honest, scannable page: no dead links, skills as plain grouped text instead of visitor-draggable sliders, one real personal-lab entry instead of three empty project cards, and a proper Idiomas section with language + level text. Chanecillo fills the `TODO-CONTENT` slots with real content afterwards.

**What you'll get:** The contact section is gone end-to-end (menu, hero button, styles, script, project notes). Skills become grouped text chips, Proyectos y laboratorio shows one honestly labeled personal-lab card, and Idiomas becomes its own section with two placeholder rows.

**Why this approach:** Progress bars, percentages and sliders add no credibility to a CV and can be edited by any visitor; one honest lab entry reads better than empty placeholder cards; languages need a consistent level scale of their own, not bars; and dead `#contacto` links had to go completely.

**What it will NOT do:** It will not add any replacement contact channel, any slider/bar/percentage, any fabricated project or language level, or any framework/build tooling; real personal data stays marked `TODO-CONTENT`.

**Effort:** Short
**Risk:** Low - single static page, mechanical markup/CSS/JS edits with grep-checkable outcomes; the only risk is a missed stub or broken anchor, caught by the QA assertions.
**Decisions I made for you:** Contacto is removed with no replacement contact channel (you approved this at the gate; a footer email/LinkedIn would be a separate change, say so if you want it); skills become two grouped text lists (no sliders/percentages/bars); Proyectos is retitled "Proyectos y laboratorio" with one placeholder personal-lab card (the only current project per your brief), no link, and a grid that still accepts more cards without CSS changes; Idiomas is a new section between Habilidades and Proyectos using language + level text (CEFR or plain labels, one scale; a group inside Habilidades is the lighter alternative if you prefer); real data stays `TODO-CONTENT`; docs are updated to match. Veto any default here and I will adjust.

Your next move: review this plan and veto any default you dislike; execution runs in a separate worker session with `$ulw-execute cv-landing-refocus` (I do not implement it here). The high-accuracy review runs automatically before handoff because the refocus was open-ended. Full execution detail follows below.

---

> TL;DR (machine): Short / Low - remove all contact artifacts, replace skill sliders with grouped text chips, refocus Proyectos to one personal-lab entry, add Idiomas section (language + level text), sync AGENTS.md; placeholders remain TODO-CONTENT.

## Scope

### Affected user and ideal state

**Affected user:** Recruiters, hiring managers and professional contacts scanning the CV landing to understand in seconds who Chanecillo is, what they can do, and what evidence backs it. Secondary affected user: Chanecillo, who maintains the static HTML/CSS/JS and fills the `TODO-CONTENT` slots over time.

| Row | Statement | Reason |
| --- | --- | --- |
| IS-1 | A visitor never encounters a dead link: every nav item and hero CTA lands on a real section. | Broken `#contacto` anchors make the page feel unfinished and erode trust. |
| IS-2 | Skills read as grouped, scannable text (category headings plus skill names), with no sliders, bars, stars, or percentages. | Self-assigned percentages are meaningless, sliders let visitors edit the author's own rating, and grouped text is what CV readers scan. |
| IS-3 | Proyectos presents one honest personal-server-lab entry clearly framed as a lab, with no empty placeholder cards and no dead "Ver proyecto" link. | One real, honestly labeled item beats three fabricated ones; a home lab is valid practical evidence when labeled as such. |
| IS-4 | Languages appear in a dedicated "Idiomas" section reachable from the nav, each showing language + level text (one consistent scale such as CEFR or plain labels). | Languages need a recognized level system, distinct from technical skill lists; standard CV practice. |
| IS-5 | Zero contact residue remains anywhere: no Contacto nav link, no hero CTA, no orphan contact CSS, no dead form handler, no stale AGENTS.md mention. | The user explicitly asked to remove the section; leftover code and docs mislead maintainers. |
| IS-6 | Existing interactions keep working with the new structure: mobile menu toggle, smooth scroll, active-nav highlight, reduced-motion support, and light/dark tokens. | Restructuring sections must not regress navigation behavior. |
| IS-7 | Chanecillo can fill every content slot by replacing only `TODO-CONTENT` markers in semantic markup whose CSS already exists, and AGENTS.md describes the real structure. | The page stays easy to fill and maintain; docs stay true. |

| Gap | Current state vs ideal state | Reason | Closed by |
| --- | --- | --- | --- |
| GAP-1 | `index.html:28` nav "Contacto" and `index.html:42` hero CTA both target `#contacto`, but no section with that id exists in `<main>`. `style.css:590-726` and `style.css:791-799` hold orphan contact styles. `script.js:15,147-163` registers `setupContactForm()` which matches nothing. `AGENTS.md:14,16,30` still describes contact/sliders. | Dead anchors look broken; orphan CSS/JS adds maintenance noise; stale docs mislead. | Todos 1, 2, 3, 4 |
| GAP-2 | `index.html:67-119` has four `.skill-entry` blocks with `input[type=range]`, `TODO-CONTENT` percentage, and `.skill-bar/.skill-fill`. `script.js:131-145` updates the bar only when a visitor drags a slider, and `style.css:404-409` starts fill at `width: 0%`. `style.css:346-416` styles sliders/bars. | Visitors cannot meaningfully "set" the author's skills; percentages are unverifiable; initial state looks empty. | Todos 1, 2, 3 |
| GAP-3 | `index.html:123-167` has three placeholder `.proyecto-card` entries, all `TODO-CONTENT`, each with `<a href="#" class="proyecto-link">Ver proyecto</a>`. `style.css:425-431` uses `auto-fit minmax(300px, 1fr)` with a 1400px max so a single card stretched wide would look empty. | User's brief states they have no projects as such, only a personal server lab; empty cards and dead links hurt credibility. | Todos 2, 3 |
| GAP-4 | No language content exists anywhere (no matches for `idioma|idiomas|lengua|language|CEFR` in HTML/CSS/JS/MD); nav at `index.html:22-29` has no Idiomas entry. | User asked how to display linguistic skills. | Todos 2, 3 |
| GAP-5 | `AGENTS.md:13-22` documents six sections including Contacto, plus skill sliders and contact form; `AGENTS.md:30-31` notes contact form and placeholder links. | Docs would describe a site that no longer exists. | Todo 4 |
| GAP-6 | `script.js:84-129` (active nav) and `script.js:56-82` (smooth scroll) depend on nav `href` matching `section[id]`; `style.css:764` caps the mobile nav at `max-height: 26rem` for six items. | Adding/removing sections could leave mismatched anchors or a clipped mobile menu. | Todo 3 (+ QA in Todo 2; F3/F4) |

### Must have

- All contact artifacts removed from `index.html`, `style.css`, `script.js`, `AGENTS.md`; no dead anchors or dead handlers. Zero replacement contact channel is the owner-approved default (confirmed at the approval gate).
- Skills rendered as grouped text chips/lists with no sliders, percentages, bars, stars; two placeholder groups with `TODO-CONTENT` heading and three `TODO-CONTENT` items each; `.habilidades-grid` stays `repeat(auto-fit, minmax(250px, 1fr))` so both groups sit side by side on desktop and stack on narrow screens.
- Proyectos section retitled "Proyectos y laboratorio" (id stays `#proyectos`, nav label "Proyectos"), containing one placeholder `article.proyecto-card` with static context label "Laboratorio personal" and `TODO-CONTENT` content slots; no `href="#"` and no "Ver proyecto" link. The one-entry inventory comes from the user's brief (no projects as such, only a personal server lab), not an invented assumption. Layout stays multi-card capable: `.proyectos-grid` uses `repeat(auto-fit, minmax(300px, 1fr))` with `max-width: 720px; margin: 0 auto`, so a single card renders bounded/centered and more real cards need no CSS change.
- New `section#idiomas` placed between `#habilidades` and `#proyectos`, nav link "Idiomas" after "Habilidades", two `li.idioma-item` rows with `.idioma-nombre` and `.idioma-nivel` set to `TODO-CONTENT`, HTML comment telling future editors to use one consistent scale (CEFR A1-C2 or equivalent plain labels). A lighter "Idiomas group inside Habilidades" alternative is recorded in the TL;DR as vetoable; the dedicated section is the adopted default.
- Hero keeps only the primary CTA "Ver proyectos" pointing to `#proyectos`, and the now-unused `.hero-cta .btn-secondary` rules are deleted.
- `script.js` keeps mobile nav, smooth scroll, active-nav highlight and reduced-motion class intact; `node --check script.js` exits 0.
- Styles complete for every new class (skill groups, bounded multi-card-capable lab grid, proyecto-contexto, Idiomas list + 480px stacking) using existing CSS variables/tokens only; pre-existing unpainted `.proyecto-thumbnail-icon` stays as-is (not a regression).
- `AGENTS.md` structure and notes match the final page.
- Every real personal datum remains `TODO-CONTENT`; no fabricated content.

### Must NOT have (guardrails, anti-slop, scope boundaries)

- No new contact section, contact form, email/LinkedIn links, or replacement contact channel anywhere (the user explicitly approved the zero-contact default at the gate; adding a footer contact later is a separate change).
- No progress bars, stars, percentages, or sliders for skills or languages.
- No fabricated projects, metrics, skill names, or language levels; placeholders stay `TODO-CONTENT`.
- No framework, build tooling, package manager, test framework, external fonts, or JS dependencies.
- No redesign of Hero visual layout, Sobre mí, Trayectoria, footer, or color tokens beyond edits strictly needed to remove contact references (deleting the now-unused `.hero-cta .btn-secondary` rules) and keep anchors consistent.
- No `href="#"` links anywhere in `index.html`.
- No stale mentions of Contacto/sliders/contact form in product files or `AGENTS.md`.
- No hosting/deployment setup, analytics, real personal data, or GDPR/WCAG compliance audit in this structural pass.

## Verification strategy

> Zero human intervention - all verification is agent-executed.
- Test decision: none (no test framework exists; `AGENTS.md:27`: no package manager, build, lint, or test configuration). Agent-executed QA is still required in every todo: `node --check script.js`, grep assertions against the final files, structural reads, and browser-based responsive/navigation checks when the worker has browser tooling available.
- Evidence: `.omo/evidence/task-<N>-cv-landing-refocus.md` (repo has no ulw-loop attempt directory, so use the `.omo/evidence/` fallback). Each evidence file records the exact commands run and their output plus a one-line PASS/FAIL verdict.
- Browser QA (if available): open `index.html` at desktop 1280px and mobile 375px; verify menu, smooth scroll to `#idiomas`, active-nav highlight on scroll, mobile menu not clipped, hero shows one CTA; record observations + screenshot paths in the evidence file. If browser tooling is unavailable, record that fact and fall back to static assertions (link/id cross-check script run from shell).

## Execution strategy

### Parallel execution waves

> Two todos share a wave unless one reads what the other produces or both write the same file, generated artifact, schema, port or branch; shared setup is ONE todo the others depend on; every edge names its reason.

- **Wave 1 (parallel, disjoint files):** Todo 1 (`script.js`), Todo 2 (`style.css`), Todo 3 (`index.html`).
- **Wave 2:** Todo 4 (`AGENTS.md`) - depends on Todos 1-3 because it documents their final section list and interactions.

### Dependency matrix

| Todo | Writes (files, shared state) | Depends on (reason) | Blocks |
| --- | --- | --- | --- |
| 1 | `script.js` | none | 4 (docs describe final interactions), F1-F4 |
| 2 | `style.css` | none | 4 (docs reflect final UI structure), F1-F4 |
| 3 | `index.html` | none | 4 (docs list final sections/classes), F1-F4 |
| 4 | `AGENTS.md` | 1, 2, 3 (must describe their final content) | F1-F4 |

## Todos

> Implementation + Test = ONE todo. Never separate.
- [x] 1. script.js: remove slider and contact handlers while preserving navigation
  What to do / Must NOT do:
  - In `init()` remove the calls `setupSkillSliders();` (`script.js:14`) and `setupContactForm();` (`script.js:15`). Keep the calls to `setupMobileNav()`, `setupSmoothScroll()`, `setupActiveNavHighlight()`, `setupReducedMotionClass()`.
  - Delete the entire `function setupSkillSliders() { ... }` block (`script.js:131-145`) and the entire `function setupContactForm() { ... }` block (`script.js:147-163`).
  - Keep `setupMobileNav()`, `setupSmoothScroll()`, `setupActiveNavHighlight()`, `setupReducedMotionClass()` byte-for-byte unchanged, including the `if (!href || href === '#') { event.preventDefault(); return; }` guard in `setupSmoothScroll()`.
  - Must NOT add any new function, dependency, event listener, or feature; must NOT edit any other file.
  Closes: GAP-1, GAP-2
  Parallelization: Wave 1 | Blocked by: none | Blocks: 4, F1-F4
  References (executor has NO interview context - be exhaustive): `script.js:1-17` (IIFE + `init`), `script.js:20-54` (`setupMobileNav`), `script.js:56-82` (`setupSmoothScroll`), `script.js:84-129` (`setupActiveNavHighlight`), `script.js:131-145` (`setupSkillSliders` to delete), `script.js:147-163` (`setupContactForm` to delete), `script.js:165-177` (`setupReducedMotionClass` to keep). Old slider markup is at `index.html:67-119`; contact form styles are at `style.css:651-726`.
  Acceptance criteria (agent-executable):
  - `node --check script.js` exits 0.
  - `! grep -nE 'setupSkillSliders|setupContactForm|skill-slider|contacto-form' script.js` (no matches).
  - `test "$(grep -c '^  function setup' script.js)" -eq 4` and those four names are `setupMobileNav`, `setupSmoothScroll`, `setupActiveNavHighlight`, `setupReducedMotionClass`.
  - `test "$(grep -cE '^    setup[A-Za-z]+\\(\\);$' script.js)" -eq 4`.
  - QA scenarios (name the exact tool + invocation; time and failures driven through a fake clock or an injected fault, never a real wait or outage): happy: run `node --check script.js` plus the grep assertions above and save outputs to `.omo/evidence/task-1-cv-landing-refocus.md`. failure: grep for each deleted identifier (`grep -n 'setupSkillSliders' script.js`, `grep -n 'setupContactForm' script.js`, `grep -n 'skill-slider' script.js`) must each exit 1; if any exits 0 or `node --check` fails, do not mark done and fix first.
  Commit: N | refactor(script): drop slider and contact handlers
  Recommended task executor category: quick - mechanical deletion of two functions and their init calls with grep-checkable result.

- [x] 2. style.css: remove contact, hero-secondary and slider styles, add skill-group, bounded lab grid and Idiomas styles
  What to do / Must NOT do:
  - Delete the whole contact block from `/* --- Contacto section --- */` through `.form-status { ... }` (`style.css:590-726`).
  - Inside `@media (max-width: 480px)`, delete `.contacto-item { ... }` and `.contacto-form { ... }` (`style.css:791-799`). Keep the hero rules there.
  - Delete the hero secondary-button rules `.hero-cta .btn-secondary`, `.hero-cta .btn-secondary:hover`, `.hero-cta .btn-secondary:focus-visible` (`style.css:279-291`) because the secondary Contacto CTA is removed in Todo 3.
  - Delete `.skill-entry`, `.skill-name`, `.skill-control`, `.skill-slider`, `.skill-percentage`, `.skill-bar`, `.skill-fill` rules (`style.css:360-409`) and the `@media (prefers-reduced-motion: reduce)` block targeting `.skill-fill` (`style.css:411-416`). Keep `.habilidades-section`, `.habilidades-grid` (`repeat(auto-fit, minmax(250px, 1fr))` stays unchanged so the two groups sit side by side on desktop and stack on narrow screens), and the global reduced-motion block at `style.css:802-811`.
  - Keep `.habilidad-grupo` styling within the existing tokens; add these exact rules after `.habilidades-grid`:
    ```css
    .habilidad-grupo {
      background: var(--color-superficie);
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius-lg);
      padding: var(--espacio-2);
    }

    .habilidad-grupo-titulo {
      font-size: 1rem;
      color: var(--color-acento);
      margin-bottom: var(--espacio-1);
    }

    .habilidad-lista {
      list-style: none;
      display: flex;
      flex-wrap: wrap;
      gap: var(--espacio-1);
    }

    .habilidad-item {
      padding: 4px 10px;
      background: var(--color-acento-suave);
      border-radius: var(--border-radius);
      font-size: 0.875rem;
    }
    ```
  - Projects: replace the `.proyectos-grid` layout (`style.css:425-431`) with a bounded layout that stays multi-card capable:
    ```css
    .proyectos-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: var(--espacio-3);
      max-width: 720px;
      margin: 0 auto;
    }
    ```
    With one card the empty tracks collapse so it fills the centered 720px cap; a second real project later lands beside it without CSS changes. Remove the `.proyecto-link` and `.proyecto-link:hover, .proyecto-link:focus-visible` rules (`style.css:494-509`). Add after `.proyecto-title`:
    ```css
    .proyecto-contexto {
      font-size: 0.75rem;
      font-weight: 600;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--color-acento);
      margin-bottom: var(--espacio-1);
    }
    ```
  - Add an Idiomas block after the Habilidades block (before the Proyectos block):
    ```css
    /* --- Idiomas section --- */
    .idiomas-section {
      max-width: 1200px;
      margin: 0 auto;
      padding: var(--espacio-4) var(--espacio-base);
    }

    .idiomas-list {
      list-style: none;
      max-width: 600px;
      margin: 0 auto;
      display: grid;
      gap: var(--espacio-1);
    }

    .idioma-item {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      gap: var(--espacio-base);
      padding: var(--espacio-base) var(--espacio-2);
      background: var(--color-superficie);
      border: 1px solid var(--color-border);
      border-radius: var(--border-radius);
    }

    .idioma-nombre {
      font-weight: 500;
    }

    .idioma-nivel {
      color: var(--color-texto-claro);
      font-size: 0.9rem;
    }
    ```
  - In `@media (max-width: 480px)` add:
    ```css
    .idioma-item {
      flex-direction: column;
      align-items: flex-start;
      gap: 0.25rem;
    }
    ```
  - Must NOT touch `:root` tokens, dark-mode variables, header/nav, hero layout (only the `.hero-cta .btn-secondary` rules above), Sobre mí, Trayectoria, footer, or the global reduced-motion block; must NOT add new tokens, external fonts, frames, or animations. Leave `.proyecto-thumbnail-icon` unstyled (pre-existing, no rule exists today).
  Closes: GAP-1, GAP-2, GAP-3, GAP-4
  Parallelization: Wave 1 | Blocked by: none | Blocks: 4, F1-F4
  References (executor has NO interview context - be exhaustive): `style.css:7-65` tokens/dark mode (read-only), `style.css:279-291` `.btn-secondary` rules to delete, `style.css:346-416` Habilidades block, `style.css:418-509` Proyectos block, `style.css:590-726` Contacto block to delete, `style.css:739-779` responsive nav, `style.css:781-800` 480px media block, `style.css:802-811` global reduced motion. Markup contract produced by Todo 3: `.habilidades-grid > .habilidad-grupo > .habilidad-grupo-titulo + .habilidad-lista > .habilidad-item`; `section.idiomas-section > .section-header + ul.idiomas-list > li.idioma-item > span.idioma-nombre + span.idioma-nivel`; `.proyectos-grid > article.proyecto-card` with `.proyecto-contexto`, `.proyecto-title`, `.proyecto-description`, `.proyecto-tags` (no link).
  Acceptance criteria (agent-executable):
  - `! grep -niE 'contacto|skill-(entry|name|control|slider|percentage|bar|fill)|proyecto-link|btn-secondary' style.css` (no matches; the word "contacto" case-insensitively must appear nowhere, including the `/* --- Contacto section --- */` comment).
  - `grep -q '^\.habilidad-grupo {' style.css`, `grep -q '^\.habilidad-grupo-titulo {' style.css`, `grep -q '^\.habilidad-lista {' style.css`, `grep -q '^\.habilidad-item {' style.css`.
  - `grep -q '^\.idiomas-section {' style.css`, `grep -q '^\.idiomas-list {' style.css`, `grep -q '^\.idioma-item {' style.css`, `grep -q '^\.idioma-nombre {' style.css`, `grep -q '^\.idioma-nivel {' style.css`.
  - `grep -q '^\.proyecto-contexto {' style.css`; the `.proyectos-grid` block contains `repeat(auto-fit, minmax(300px, 1fr))`, `max-width: 720px`, and `margin: 0 auto` (manual structural read if grep is awkward).
  - Existing token definitions unchanged: `git diff -- style.css` shows no edits inside `:root` or `@media (prefers-color-scheme: dark)`.
  - QA scenarios: happy: run the grep assertions and `git diff --stat -- style.css`, save outputs to `.omo/evidence/task-2-cv-landing-refocus.md`; failure: after edits, `grep -niE 'contacto|skill-|proyecto-link|btn-secondary' style.css` must exit 1 and if it matches any removed class/selector, fix before marking done. Visual happy/failure check when browser tooling exists: at 1280px the two skill groups sit side by side as bordered chip groups, the lab card is centered at max 720px, Idiomas list shows two rows; at 375px the skill groups and idioma rows stack and nothing overflows horizontally (record screenshot paths).
  Commit: N | style(ui): replace sliders/contact styles with grouped skills, bounded lab grid and languages
  Recommended task executor category: visual-engineering - cohesive CSS cleanup and new component styling with responsive checks.

- [x] 3. index.html: remove contact anchors, group skills as text, refocus projects to one lab entry, add Idiomas section
  What to do / Must NOT do:
  - Nav (`index.html:22-29`): delete the Contacto `<li>`. Insert `<li><a href="#idiomas" class="nav-link">Idiomas</a></li>` between the Habilidades and Proyectos items. Final nav order: Inicio, Sobre mí, Habilidades, Idiomas, Proyectos, Trayectoria; existing `active` class stays on Inicio only.
  - Hero CTA (`index.html:40-43`): keep only `<a href="#proyectos" class="btn btn-primary">Ver proyectos</a>`; delete the secondary Contacto anchor.
  - Habilidades (`index.html:63-120`): keep `<section id="habilidades" class="habilidades-section" aria-label="Habilidades">` and its `.section-header` (`<h2>Habilidades</h2>`). Replace the four `.skill-entry` blocks with exactly this grouped markup (two groups, three items each):
    ```html
      <div class="habilidades-grid">
        <div class="habilidad-grupo">
          <h3 class="habilidad-grupo-titulo">TODO-CONTENT</h3>
          <ul class="habilidad-lista">
            <li class="habilidad-item">TODO-CONTENT</li>
            <li class="habilidad-item">TODO-CONTENT</li>
            <li class="habilidad-item">TODO-CONTENT</li>
          </ul>
        </div>

        <div class="habilidad-grupo">
          <h3 class="habilidad-grupo-titulo">TODO-CONTENT</h3>
          <ul class="habilidad-lista">
            <li class="habilidad-item">TODO-CONTENT</li>
            <li class="habilidad-item">TODO-CONTENT</li>
            <li class="habilidad-item">TODO-CONTENT</li>
          </ul>
        </div>
      </div>
    ```
  - Add a new Idiomas section immediately after the closing `</section>` of `#habilidades` and before the Proyectos comment (`index.html:122`), with this exact markup:
    ```html
    <!-- Section: Idiomas -->
    <section id="idiomas" class="idiomas-section" aria-label="Idiomas">
      <div class="section-header">
        <h2>Idiomas</h2>
      </div>
      <!-- Rellenar con idioma y nivel; usar una sola escala (CEFR A1-C2 o etiqueta equivalente). -->
      <ul class="idiomas-list">
        <li class="idioma-item">
          <span class="idioma-nombre">TODO-CONTENT</span>
          <span class="idioma-nivel">TODO-CONTENT</span>
        </li>
        <li class="idioma-item">
          <span class="idioma-nombre">TODO-CONTENT</span>
          <span class="idioma-nivel">TODO-CONTENT</span>
        </li>
      </ul>
    </section>
    ```
  - Proyectos (`index.html:122-167`): keep `<section id="proyectos" class="proyectos-section">`, change its `aria-label` from `"Proyectos"` to `"Proyectos y laboratorio"`, change its header to `<h2>Proyectos y laboratorio</h2>`, and replace the three `article.proyecto-card` entries with one placeholder card (the current real inventory is only the personal server lab; the CSS grid stays multi-card capable for future entries):
    ```html
        <article class="proyecto-card">
          <div class="proyecto-thumbnail">
            <span class="proyecto-thumbnail-icon">TODO-CONTENT</span>
          </div>
          <div class="proyecto-info">
            <p class="proyecto-contexto">Laboratorio personal</p>
            <h3 class="proyecto-title">TODO-CONTENT</h3>
            <p class="proyecto-description">TODO-CONTENT</p>
            <p class="proyecto-tags">TODO-CONTENT</p>
          </div>
        </article>
    ```
    No `Ver proyecto` anchor and no `href="#"` anywhere.
  - Leave Hero, Sobre mí, Trayectoria, skip link, footer, script tag, and all other TODO-CONTENT slots untouched. Do not invent personal content; only the static labels above are new text.
  Closes: GAP-1, GAP-2, GAP-3, GAP-4, GAP-6
  Parallelization: Wave 1 | Blocked by: none | Blocks: 4, F1-F4
  References (executor has NO interview context - be exhaustive): `index.html:14-32` header/nav, `index.html:36-45` hero, `index.html:48-60` Sobre mí (read-only), `index.html:63-120` Habilidades to replace, `index.html:123-167` Proyectos to refocus, `index.html:170-208` Trayectoria (read-only), `index.html:213-220` footer/script (read-only). Styling contract from Todo 2 uses the exact classes `.habilidad-grupo`, `.habilidad-grupo-titulo`, `.habilidad-lista`, `.habilidad-item`, `.idiomas-section`, `.idiomas-list`, `.idioma-item`, `.idioma-nombre`, `.idioma-nivel`, `.proyecto-contexto`; existing `.habilidades-grid`, `.proyectos-grid`, `.proyecto-card`, `.proyecto-thumbnail`, `.proyecto-info`, `.proyecto-title`, `.proyecto-description`, `.proyecto-tags` stay.
  Acceptance criteria (agent-executable):
  - `! grep -nE 'contacto|Contacto' index.html` (no matches).
  - `! grep -nE 'type="range"|skill-|href="#"|proyecto-link' index.html` (no matches).
  - `test "$(grep -c 'class="habilidad-grupo"' index.html)" -eq 2`; `test "$(grep -c 'class="habilidad-item"' index.html)" -eq 6`.
  - `test "$(grep -c '<section id="idiomas"' index.html)" -eq 1`; `test "$(grep -c 'href="#idiomas"' index.html)" -eq 1`.
  - `test "$(grep -c 'class="proyecto-card"' index.html)" -eq 1`; `grep -q 'Proyectos y laboratorio' index.html`; `grep -q 'Laboratorio personal' index.html`.
  - `test "$(grep -c 'class="nav-link' index.html)" -eq 6` (counts both plain `nav-link` and the active `nav-link active`; six nav items remain after Contacto out / Idiomas in, so the unchanged `max-height: 26rem` mobile cap carries the same risk as before; static fallback for GAP-6 when browser tooling is absent).
  - Heading outline: `test "$(grep -c '<h1' index.html)" -eq 1`; `test "$(grep -c '<h2' index.html)" -eq 5`; `test "$(grep -c '<h3' index.html)" -eq 6` (2 skill groups + 1 project title + 3 timeline roles). No heading level is skipped.
  - Anchor integrity check: run this exact one-liner and require `ANCHORS_OK`:
    `for t in $(grep -o 'href="#[^"]*"' index.html | sed 's/href="#//;s/"//' | sort -u); do grep -q "id=\"$t\"" index.html || { echo "MISSING $t"; exit 1; }; done && echo ANCHORS_OK`
    Expected unique targets: `main-content`, `inicio`, `sobre-mi`, `habilidades`, `idiomas`, `proyectos`, `trayectoria`. No dangling anchor.
  - Section order check: line numbers of `id="inicio"`, `id="sobre-mi"`, `id="habilidades"`, `id="idiomas"`, `id="proyectos"`, `id="trayectoria"` are strictly increasing.
  - QA scenarios: happy: run the grep/count/anchor checks and save outputs to `.omo/evidence/task-3-cv-landing-refocus.md`; failure: any grep for removed patterns that matches, any count mismatch (including nav links not 6), any heading-level mismatch, or any `MISSING <target>` from the anchor one-liner fails the todo. Browser happy/failure check when tooling exists: at 1280px hero has exactly one CTA, nav has six items, clicking "Idiomas" scrolls to the section and the link becomes active; at 375px open the mobile menu and confirm all six links are visible and clickable without clipping, closing on tap (record screenshot paths). If the menu clips or an anchor does nothing, fix before marking done.
  Commit: N | feat(content): refocus sections without contact, sliders or placeholder projects
  Recommended task executor category: visual-engineering - semantic HTML restructure spanning several sections with nav/hero updates.

- [x] 4. AGENTS.md: sync project knowledge base with refocused sections and interactions
  What to do / Must NOT do:
  - Update `AGENTS.md:14` to: `├── index.html    # All six sections (Inicio/Hero, Sobre mí, Habilidades, Idiomas, Proyectos y laboratorio, Trayectoria)`
  - Update `AGENTS.md:16` to: `└── script.js     # Mobile nav, smooth scroll, active nav highlight, reduced-motion class`
  - In NOTES (`AGENTS.md:29-32`): delete the contact form bullet (`:30`) and the placeholder links bullet (`:31`). Keep the `TODO-CONTENT` bullet and add one bullet above it: `- Habilidades uses grouped plain-text skill lists and Idiomas shows language + level as text; no bars, stars, or slider controls.`
  - Keep `OVERVIEW`, `WHERE TO LOOK`, `COMMANDS`, and the header metadata (Generated/Commit/Branch) unchanged. Must NOT mention real personal content or alter files other than `AGENTS.md`.
  Closes: GAP-5
  Parallelization: Wave 2 | Blocked by: 1, 2, 3 (must describe their final result) | Blocks: F1-F4
  References (executor has NO interview context - be exhaustive): `AGENTS.md:1-32` full current content; final structure contract from Todos 1-3 (sections order Inicio, Sobre mí, Habilidades, Idiomas, Proyectos y laboratorio, Trayectoria; script keeps mobile nav, smooth scroll, active nav, reduced-motion class).
  Acceptance criteria (agent-executable):
  - `! grep -nE 'Contacto|contact form|contacto|sliders|placeholder links' AGENTS.md` (no matches).
  - `grep -q 'Idiomas' AGENTS.md`; `grep -q 'Proyectos y laboratorio' AGENTS.md`; `grep -q 'reduced-motion class' AGENTS.md`.
  - `grep -q 'Keep \`TODO-CONTENT\` markers' AGENTS.md` (existing note preserved).
  - `git diff -- AGENTS.md` touches only the STRUCTURE comments and NOTES bullets.
  - QA scenarios: happy: run the grep checks and save `git diff -- AGENTS.md` output to `.omo/evidence/task-4-cv-landing-refocus.md`; failure: if any stale contact/slider/placeholder-links mention remains or the TODO-CONTENT note is missing, fail and fix.
  Commit: N | docs(agents): sync structure with refocused CV landing
  Recommended task executor category: writing - documentation update in a single Markdown file.

## Final verification wave

> Runs in parallel after ALL todos. ALL must APPROVE. Surface results and wait for the user's explicit okay before declaring complete.
- [x] F1. Plan compliance audit
- [x] F2. Code quality review
- [x] F3. Real manual QA
- [x] F4. Ideal-state fidelity

## Commit strategy

No commits: every todo carries `Commit: N`. Execution leaves changes uncommitted in the working tree for user review; no instruction file authorizes agent commits. Before finishing, report `git status --short` and `git diff --stat`.

## Success criteria

> One row per IS row. The plan is complete only when every IS row has a delivering todo and a proving QA scenario; F4 checks the delivered behavior against these rows 1:1, and a shortfall becomes new `- [ ] N.` rows, never a note.

| IS | Delivering todo(s) | Proving QA scenario | Evidence |
| --- | --- | --- | --- |
| IS-1 | 3 (nav/hero anchors), 1 (no dead form handler) | Todo 3 anchor integrity check + browser click-through of all nav links and hero CTA; Todo 1 grep proof no dead `setupContactForm` | `.omo/evidence/task-3-cv-landing-refocus.md`, `.omo/evidence/task-1-cv-landing-refocus.md` |
| IS-2 | 2 (chip styles), 3 (grouped skill markup), 1 (slider JS removed) | Todo 3 count assertions (2 groups, 6 items) + Todo 2 grep proving no slider/bar/percentage selectors + visual check at 1280px | `.omo/evidence/task-2-cv-landing-refocus.md`, `.omo/evidence/task-3-cv-landing-refocus.md` |
| IS-3 | 2 (bounded multi-card-capable lab grid + contexto style), 3 (one lab card markup) | Todo 3 asserts exactly one `.proyecto-card`, no `href="#"`, heading and "Laboratorio personal" present; Todo 2 visual check bounded centered card | `.omo/evidence/task-3-cv-landing-refocus.md`, `.omo/evidence/task-2-cv-landing-refocus.md` |
| IS-4 | 2 (Idiomas styles), 3 (Idiomas section + nav link) | Todo 3 section-order + nav-link assertions; browser click "Idiomas" scroll and active highlight; mobile 375px row stacking in Todo 2 QA | `.omo/evidence/task-3-cv-landing-refocus.md`, `.omo/evidence/task-2-cv-landing-refocus.md` |
| IS-5 | 1, 2, 3, 4 (all contact artifacts removed incl. docs) | Grep assertions in Todos 1-4 for `contacto|Contacto|contact form|contacto-form` across all four files | `.omo/evidence/task-1-cv-landing-refocus.md` through `task-4-cv-landing-refocus.md` |
| IS-6 | 1 (JS kept), 2 (responsive CSS), 3 (anchor ids), 4 (docs match) | Todo 1 `node --check` + 4 setup functions intact; Todo 3 anchor integrity + browser mobile/desktop navigation check (menu open/close, smooth scroll, active highlight) | `.omo/evidence/task-1-cv-landing-refocus.md`, `.omo/evidence/task-3-cv-landing-refocus.md` |
| IS-7 | 2, 3 (TODO-CONTENT slots + complete styles), 4 (AGENTS.md synced) | Todo 3 shows `TODO-CONTENT` in every skill/lab/language slot; Todo 2 styles exist for every new class; Todo 4 docs grep assertions | `.omo/evidence/task-2-cv-landing-refocus.md`, `.omo/evidence/task-3-cv-landing-refocus.md`, `.omo/evidence/task-4-cv-landing-refocus.md` |
