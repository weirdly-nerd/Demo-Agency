# PERFORMANCE ISSUES REPORT

Derived from [COMPLETE_UX_PERFORMANCE_AUDIT.md](./COMPLETE_UX_PERFORMANCE_AUDIT.md).

## Measured Static Export Baseline (`out/`)
- **Total size:** `12.37 MB`
- **JavaScript:** `2,678.7 KB` (`/` First Load JS: `548 kB`)
- **CSS:** `169.9 KB` (`src/app/globals.css`: `47,258 B` / `1,261` lines)
- **Fonts:** `237.8 KB`
- **HTML pages:** `24`

## Performance Issues

| ID | Severity | Location | Measured Impact | Recommended Fix |
|---|---|---|---|---|
| `CRITICAL-04` | Critical | `layout.tsx`, `printer-shell.tsx` | `three` + `html-to-image` bundled eagerly on every route (`548 kB` First Load JS on `/`). | Dynamically import `Printer3D` (`ssr: false`) and lazy-import `html-to-image`. |
| `HIGH-01` | High | `public/printer*.png` | **2,082.8 KB** (~`16.8%` of `out/`) unused PNG files shipped. | Delete legacy `public/printer*.png` files. |
| `HIGH-02` | High | `printer-3d.tsx` (`animate()`) | Unconditional 60–120 FPS `requestAnimationFrame` even when tab is hidden. | Add `visibilitychange` pause/resume and demand-based rendering when idle. |
| `HIGH-03` | High | `printer-shell.tsx` | Full-document `toCanvas()` re-run on every interactive button click. | Per-section texture caching & selective tile invalidation. |
| `HIGH-04` | High | `package.json` | Unused `framer-motion` runtime dependency (`0` imports in app/components); `@types/three` in `dependencies`. | Audit `ui/`/`blocks/` and prune unused deps; move `@types/three` to `devDependencies`. |
| `MEDIUM-04` | Medium | `src/components/blocks/*` | `10 / 12` unused Looseleaf blocks inflate repo & Tailwind scan overhead. | Prune unused blocks if not planned. |
| `MEDIUM-06` | Medium | `printer-shell.tsx` | Cached tiles ignore `devicePixelRatio` changes when moving between displays. | Add DPR bucket to cache key or clear cache on DPR change. |
| `LOW-03` | Low | `layout.tsx` | No Web Vitals / error monitoring hook. | Add lightweight `reportWebVitals` & exception hook. |
