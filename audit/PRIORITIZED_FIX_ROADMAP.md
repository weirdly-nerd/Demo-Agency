# PRIORITIZED FIX ROADMAP (PHASES 2–4)

Derived from [COMPLETE_UX_PERFORMANCE_AUDIT.md](./COMPLETE_UX_PERFORMANCE_AUDIT.md).  
*Per `step.md`, Phase 1 stops here for review before modifying application code.*

## Wave 1 — Critical Accessibility, Reliability & Core Conversion (Do First)
1. **`CRITICAL-03` (Low–Medium):** Add `webglcontextlost`/`webglcontextrestored` handling + React Error Boundary with clean HTML `<Paper>` fallback.
2. **`CRITICAL-01` (High):** Expose a real accessible semantic layer (keyboard-navigable links, buttons, headings, landmarks) alongside the 3D paper experience so screen-reader & keyboard users have full access.
3. **`CRITICAL-02` (Medium–High):** Wire `/contact/` form entry into a live interactive Looseleaf `Sheet`/`Dialog` DOM overlay (and document backend email/DB endpoint status).
4. **`MEDIUM-03` (Low):** Add a focusable keyboard-accessible power-button control to start/pause printing.

## Wave 2 — Bundle Size, Speed & WebGL Efficiency
5. **`CRITICAL-04` (Medium):** Dynamically import `<Printer3D />` (`ssr: false`) and lazy-import `html-to-image` to shrink initial First Load JS across all routes.
6. **`HIGH-01` (Low):** Delete unused `public/printer*.png` files (`-2.08 MB` from `out/` and `gh-pages`).
7. **`HIGH-02` (Low):** Add `visibilitychange` pause/resume + demand-based idle rendering in `printer-3d.tsx`.
8. **`HIGH-03` (Medium–High):** Move from full-document `toCanvas()` re-capture to per-section texture invalidation.
9. **`HIGH-04` (Low):** Prune unused `framer-motion` (after verifying `ui/`/`blocks/` usage) and move `@types/three` to `devDependencies`.

## Wave 3 — UX Polish, SEO & Hygiene
10. **`HIGH-05` (Low):** Add `role="status" aria-live="polite"` status announcements.
11. **`HIGH-06` (Low):** Remove or clearly label `/studio/` static preview.
12. **`MEDIUM-01` (Low–Medium):** Add unique per-page `metadata`, `sitemap.ts`, and `robots.ts`.
13. **`MEDIUM-02` (Low–Medium):** Raise mobile capture text legibility floor and consider pinch-to-zoom inspection.
14. **`MEDIUM-05` (Low):** Add visible HTML fallback / retry UI when `toCanvas()` fails.
15. **`MEDIUM-06` (Low):** Add DPR bucket to `routeCacheRef` key.
16. **`MEDIUM-04` (Low):** Prune unused `10/12` Looseleaf blocks if not planned.
17. **`LOW-01`, `LOW-02`, `LOW-03` (Low–Medium):** Modularize `printer-3d.tsx`, re-enable `ignoreBuildErrors: false`, and add lightweight Web Vitals/error reporting.
