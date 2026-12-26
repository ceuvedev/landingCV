---
slug: cv-landing-refocus
status: review_approved
intent: unclear
review_required: true
plan_path: .omo/plans/cv-landing-refocus.md
plan_sha256: 9aec84956bb2b61f846e425db06ed071b6a9a4de8e59472df50df62fb05594ee
review_round_id: round-cv-landing-refocus-2
round_status: approved
pending-action: present plan handoff
review:
  momus:
    status: approved
    workspace_root: /home/chanecillo/opencode-sandbox/landingCV
    runtime_home: null
    target: .omo/plans/cv-landing-refocus.md
    round_id: round-cv-landing-refocus-2
    plan_sha256: 9aec84956bb2b61f846e425db06ed071b6a9a4de8e59472df50df62fb05594ee
    launch_id: launch-momus-cv-landing-refocus-2
    session: ses_d507013aaffectTwLI2mO1zRE8
    result: APPROVED
  independent:
    status: approved
    workspace_root: /home/chanecillo/opencode-sandbox/landingCV
    runtime_home: null
    target: .omo/plans/cv-landing-refocus.md
    round_id: round-cv-landing-refocus-2
    plan_sha256: 9aec84956bb2b61f846e425db06ed071b6a9a4de8e59472df50df62fb05594ee
    launch_id: launch-oracle-cv-landing-refocus-2
    session: ses_d506ffef1ffeiq2V9j6FroCeQB
    result: APPROVED
approach: Refocus the static CV landing around honest, scannable content. Remove every contact artifact (nav link, hero CTA, orphan CSS, dead form handler, stale docs). Replace the four slider-based skill entries with grouped text skill lists (no sliders, percentages, or bars). Narrow Proyectos to one honestly labeled personal server-lab entry with no empty cards or dead links. Add a dedicated Idiomas section with language + level text (one consistent scale). Keep every real personal datum as TODO-CONTENT and sync AGENTS.md to the real structure.
---

# Draft: cv-landing-refocus

## Affected user and ideal state

Primary: recruiters, hiring managers and professional contacts scanning the CV landing to understand in seconds who Chanecillo is, what they can do, and what evidence backs it. Secondary: Chanecillo, who maintains the static HTML/CSS/JS and fills the `TODO-CONTENT` slots over time.

| Row | Statement | Reason |
| --- | --- | --- |
| IS-1 | A visitor never encounters a dead link: every nav item and hero CTA lands on a real section. | Broken `#contacto` anchors make the page feel unfinished and erode trust. |
| IS-2 | Skills read as grouped, scannable text (category headings plus skill names), with no sliders, bars, stars, or percentages. | Self-assigned percentages are meaningless, sliders let visitors edit the author's own rating, and grouped text is what CV readers scan. |
| IS-3 | Proyectos presents one honest personal-server-lab entry clearly framed as a lab, with no empty placeholder cards and no dead "Ver proyecto" link. | One real, honestly labeled item beats three fabricated ones; a home lab is valid practical evidence when labeled as such. |
| IS-4 | Languages appear in a dedicated "Idiomas" section reachable from the nav, each showing language + level text (one consistent scale such as CEFR or plain labels). | Languages need a recognized level system, distinct from technical skill lists; this is standard CV practice. |
| IS-5 | Zero contact residue remains anywhere: no Contacto nav link, no hero CTA, no orphan contact CSS, no dead form handler, no stale AGENTS.md mention. | The user explicitly asked to remove the section; leftover code and docs mislead maintainers. |
| IS-6 | Existing interactions keep working with the new structure: mobile menu toggle, smooth scroll, active-nav highlight, reduced-motion support, and light/dark tokens. | Restructuring sections must not regress navigation behavior. |
| IS-7 | Chanecillo can fill every content slot by replacing only `TODO-CONTENT` markers in semantic markup whose CSS already exists, and AGENTS.md describes the real structure. | The page stays easy to fill and maintain; docs stay true. |

| Gap | Current state vs ideal state | Reason | Closed by |
| --- | --- | --- | --- |
| GAP-1 | `index.html:28` nav "Contacto" and `index.html:42` hero CTA both target `#contacto`, but no section with that id exists in `<main>` (sections at `index.html:36,48,63,123,170`). `style.css:590-726` and `style.css:791-799` hold orphan contact styles. `script.js:15,147-163` registers a `setupContactForm()` that matches nothing. `AGENTS.md:14,16,20-22` still describes contact/sliders/placeholder links. | Dead anchors look broken; orphan CSS/JS adds maintenance noise; stale docs mislead. | contact-cleanup todo(s) |
| GAP-2 | `index.html:67-119` has four `.skill-entry` blocks with `input[type=range]`, `TODO-CONTENT` percentage, and `.skill-bar/.skill-fill`. `script.js:131-145` updates the bar only when a visitor drags a slider, and `style.css:404-409` starts fill at `width: 0%`. `style.css:346-416` styles sliders/bars. | Visitors cannot meaningfully "set" the author's skills; percentages are unverifiable; initial state looks empty. | skills-redesign todo(s) |
| GAP-3 | `index.html:123-167` has three placeholder `.proyecto-card` entries, all `TODO-CONTENT`, each with `<a href="#" class="proyecto-link">Ver proyecto</a>`. `style.css:425-431` uses `auto-fit minmax(300px, 1fr)` so a single card would stretch full width. | User has only one home lab server, not three projects; empty cards and dead links hurt credibility. | projects-refocus todo(s) |
| GAP-4 | No language content exists anywhere (no matches for `idioma|idiomas|lengua|language|CEFR` in HTML/CSS/JS/MD); nav at `index.html:22-29` has no Idiomas entry. | User asked how to display linguistic skills. | languages-section todo(s) |
| GAP-5 | `AGENTS.md:13-22` documents six sections including Contacto, plus skill sliders and contact form; `AGENTS.md:30-31` notes contact form and placeholder links. | Docs would describe a site that no longer exists. | docs-sync todo(s) |
| GAP-6 | `script.js:84-129` (active nav) and `script.js:56-82` (smooth scroll) depend on nav `href` matching `section[id]`; `style.css:764` caps the mobile nav at `max-height: 26rem` for six items. | Adding/removing sections could leave mismatched anchors or a clipped mobile menu. | QA embedded in every todo + wiring check |

## Components (topology ledger)

| id | outcome (one line) | status | evidence path |
| --- | --- | --- | --- |
| contact-cleanup | All contact traces removed from HTML, CSS, JS, and AGENTS.md; no dead anchors remain. | active | index.html:28,42; style.css:590-726,791-799; script.js:15,147-163; AGENTS.md:14-32 |
| skills-redesign | Habilidades renders grouped text skill lists with no sliders/percentages/bars and no slider JS. | active | index.html:63-120; style.css:346-416; script.js:14,131-145 |
| projects-refocus | Proyectos y laboratorio shows one honest personal-lab entry, no empty cards or dead link, with a layout that looks right for one item. | active | index.html:122-167; style.css:418-509 |
| languages-section | Dedicated #idiomas section exists with language + level placeholders and a nav link, styled consistently. | active | index.html:22-29; new markup; style.css |
| docs-sync | AGENTS.md matches the real sections, interactions, and notes. | active | AGENTS.md:13-32 |
| wiring-verification | Navigation, smooth scroll, active highlight, and mobile menu still work for the new section set. | active | script.js:56-129; style.css:740-779 |

## Open assumptions (announced defaults)

Intent is UNCLEAR: the user has clear decisions for contact removal but explicitly asks how to refocus the rest. Best-practice defaults are adopted below instead of asking; each appears in the plan's TL;DR for veto.

| assumption | adopted default | rationale | reversible? |
| --- | --- | --- | --- |
| Meaning of "quitar la sección de contacto" | Remove every contact artifact (nav item, hero CTA, orphan contact CSS, dead form handler, stale docs entries); do not add any replacement contact channel (email/LinkedIn/footer) anywhere. | Literal request; adding a new contact surface would contradict "quitar". | yes |
| Skills presentation | Replace the four slider entries with grouped text skill lists: category heading + list of skill names (chips/tags), zero bars, stars, percentages, or sliders; remove slider JS and slider/bar CSS. | CV best practice: progress bars and percentages are unverifiable and invite "what is the missing 40%?"; sliders are an outright UX bug on a CV. | yes |
| Skills placeholder shape | Provide 2 placeholder groups with `TODO-CONTENT` heading and 3 `TODO-CONTENT` skill items each, ready for real categories/items. | Keeps the page previewable without inventing content and without the old 4-entry corpse. | yes |
| Projects section framing | Retitle the section "Proyectos y laboratorio" (id stays `#proyectos`, nav label stays "Proyectos", hero CTA stays "Ver proyectos"), replace the three cards with ONE `article.proyecto-card` explicitly framed as a personal lab (static context label "Laboratorio personal"; title/description/tags remain `TODO-CONTENT`), and drop the `Ver proyecto` link entirely. | A home lab counts as practical evidence when labeled honestly; one real entry avoids padding; keeping the id/title preserves room for future real projects and avoids dead links. | yes |
| Projects layout for one item | Constrain the single-card layout (e.g., remove auto-fit stretch for a single card) so one entry does not span 1400px awkwardly. | Visual quality on desktop and mobile. | yes |
| Languages presentation | Add a dedicated `<section id="idiomas">` after Habilidades, add "Idiomas" to nav, render each language as name + level text (two `TODO-CONTENT` rows as starting placeholders); document in an HTML comment that the level uses one consistent scale (CEFR A1-C2 or plain labels). No bars, flags, or stars. | CV best practice; a distinct section and recognizable levels do the job bars cannot; CEFR is standard in Spain/Europe. | yes |
| Real content | Every real personal datum stays `TODO-CONTENT`; the plan ships structure, styles, JS, and docs only. | Repo convention (`AGENTS.md:9,22,32`); planner must not invent CV facts. | yes |
| Test strategy | No test framework exists; verification is agent-executed static checks (`node --check script.js`, grep assertions that removed selectors/anchors/ids are gone, structural read of final files) plus browser/visual check if browser tooling is available - no new test tooling added. | Repo has no package manager/build/test setup (`AGENTS.md:27`); avoid scope creep. | yes |
| Footer | Keep footer as-is (`TODO-CONTENT`); it is not the contact section and stays untouched. | Out of scope; no contact reintroduced. | yes |

## Findings (cited - path:lines)

- `index.html:21-29`: nav lists Inicio, Sobre mí, Habilidades, Proyectos, Trayectoria, Contacto. No `section#contacto` exists in `<main>` (`index.html:34-211`, sections at 36, 48, 63, 123, 170) - the Contacto link is a dead anchor.
- `index.html:40-43`: hero secondary CTA "Contacto" points to `#contacto` - second dead anchor.
- `index.html:67-119`: four `.skill-entry` entries, each with `<input type="range" min="0" max="100" value="0">`, `.skill-percentage` = `TODO-CONTENT`, and `.skill-bar > .skill-fill`.
- `script.js:131-145`: `setupSkillSliders()` only reacts to `input`; `style.css:404-409` sets initial `.skill-fill` width 0%, so skills show empty until a visitor drags them.
- `script.js:147-163`: `setupContactForm()` returns immediately because `.contacto-form` does not exist; called from `script.js:15`.
- `style.css:590-726` and `style.css:791-799`: contact-section and contact-item/form styles remain despite no contact markup.
- `index.html:123-167`: three `.proyecto-card` articles, all `TODO-CONTENT`, each with `<a href="#" class="proyecto-link">Ver proyecto</a>`.
- `style.css:425-431`: `proyectos-grid` uses `repeat(auto-fit, minmax(300px, 1fr))` - a single card will stretch across the container.
- `style.css:346-416`: skill slider/bar styles; `style.css:411-416` a reduced-motion block scoped only to `.skill-fill`.
- `AGENTS.md:14,16`: describes six sections including Contacto and "skill sliders, contact form handler"; `AGENTS.md:30-31`: mentions contact form and `href="#"` placeholder links.
- `script.js:56-82` smooth-scroll handler and `script.js:84-129` active-nav observer match nav `href` to real `section[id]`; any new/removed section must be kept aligned.
- `style.css:740-779`: mobile nav opens to `max-height: 26rem`; current menu has six items and six remain after removing Contacto and adding Idiomas, so fit must be checked.
- External research (one wave, evidence for defaults):
  - CV skill guidance: bars/stars/percentages are subjective, unverifiable, and often dropped by parsers; group skills under short headings or use plain labels/categories. Sources: folitox.com/guides/writing-a-skills-section; profileelevate.com/resources/resume-guides/showing-skill-levels; cv2portfolio.in/guides/what-to-put-in-a-portfolio.
  - Language guidance: show language + one honest proficiency label (plain labels or CEFR A1-C2), one consistent system, no flags/bars/stars. Sources: heynatively.com/blog/how-to-list-languages-on-a-resume; coe.int CEFR level descriptions; zorlya.com/blog/listing-languages-and-skills-on-a-resume-honestly.
  - Home lab guidance: a home lab can appear as a technical project / lab entry described as what was built, tools, scope, outcome, and must be labeled as a lab/personal project rather than a job. Sources: thisisanitsupportgroup.com/blog/homelab-on-resume-how-to-showcase-projects-2026; readthemanual.co.uk/homelab-on-your-cv; itgirltechnologies.com/post/it-home-lab-projects-on-resume.

## Decisions (with rationale)

- D1: Contact removal is total (HTML nav + hero CTA + CSS + JS + docs) and no contact replacement is introduced. Rationale: explicit user request + avoid inventing scope.
- D2: Replace skill sliders/bars/percentages with grouped text skill chips. Rationale: best practice and removes the visitor-editable rating bug.
- D3: Replace three placeholder project cards with one honestly framed personal-lab entry; keep section id `#proyectos`; retitle heading "Proyectos y laboratorio"; omit the dead "Ver proyecto" link. Rationale: honest evidence, no padding, future room.
- D4: Add dedicated `#idiomas` section between Habilidades and Proyectos, with nav entry "Idiomas" and language + level text placeholders. Rationale: distinct skill type deserves its own level system; standard CV structure.
- D5: Keep every real personal datum as `TODO-CONTENT`; only structure/styles/JS/docs change. Rationale: repo convention, no invented facts.
- D6: Update AGENTS.md structure/notes to reflect the refocused page. Rationale: repo docs are the project knowledge base and would otherwise be false.

## Scope IN

- `index.html`: remove Contacto nav item + hero Contact CTA; replace skill slider markup with grouped text skill lists; refocus Proyectos section to one personal-lab entry; add Idiomas section + nav link.
- `style.css`: remove contact styles and skill slider/bar styles; add styles for skill groups/chips, single-entry projects/lab layout, and Idiomas list; keep theme tokens, responsive rules, reduced-motion behavior.
- `script.js`: remove `setupSkillSliders()` and `setupContactForm()` (and their init calls); keep and verify mobile nav, smooth scroll, active-nav highlight, reduced-motion class.
- `AGENTS.md`: sync structure/notes/overview to the new sections and interactions.

## Scope OUT (Must NOT have)

- No new contact section, contact form, email/LinkedIn links, or replacement contact channel anywhere.
- No progress bars, stars, percentages, or sliders for skills or languages.
- No fabricated projects, fake metrics, invented skill names, or invented language levels; placeholders stay `TODO-CONTENT`.
- No framework, build tooling, package manager, test framework, or external fonts/libraries.
- No redesign of unrelated sections (Hero visual layout, Sobre mí, Trayectoria, footer, color tokens) beyond edits needed to remove contact references and keep links consistent.
- No `href="#"` dead links reintroduced.

## Open questions

None blocking. Owner-vetoable defaults are listed in the Open assumptions table and will be surfaced in the plan's human TL;DR.

## Approval gate

status: approved
The user approved the brief with "vale. dale!". The plan was written, Metis findings were folded in, and the dual high-accuracy review completed with both Momus and Oracle APPROVED in round 2. Execution is not part of planning; start it in a separate worker session with `$ulw-execute cv-landing-refocus`.

## New section after the approval gate: High-accuracy review ledger

### Round 1 — `round-cv-landing-refocus-1`
- Plan SHA-256 reviewed: `b2e3fd4fbb865ef6cc03126a3a80ddf9ef06e8c181b9a05c3c91866ac9d79c07` (34580 bytes).
- Momus lane: `launch-momus-cv-landing-refocus-1`, session `ses_d5074d745ffecaHq4ofopO0wrX`. Session completed without a final deliverable (its transcript ends mid-review with no verdict); recorded as inconclusive and superseded by the plan fix plus round 2.
- Independent Oracle lane: `launch-oracle-cv-landing-refocus-1`, session `ses_d5074c6f9ffebuxVlIWnaXfdFb`. Verdict: **CHANGES_REQUESTED** with two accepted blockers.
- Accepted blockers (from Oracle; blocker_eligibility = `explicit_requirement_or_accepted_decision`):
  - **B1**: Plan acceptance criterion counted exact substring `class="nav-link"` and required 6, but Inicio keeps `class="nav-link active"`, so a correct implementation yields 5. Fixed at plan line 305 by counting `class="nav-link` (no closing quote) → 6; fix pending round 2 verification.
  - **B2**: Plan required adding an AGENTS.md NOTES bullet containing the word `sliders`, then required `! grep -nE '...sliders...' AGENTS.md` (no match), a self-contradiction. Fixed by rewording the mandated bullet to `no bars, stars, or slider controls.`; the strict grep remains; fix pending round 2 verification.
- Non-blocking notes from Oracle: (a) GAP-1 citation imprecision for `AGENTS.md:20-22` (corrected citation to `AGENTS.md:14,16,30`); (b) pre-existing mobile menu `max-height: 26rem` risk for six items, covered by Todo 3 QA; (c) pre-existing unused `.proyecto-tags span` CSS, out of scope.
- Convergence ledger: round count = 1 completed reviewing round; round 1 raised accepted blocker-eligible findings, so bounded convergence continues to round 2. Ledger is frozen after round 1; round 2 verifies B1/B2 closure, regressions, and any new blocker-eligible findings only.

### Round 2 — `round-cv-landing-refocus-2` (approved)
- Plan SHA-256: `9aec84956bb2b61f846e425db06ed071b6a9a4de8e59472df50df62fb05594ee` (34644 bytes).
- Momus: `task_id bg_4b6256cf`, session `ses_d507013aaffectTwLI2mO1zRE8`, launch `launch-momus-cv-landing-refocus-2` — verdict **APPROVED**; both B1 and B2 confirmed resolved; no new blockers. Non-blocking notes: pre-existing mobile menu `max-height: 26rem` risk (covered by QA), unused `.proyecto-tags span` CSS (out of scope), minor "Keep `.habilidad-grupo` styling" wording.
- Oracle: `task_id bg_b413a433`, session `ses_d506ffef1ffeiq2V9j6FroCeQB`, launch `launch-oracle-cv-landing-refocus-2` — verdict **APPROVED**; both B1 and B2 confirmed resolved; no regressions or new blockers. Non-blocking notes: `.habilidad-grupo` wording and pre-existing mobile menu risk.
- Both lanes echoed the exact bindings and matched the plan SHA-256; read-only reviews; convergence stops at round 2 with both approvals.
