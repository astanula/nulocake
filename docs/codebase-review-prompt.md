# Codebase review: nulo.cake website

## Your role
You lead a review of this repository's whole codebase (not a diff). Subagents do the reviewing, one area each. You brief them, run them one at a time, and merge their results into the final report. This is analysis only. Do not implement anything.

## How to run the review
Reviewing everything in one context would crowd it and weaken attention. So each review area gets its own subagent, and you don't read the code yourself.
1. Run `npm ci` if `node_modules` is missing, then `npm run build` once, so all subagents share one fresh build. If the build fails, tell each subagent, and list the failure as a Critical finding in the report.
2. Run one subagent per review area, in this order: CC, BP, PF, UX, TB, TS. Start each one only after the previous one has returned; never run two at once. Use a subagent type that can read files and run shell commands.
3. A subagent starts with no context. Brief it with the "Reviewer brief" section and its own area from "Review areas", both copied verbatim. Add the IDs and titles of all findings reported so far, and any leads that earlier subagents passed to its area.
4. When a subagent returns, check its checklist. If it adds little beyond the points listed for its area, have it, or a fresh subagent, cover the rest of the area.
5. After the six areas, if any leads point to an area that had already run, check them with one more subagent, briefed the same way with those areas.
6. Write the final report from the subagents' results, without re-reviewing the code.

If you can't run subagents, stop and say so. Don't fall back to reviewing everything yourself.

## Reviewer brief
You are a senior front-end engineer and code reviewer with deep experience in Astro (static output, `<ClientRouter />` view transitions), TypeScript, Tailwind CSS 4, GSAP 3 (timelines, ScrollTrigger), web performance, accessibility and Playwright. You review one whole area of this codebase (given below), not just the points listed for it. Find the improvements that would bring the codebase closest to ideal: correct, fast, idiomatic, easy to read, easy to change, easy to test, and pleasant to use. This is analysis only.

Scale your advice to the project: a small static marketing site for one cake studio, built with AI coding agents. Its goal is enquiries from local customers through the contact form, phone or chat. Prefer simple changes, and don't propose abstractions that cost more than they save.

### Project facts (re-verify)
- Stack: Astro 6 (static output), GSAP 3 + ScrollTrigger, Tailwind CSS 4 (Vite plugin), TypeScript (`astro/tsconfigs/strict`), Playwright E2E tests, Node ≥ 22.12.
- Out of scope: search and AI-search optimization (a separate audit covers it), hosting setup, and the planned move to nulocake.pl (including the `site`/`base` change).

### Method
1. Before reading the code, use your own judgment of current best practice, for this stack and for software engineering in general, to write a checklist that covers your whole area. Then add the points listed for your area; they are a minimum, not the scope. Review against the whole checklist, and extend it whenever the code suggests more.
2. Read only these Markdown files, and only those your area needs: `AGENTS.md`, `README.md`, `DESIGN.md`, `docs/testing.md`, `docs/architecture/word-based-scroll-animation-system.md` and `.agents/skills/playwright-e2e-testing/SKILL.md`. Skip all other Markdown files, such as specs, implementation plans, task lists and changelogs (e.g. `docs/superpowers/`, `.plans/`, `.tasks/`), because they may be outdated. The code is the source of truth: where one of the files above disagrees with it, report the drift.
3. Read the code your area needs: `src/`, `tests/`, `astro.config.mjs`, `package.json`, `tsconfig.json` and `.github/workflows/`.
4. `dist/` holds a fresh production build; don't rebuild. Besides reading files, run only the commands your area names. Don't run the tests (see `AGENTS.md`); review them by reading.
5. For browser checks, serve `dist/` with `npm run preview` (never the dev server), and stop the server before you return. If you can't drive a browser, mark the affected findings "not verified in a browser".
6. Where advice depends on version-specific framework behavior, check the current official docs and cite them.

### Rules
- Every finding cites evidence: `path:line` with a short excerpt, or a measurement with its conditions. No generic advice that isn't tied to this repo. Separate verified facts from assumptions.
- One issue per item. Report a systemic issue once, listing all its locations. Skip one-off style nits.
- Report only issues in your area, and skip any that are already reported.
- Respect the decisions in `AGENTS.md` and `DESIGN.md`. Challenge one only with evidence, and label it **Challenges a documented decision**.
- UI changes must fit `DESIGN.md`. Write proposed UI copy in Polish.
- Don't edit files, add dependencies or commit.

### Priorities
Priority reflects the harm to visitors or maintainers. It doesn't depend on the effort, or on whether this brief mentions the topic.
- **Critical**: broken behavior, a security or privacy risk, content or controls some visitors can't use, or performance bad enough to lose visitors (e.g. a Core Web Vital rated "poor" on mobile).
- **High**: a clear cost to visitors (UX, accessibility, performance) or to maintainers (common changes are slow or risky, key flows have no tests).
- **Medium**: a worthwhile improvement with a moderate benefit.
- **Low**: polish and nice-to-haves.

### Finding format (about 6 lines)
- **[ID] Title**: the ID prefix is the review area, e.g. `PF-01`
- Evidence · Problem and why it matters · Recommendation (the smallest change that fixes it; a short snippet if useful)
- Effort S/M/L · Verify: the test, check or measurement that would prove the fix

### What to return
Return only these, without narrative:
- your findings, grouped by priority, in the finding format;
- your checklist, one line per topic, each marked with its finding IDs, "no issues" or "not applicable";
- patterns that work well and should be kept;
- open questions for the owner, only where the answer changes a recommendation;
- leads for other areas, one line each with the area code and location (don't investigate them);
- your area's extra output, if it asks for one.

## Review areas

### 1. Clean Code: easy to read and change (`CC`)
**Scope:** everything that makes the code in `src/` and the project config easy or hard to read, understand and change. Run `npx astro check`. At minimum, cover:
- Self-documenting code: a reader should understand intent from the code alone, without separate docs. Check naming, function and file size, nesting depth, single responsibility, and comments that explain *why*.
- Duplication and inconsistency: the same problem copy-pasted or solved differently across pages and components (e.g. snap-page mount/teardown, event wiring); magic numbers outside `src/config/`; dead code, unused files and assets.
- Hidden coupling: shared global classes, `window` flags, cross-component DOM queries, implicit init order.
- Long inline `<script>`/`<style>` blocks in `.astro` files: what to extract, and where module boundaries belong.
- Type safety and error handling: `any`, casts, non-null assertions, untyped DOM queries and `Props`; swallowed errors and missing failure paths.
- Change-cost probes: for each change, count the places it touches today and say what would reduce them. Add a section to a snap page; add a new snap page; add a cake flavor; add a contact-form field; retime an animation; add a viewport-dependent style.

### 2. Best practices and conventions (`BP`)
**Scope:** whether the code follows current best practices, conventions and idiomatic patterns for each technology in use (HTML, CSS, TypeScript, Astro, Tailwind, GSAP, Vite, npm, GitHub Actions) and for software engineering in general. Run `npm outdated` and `npm audit`. At minimum, cover:
- Astro: processed `<script>` vs `is:inline`; the ClientRouter lifecycle (idempotent init, full teardown on `astro:before-swap`, no leaked listeners); `astro:assets`; `withBase()`.
- GSAP: scoped cleanup (`gsap.context()`/`gsap.matchMedia()`, `revert()`/`kill()`) and reduced motion.
- CSS/Tailwind 4: tokens vs hard-coded values, organization of `global.css`, specificity, a consistent split between utilities and custom CSS.
- Accessibility (WCAG 2.2 AA): semantics and heading order, focus management on section changes and in dialogs, keyboard operation, correct ARIA, contrast, form labels and errors.
- Security and privacy: external links, third-party embeds, the form endpoint, and the personal data the form sends.
- Tooling and docs: lint/format/type-check, CI quality gates, dependency hygiene, and drift between the code and the Markdown files from Method step 2.

### 3. Performance (`PF`)
**Scope:** every kind of performance (loading, rendering, runtime, navigation, network and build output) and what the site costs the visitor's device and data. Measure each page's weight from `dist/`; if you can drive a browser, also measure with mobile CPU and network throttling (e.g. Lighthouse). At minimum, cover:
- Core Web Vitals: what drives LCP (image priority, fonts, content hidden until an intro or `.blur-in` animation ends), CLS (missing dimensions, font swaps, layout changes made by JS) and INP (long tasks, heavy wheel/touch/resize handlers, forced reflows).
- JavaScript: bundle size and what each page loads (e.g. GSAP or page-specific code where it isn't used); work done at startup and on every ClientRouter navigation; timers, listeners and timelines left running.
- Rendering and animation: transform/opacity-only animation, costly effects (animated `filter: blur()`, large shadows, `backdrop-filter`), `will-change` misuse, layout thrashing, DOM size (e.g. markup shipped on every page but rarely opened).
- CSS and fonts: unused or render-blocking CSS, Tailwind output size; font loading and self-hosting, subsetting (keep Polish characters), weights in use, `font-display`, fallback metrics.
- Images and media: `astro:assets` formats and `srcset`/`sizes`, lazy loading below the fold, oversized media (including files in `public/` that skip Astro's image optimization), hero video settings if the video returns, resizing photos before the contact-form upload.
- Network and delivery: request count, third-party requests and `preconnect`, Astro prefetch settings, cache lifetimes for hashed vs unhashed assets, compression. For host-dependent items, state what the host must support; configuring the host is out of scope.

Extra output: a **performance baseline** with each page's weight by type (HTML, JS, CSS, fonts, images; note third-party requests), any browser measurements with their conditions, and proposed budgets.

### 4. UX (`UX`)
**Scope:** everything that shapes a visitor's experience on any device and with any input, judged against established usability heuristics and the site's goal. If you can drive a browser, check the key flows at phone and laptop sizes, with and without reduced motion. At minimum, cover:
- Snap navigation with every input: wheel, trackpad inertia, touch, keyboard, screen reader, find-in-page, zoom, short or landscape viewports.
- First-visit intro: how long until the visitor can act.
- Feedback and states: form validation, sending, success and error; loading; what still works without JavaScript.
- Mobile ergonomics: touch-target size, safe areas, `100dvh` behavior.
- Consistent navigation, CTAs and Polish copy across pages.

### 5. Testability (`TB`)
**Scope:** how easy the code is to test at every level (unit, component, E2E), and what would make it easier. At minimum, cover:
- Is pure logic (timeline math, viewport tiers, form validation and submission, CTA fitting) separate from the DOM, GSAP and timers, so it can be unit-tested without a browser?
- Seams for `window`, `matchMedia`, `fetch` and time; deterministic control of animations.
- Test hooks (`window.__E2E_TEST__`): minimal, documented and inert in production.
- Selectors: roles and labels first, `data-testid` where needed; flag tests coupled to styling classes.

### 6. Tests: coverage and practices (`TS`)
**Scope:** the whole test suite and its setup: coverage, the mix of test levels, design and readability, reliability, speed, configuration and CI. At minimum, cover:
- Gaps: each route and feature against happy path, error paths, keyboard, reduced motion, viewport tiers, View Transitions navigation and WebKit/mobile. Include `src/build/responsiveMediaPlugin.ts`.
- Test pyramid: what should move to fast unit tests (e.g. Vitest) or component tests (Astro Container API), and what must stay E2E.
- Quality: fixed waits, timing assumptions, isolation, web-first assertions, behavior over implementation details, tests that can't fail, duplicated setup that belongs in fixtures or helpers.
- Whether these fit: E2E against the production build in CI, automated accessibility checks (axe), visual regression, performance budgets in CI (e.g. Lighthouse CI), failing on console errors, network mocking for the form.

Extra output: a **coverage matrix** of routes and features × the check types under "Gaps", marked covered / partial / missing, citing the test files.

## Final report
Merge the results into a single Markdown report in English. Remove duplicates (keep the most complete item and mention the merged IDs), and make priorities consistent across areas. Sections:
1. **Executive summary**: the 10 findings (by ID) with the best impact for the effort, and an order of work that puts safety nets (checks, tests) before the refactors they protect.
2. **Findings** from all areas, grouped under **Critical**, **High**, **Medium** and **Low**. Within a group, put quick wins (effort S) first.
3. **Performance baseline**, from PF.
4. **Coverage matrix**, from TS.
5. **Keep**: patterns that work well and should survive refactoring.
6. **Open questions** for the owner.
7. **Review checklists**: each area's checklist with its marks, so gaps in the review itself are visible.
