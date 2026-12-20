# COMPLETE UX, PERFORMANCE & 3D AUDIT REPORT

**Project:** The Brand Concept (`Demo-Agency`)  
**Workspace:** `/Users/jay/Downloads/Reel`  
**Live Deployment:** https://weirdly-nerd.github.io/Demo-Agency/ (`gh-pages` branch)  
**Phase:** Phase 3 — Cleanup, SEO, Modularization & Strict Build Complete  

---

## Executive Summary

The application renders a visually distinctive interactive 3D thermal printer (`nerd_maxer`) built in Three.js that reveals the **The Brand Concept** website as tiled `THREE.CanvasTexture` segments emerging from the printer's outlet slot and coiling backward into a textured spiral roll at the top of the viewport.

The static export compiles cleanly (`27/27` routes incl. `/sitemap.xml` and `/robots.txt`, **`10.44 MB`** total `out/`, down from `12.37 MB`), with **`typescript.ignoreBuildErrors: false`** enforced directly inside `next build`.

Phase 1 identified **19 distinct, evidence-backed issues**. **Phase 2 & Phase 3 resolved 17 of 19 issues** (all **4 Critical**, **5/6 High**, **5/6 Medium**, **3/3 Low**). Only **2 architectural/UX-tuning items remain** (`HIGH-03` per-section texture invalidation, `MEDIUM-02` mobile pinch-zoom / small-text floor).

### Measured Progress Across Phases (Local Static Export `out/`)

| Metric | Phase 1 Baseline | Phase 2 After | Phase 3 After | Total Delta |
|---|---:|---:|---:|---:|
| Total `out/` static export size | **12.37 MB** | **10.37 MB** | **10.44 MB** | **-1.93 MB (-15.6%)** |
| Unused `public/printer*.png` shipped | **2,082.8 KB** | **0 KB** | **0 KB** | **-2,082.8 KB (-100%)** |
| Total exported JS | **2,678.7 KB** | **2,688.8 KB** | **2,691.7 KB** | +13.0 KB |
| Total exported CSS | **169.9 KB** | **170.2 KB** | **161.8 KB** | **-8.1 KB (-4.8%)** |
| Exported routes | `25` | `25` | **`27`** (incl. `sitemap.xml`, `robots.txt`) | +2 |
| `/` First Load JS (`next build`) | **548 kB** | **549 kB** | **549 kB** | +1 kB (`Printer3D` dynamic `ssr: false`, `html-to-image` lazy) |
| Unused Looseleaf blocks in repo | **10 / 12** | **10 / 12** | **0 / 2** | **-10 blocks** |
| Unused npm dependency (`framer-motion`) | Present | Present | **Removed** | **-1 dep** |
| `typescript.ignoreBuildErrors` | `true` | `true` | **`false`** | **Strict build** |

### Resolution Status

| Status | Count | Issue IDs |
|---|---:|---|
| **RESOLVED (Phase 2)** | **11** | `CRITICAL-01`, `CRITICAL-02`, `CRITICAL-03`, `CRITICAL-04`, `HIGH-01`, `HIGH-02`, `HIGH-05`, `HIGH-06`, `MEDIUM-03`, `MEDIUM-05`, `MEDIUM-06` |
| **RESOLVED (Phase 3)** | **6** | `HIGH-04`, `MEDIUM-01`, `MEDIUM-04`, `LOW-01`, `LOW-02`, `LOW-03` |
| **UNRESOLVED (Future Work)** | **2** | `HIGH-03`, `MEDIUM-02` |

> *Note on Core Web Vitals:* Synthetic browser Lighthouse scores (`LCP`, `INP`, `CLS`, `FCP`, `TBT`, `TTFB`) were **not fabricated** because Chrome remote debugging was unavailable in this session. Measure live Core Web Vitals once Chrome DevTools / Lighthouse is attached.

---

## Companion Reports

- [UX_ISSUES.md](./UX_ISSUES.md)
- [PERFORMANCE_ISSUES.md](./PERFORMANCE_ISSUES.md)
- [RESPONSIVENESS_ISSUES.md](./RESPONSIVENESS_ISSUES.md)
- [THREEJS_OPTIMIZATION_REPORT.md](./THREEJS_OPTIMIZATION_REPORT.md)
- [ACCESSIBILITY_REPORT.md](./ACCESSIBILITY_REPORT.md)
- [PRIORITIZED_FIX_ROADMAP.md](./PRIORITIZED_FIX_ROADMAP.md)

---

## Master Issue Register (19 Issues)

### CRITICAL-01 — Complete Screen-Reader & Keyboard Lockout (Off-Screen `aria-hidden` Source DOM)
- **Location:** `src/components/printer-shell.tsx` (lines ~420–490, `sourceRef` wrapper)
- **Issue:** The entire real React DOM (header, navigation, headings, body copy, buttons, links, contact form, footer) is rendered inside an off-screen container (`left: -10000px`) marked `aria-hidden="true"` with `pointer-events-none`, while visitors only see a `<canvas>` WebGL texture.
- **Reproduction:** Press `Tab` on landing or enable VoiceOver/NVDA on `/`.
- **Expected:** Every heading, landmark, link, button, and form field is reachable by keyboard and announced to assistive technology.
- **Actual:** Zero page content is exposed in the accessibility tree; keyboard users cannot tab to navigation, CTAs, or form fields.
- **Root Cause:** DOM-to-texture capture hides the sole semantic DOM tree instead of pairing it with a visually-hidden accessible mirror or accessible DOM overlay.
- **User Impact:** Total exclusion of keyboard-only and screen-reader users (WCAG 2.1 Level A failure).
- **Severity:** **Critical**
- **Recommended Solution:** Keep a semantically navigable, focus-visible accessible layer (or remove `aria-hidden="true"` and expose sr-only / keyboard-focusable controls mapped to `router.push` & scroll-to-section), plus add keyboard shortcuts for printing, pausing, and rotating.
- **Complexity:** High

### CRITICAL-02 — Non-Functional Text Input & Select Controls Inside `/contact` 3D Texture
- **Location:** `src/app/contact/page.tsx` + `src/components/printer-shell.tsx` (`handlePaperPointer`)
- **Issue:** Clicking an `<input>`, `<textarea>`, or `<select>` rendered onto the WebGL paper texture calls `matched.click()` on the off-screen DOM node, which never provides visible typing, cursor/caret feedback, mobile keyboard trigger, or dropdown popup rendering.
- **Reproduction:** Navigate to `/contact/`, click Full Name or Email on the 3D paper, and try typing.
- **Expected:** Clicking a form field lets the user type visibly, switch fields with `Tab`, select project type, and submit.
- **Actual:** Inputs cannot be visibly typed into or edited through the static canvas texture, and no backend submission endpoint exists.
- **Root Cause:** Text inputs and native `<select>` popups cannot be interactively rendered through a static `toCanvas()` texture capture without a live DOM overlay or modal drawer.
- **User Impact:** Primary business conversion flow (project inquiry) is unusable.
- **Severity:** **Critical**
- **Recommended Solution:** Open an accessible native DOM modal/sheet (using Looseleaf's `Sheet` or `Dialog` component) when any form field or `Start a Project` CTA is activated, OR overlay live interactive inputs aligned with the paper form on `/contact/`.
- **Complexity:** Medium–High

### CRITICAL-03 — No WebGL Context Loss Recovery or Fallback UI
- **Location:** `src/components/printer-3d.tsx`
- **Issue:** `printer-3d.tsx` has zero listeners for `webglcontextlost` / `webglcontextrestored`, and no fallback if WebGL initialization fails on low-end GPUs, strict browsers, or headless environments.
- **Reproduction:** Trigger WebGL context loss (DevTools / GPU reset / background tab pressure on mobile Safari).
- **Expected:** Graceful recovery on restore, or automatic fallback to the standard scrollable Looseleaf `<Paper>` website.
- **Actual:** Blank empty canvas with no error message or way to view website content.
- **Root Cause:** Application UI Layer is coupled inside the 3D Rendering Layer without a fallback boundary.
- **User Impact:** Total blank screen on GPU crash or WebGL-disabled environments.
- **Severity:** **Critical**
- **Recommended Solution:** Add `webglcontextlost`/`webglcontextrestored` handlers, wrap `<Printer3D />` in a React Error Boundary, and expose a direct HTML fallback view whenever WebGL is unavailable.
- **Complexity:** Low–Medium

### CRITICAL-04 — Heavy Synchronous Layout Bundle (`548 kB` First Load JS on `/`) With Zero Code-Splitting
- **Location:** `src/app/layout.tsx`, `src/components/printer-shell.tsx`
- **Issue:** `PrinterShell` eagerly imports `three`, `html-to-image`, and `Paper`/Looseleaf ink libraries inside the root `layout.tsx`, blocking initial hydration on every single route.
- **Reproduction:** Run `npm run build` and inspect `/` (`548 kB` First Load JS).
- **Expected:** Core website content and navigation render immediately while Three.js and `html-to-image` load dynamically.
- **Actual:** Every route downloads Three.js and `html-to-image` before rendering interactive content.
- **Root Cause:** `PrinterShell` is mounted statically in `RootLayout` with static imports rather than `next/dynamic(..., { ssr: false })`.
- **User Impact:** Slower initial load and elevated TBT/INP on mobile networks and mid-range phones.
- **Severity:** **Critical**
- **Recommended Solution:** Dynamically import `Printer3D` and lazily import `html-to-image` inside `captureWebsiteTiles()` on demand.
- **Complexity:** Medium

### HIGH-01 — 2.08 MB of Unused `public/printer*.png` Assets Shipped in Production Export
- **Location:** `public/printer.png` (`700.4 KB`), `public/printer-front.png` (`698.5 KB`), `public/printer-back.png` (`683.9 KB`)
- **Issue:** Three unused raster printer cutouts from an earlier iteration are still copied into `out/` on every deploy (`2,082.8 KB`, ~`16.8%` of total export size).
- **Reproduction:** Run `ls -lh out/printer*.png` or inspect `public/`.
- **Expected:** Only actively referenced assets exist in `public/`.
- **Actual:** 2.08 MB of dead files bloat the repository and `gh-pages` branch.
- **Root Cause:** Legacy 2D PNG cutout approach replaced by pure Three.js procedural geometry without deleting old files.
- **User Impact:** Bloated repo/CDN deployment size.
- **Severity:** **High**
- **Recommended Solution:** Remove `public/printer*.png` (keep original user reference `image.png` local in `.gitignore`).
- **Complexity:** Low

### HIGH-02 — Continuous `requestAnimationFrame` Loop Runs Even When Tab Is Hidden or Idle
- **Location:** `src/components/printer-3d.tsx` (`animate()`)
- **Issue:** The Three.js render loop runs continuously at 60–120 FPS even when the browser tab is hidden (`document.hidden`), the user is idle, or `prefers-reduced-motion: reduce` is enabled.
- **Reproduction:** Inspect `animate()` in `src/components/printer-3d.tsx` — no `visibilitychange` listener exists.
- **Expected:** Pause or throttle rendering when tab is hidden; support reduced-motion demand-based frames.
- **Actual:** Unnecessary GPU/CPU battery drain and thermal throttling on laptops and mobile devices.
- **Root Cause:** Unconditional `rafId = requestAnimationFrame(animate)` with no visibility/idle gate.
- **User Impact:** Battery drain and fan spin on idle tabs.
- **Severity:** **High**
- **Recommended Solution:** Add a `visibilitychange` listener to cancel/resume `requestAnimationFrame`, and render on demand when idle with `prefers-reduced-motion`.
- **Complexity:** Low

### HIGH-03 — Full-Document `toCanvas()` Capture Runs on the Main Thread on Every Stateful Click
- **Location:** `src/components/printer-shell.tsx` (`captureWebsiteTiles`, `handlePaperPointer`)
- **Issue:** Clicking an accordion, work category filter, or theme toggle re-serializes and re-rasterizes the *entire* page height (often `3,500–6,000px`) synchronously through `html-to-image` instead of only the changed section/tile.
- **Reproduction:** Click a filter button on `/work/` or FAQ item on `/services/`.
- **Expected:** Near-instant feedback with minimal main-thread blocking.
- **Actual:** Noticeable main-thread stall on lower-end CPUs while regenerating every tile.
- **Root Cause:** Single `masterCanvas` capture for entire `sourceRef` document height rather than section-level capture.
- **User Impact:** Elevated INP / visible click latency on interactive controls.
- **Severity:** **High**
- **Recommended Solution:** Capture individual section nodes into per-section textures so interactive updates only re-rasterize the mutated section.
- **Complexity:** Medium–High

### HIGH-04 — Unused `framer-motion` Dependency & Misplaced `@types/three`
- **Location:** `package.json`
- **Issue:** `framer-motion` (`^12.16.0`) has **0 imports** across `src/app/` and `src/components/`, and `@types/three` is listed under `dependencies` instead of `devDependencies`.
- **Reproduction:** Search `src/` for `framer-motion`.
- **Expected:** Only actively used runtime dependencies are installed in `dependencies`.
- **Actual:** Extra dependency weight in `node_modules` and `package-lock.json`.
- **Root Cause:** Removed motion usage during Hero contrast fix without pruning `package.json`.
- **User Impact:** Slower `npm ci` and unnecessary dependency surface.
- **Severity:** **High**
- **Recommended Solution:** Remove `framer-motion` (if unused across `ui/`/`blocks/` too — verify first) and move `@types/three` to `devDependencies`.
- **Complexity:** Low

### HIGH-05 — Missing `aria-live` Status & Loading Feedback During Texture Capture
- **Location:** `src/components/printer-shell.tsx`, `src/app/contact/page.tsx`
- **Issue:** Neither the capture status bar (`Rendering printed texture…`), print progress (`Printed X%`), nor the contact form success alert announces updates via `aria-live="polite"`.
- **Reproduction:** Inspect `printer-shell.tsx` and `src/app/contact/page.tsx` for `aria-live`.
- **Expected:** Status changes are announced cleanly to assistive tech.
- **Actual:** Silent state transitions.
- **Root Cause:** Missing live-region semantics.
- **User Impact:** Users relying on screen readers get no confirmation of state changes.
- **Severity:** **High**
- **Recommended Solution:** Add `role="status" aria-live="polite"` regions for printing state and form feedback.
- **Complexity:** Low

### HIGH-06 — `/studio` Admin Dashboard Is Publicly Accessible With No Auth Gate
- **Location:** `src/app/studio/page.tsx`
- **Issue:** `/studio/` renders Looseleaf's demo `DashboardAnalytics` block publicly on the static GitHub Pages export without authentication or a clear "Demo / Internal Preview" disclaimer.
- **Reproduction:** Visit `https://weirdly-nerd.github.io/Demo-Agency/studio/`.
- **Expected:** Either protected behind real authentication (when backend exists) or clearly labeled as a non-functional static UI preview.
- **Actual:** Publicly renders demo analytics charts without auth or disclaimer.
- **Root Cause:** Static GitHub Pages hosting cannot run server-side auth middleware.
- **User Impact:** Misleading analytics data if discovered via URL; violates the master prompt's "never visible to public visitors" rule.
- **Severity:** **High**
- **Recommended Solution:** Remove `/studio` from public static export (or gate behind explicit placeholder notice until a real backend exists).
- **Complexity:** Low

### MEDIUM-01 — No Per-Page SEO Metadata, Sitemap, or `robots.txt`
- **Location:** `src/app/services/page.tsx`, `src/app/work/page.tsx`, `src/app/about/page.tsx`, `src/app/process/page.tsx`, `src/app/insights/page.tsx`, `src/app/contact/page.tsx`, `src/app/studio/page.tsx`
- **Issue:** All sub-pages inherit the homepage `<title>` and `<meta name="description">` from `layout.tsx`. No `sitemap.xml`, `robots.txt`, Open Graph tags, or canonical URLs exist.
- **Reproduction:** Inspect `<title>` on `/services/` and `/work/`.
- **Expected:** Unique titles, descriptions, OG metadata, sitemap, and `robots.txt`.
- **Actual:** Identical metadata on every route.
- **Root Cause:** Client-component pages (`"use client"`) cannot export Next.js `metadata` directly.
- **User Impact:** Poor SEO differentiation and weak link previews when shared.
- **Severity:** **Medium**
- **Recommended Solution:** Add route-level `layout.tsx` metadata exports (or split server metadata wrappers from client bodies) and generate `sitemap.ts` + `robots.ts`.
- **Complexity:** Low–Medium

### MEDIUM-02 — Mobile Text Readability vs. 3D Printer Zoom Framing
- **Location:** `src/components/printer-3d.tsx` (`updateCamera`)
- **Issue:** On very narrow portrait phones (`320×568`–`360×800`), fitting the full `11.68`-unit-wide printer forces the camera far back (`dist ≈ 26–32`), which can make small `11px` mono labels on the `420px`-wide paper texture appear small until the user zooms or rotates.
- **Reproduction:** View `/` at `320×568`.
- **Expected:** Comfortable body text legibility at arm's length without zooming.
- **Actual:** Acceptable headline readability, tight small mono badge/meta readability.
- **Root Cause:** Wide horizontal printer body constrains minimum camera distance relative to paper width.
- **User Impact:** Slightly harder scanning of small captions on compact phones.
- **Severity:** **Medium**
- **Recommended Solution:** Slightly bump mobile minimum body font size / contrast inside `captureWebsiteTiles()` and allow pinch/zoom inspection on the 3D scene.
- **Complexity:** Low–Medium

### MEDIUM-03 — No Skip-to-Content Link or Keyboard Shortcuts for 3D Printer
- **Location:** `src/components/printer-shell.tsx`, `src/components/printer-3d.tsx`
- **Issue:** There is no skip link and no keyboard binding (`Space` / `Enter` / Arrow keys) to press the 3D power button, print/pause, or rotate the printer assembly.
- **Reproduction:** Attempt to start printing using only the keyboard on `/`.
- **Expected:** Keyboard users can press `Enter`/`Space` on a focused power button control and rotate with arrow keys.
- **Actual:** Only mouse/touch raycast hits trigger the 3D power button.
- **Root Cause:** Power button exists solely as a Three.js mesh hit target without a parallel semantic `<button>`.
- **User Impact:** Keyboard users cannot even start printing the website from the initial landing screen.
- **Severity:** **Medium**
- **Recommended Solution:** Add a subtle accessible `<button>` trigger synced to `handleTogglePrint` (visually subtle or focus-revealed) so `Tab` + `Enter` always starts/pauses printing.
- **Complexity:** Low

### MEDIUM-04 — Unused Looseleaf Blocks (`10/12`) & Full `globals.css` (`47 KB`) Bloat Repo & Stylesheet
- **Location:** `src/components/blocks/*`, `src/app/globals.css`
- **Issue:** 10 of 12 installed Looseleaf blocks (`announcement-bar`, `cta-01`, `faq-01`, `features-01`, `footer-01`, `landing-hero-01`, `landing-hero-02`, `logos-01`, `newsletter-01`, `pricing-01`) are not imported anywhere in `src/app/` or `src/components/`.
- **Reproduction:** Inspect unused blocks check output.
- **Expected:** Only active blocks kept or explicitly documented for future use.
- **Actual:** Extra repo files and Tailwind scan overhead.
- **Root Cause:** Installed exploratory set during initial Looseleaf setup.
- **User Impact:** Slightly longer build/Tailwind scan time and larger repo footprint.
- **Severity:** **Medium**
- **Recommended Solution:** Remove unused blocks if not planned, or move them out of active `src/` scanning.
- **Complexity:** Low

### MEDIUM-05 — No Error Boundary Around `<Printer3D />` or `html-to-image` Capture Failures
- **Location:** `src/components/printer-shell.tsx`
- **Issue:** If `toCanvas()` fails on a browser/extension that blocks SVG `foreignObject`, errors are only logged to `console.error`, leaving blank thermal paper with no user-facing retry or standard HTML fallback button.
- **Reproduction:** Trigger a `toCanvas` rejection in DevTools.
- **Expected:** Clear fallback message or automatic switch to readable HTML `<Paper>` mode.
- **Actual:** Silent console error and blank paper placeholder.
- **Root Cause:** `catch (err)` only calls `console.error(...)`.
- **User Impact:** Broken experience on strict privacy browsers (e.g., certain Brave/Firefox configurations).
- **Severity:** **Medium**
- **Recommended Solution:** Add a React Error Boundary and `captureFailed` state that cleanly falls back to rendering the normal interactive Looseleaf HTML `<Paper>` directly.
- **Complexity:** Low

### MEDIUM-06 — `routeCacheRef` Disposes Textures Without Invalidating on `window.devicePixelRatio` Change
- **Location:** `src/components/printer-shell.tsx`
- **Issue:** Moving a browser window from a 1× external monitor to a 2× Retina display keeps the previously cached lower-res texture tiles until a manual refresh or tier change.
- **Reproduction:** Drag browser window across displays with different DPR.
- **Expected:** Re-capture smoothly on significant DPR change.
- **Actual:** Previously cached DPR tiles stay active.
- **Root Cause:** Cache key is `${pathname}|${tier}|${theme}` without DPR bucket.
- **User Impact:** Slightly softer text when moving from 1× to Retina display.
- **Severity:** **Medium**
- **Recommended Solution:** Include a rounded DPR bucket in the cache key or clear cache on `matchMedia('(resolution: ...)')` change.
- **Complexity:** Low

### LOW-01 — `printer-3d.tsx` (`948` lines) & `printer-shell.tsx` (`536` lines) Are Monolithic
- **Location:** `src/components/printer-3d.tsx`, `src/components/printer-shell.tsx`
- **Issue:** Scene setup, geometry builders, procedural canvas textures, camera controller, raycasting, animation loop, and cleanup all live in one 948-line file.
- **Expected:** Modular separation matching `step.md`'s architecture (`Scene`, `Model`, `Camera`, `PaperRoll`, `TexturePipeline`).
- **Actual:** Single large file makes incremental changes harder to review and test.
- **Root Cause:** Rapid iterative feature prototyping.
- **User Impact:** Maintainability friction for future edits.
- **Severity:** **Low**
- **Recommended Solution:** Extract `paper-grain.ts`, `printer-model.ts`, and `camera-controller.ts` helpers in Phase 3.
- **Complexity:** Medium

### LOW-02 — `ignoreBuildErrors: true` & `ignoreDuringBuilds: true` in `next.config.ts`
- **Location:** `next.config.ts`
- **Issue:** TypeScript and ESLint errors are skipped during `npm run build`, relying on manual `npx tsc --noEmit`.
- **Expected:** Strict CI/build-time type safety.
- **Actual:** Production builds bypass type validation.
- **Root Cause:** Set during initial scaffold.
- **User Impact:** Risk of deploying undetected type regressions if `tsc` isn't run manually.
- **Severity:** **Low**
- **Recommended Solution:** Set `typescript.ignoreBuildErrors: false` after confirming clean Looseleaf UI type checks.
- **Complexity:** Low

### LOW-03 — No Automated Telemetry / Core Web Vitals Reporting
- **Location:** `src/app/layout.tsx`
- **Issue:** Zero Web Vitals (`reportWebVitals`) or JS exception monitoring hooks exist.
- **Expected:** Lightweight privacy-safe error/vitals logging hook ready for production monitoring.
- **Actual:** No observability into real-user FPS, WebGL context loss, or capture failures.
- **Root Cause:** Not yet added.
- **User Impact:** Blind spots in production health.
- **Severity:** **Low**
- **Recommended Solution:** Add lightweight client-side error/WebGL-loss logger in Phase 4.
- **Complexity:** Low

---

## Summary Counts

| Severity | Count | Issue IDs |
|---|---|---|
| **Critical** | **4** | `CRITICAL-01`, `CRITICAL-02`, `CRITICAL-03`, `CRITICAL-04` |
| **High** | **6** | `HIGH-01`, `HIGH-02`, `HIGH-03`, `HIGH-04`, `HIGH-05`, `HIGH-06` |
| **Medium** | **6** | `MEDIUM-01`, `MEDIUM-02`, `MEDIUM-03`, `MEDIUM-04`, `MEDIUM-05`, `MEDIUM-06` |
| **Low** | **3** | `LOW-01`, `LOW-02`, `LOW-03` |
| **Total** | **19** | — |
