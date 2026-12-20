# UX ISSUES REPORT

Derived from [COMPLETE_UX_PERFORMANCE_AUDIT.md](./COMPLETE_UX_PERFORMANCE_AUDIT.md).

| ID | Severity | Location | Summary | Recommended Fix |
|---|---|---|---|---|
| `CRITICAL-02` | Critical | `src/app/contact/page.tsx` + `printer-shell.tsx` | Contact form inputs/selects cannot be visibly typed into or opened via the WebGL texture capture; no backend persistence yet. | Open a native DOM `Sheet`/`Dialog` form overlay on `/contact/` or field click. |
| `HIGH-03` | High | `src/components/printer-shell.tsx` | Filter/accordion/theme clicks trigger a full-document `toCanvas()` re-capture, introducing main-thread delay. | Switch to per-section texture capture/invalidation. |
| `HIGH-05` | High | `printer-shell.tsx`, `contact/page.tsx` | Missing `aria-live` state feedback for capture progress, print progress, and form success. | Add `role="status" aria-live="polite"` regions. |
| `HIGH-06` | High | `src/app/studio/page.tsx` | `/studio/` displays Looseleaf demo analytics publicly without auth or a disclaimer. | Remove from public static export or mark clearly as a static UI preview. |
| `MEDIUM-01` | Medium | `src/app/*/page.tsx` | All sub-pages share homepage `<title>` and `<meta name="description">`. | Add per-route `metadata`, `sitemap.ts`, and `robots.ts`. |
| `MEDIUM-05` | Medium | `src/components/printer-shell.tsx` | `toCanvas()` capture errors fail silently in `console.error`, leaving blank paper. | Add `captureFailed` state + Error Boundary with readable HTML `<Paper>` fallback. |
