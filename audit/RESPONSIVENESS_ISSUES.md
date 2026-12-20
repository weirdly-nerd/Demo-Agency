# RESPONSIVENESS ISSUES REPORT

Derived from [COMPLETE_UX_PERFORMANCE_AUDIT.md](./COMPLETE_UX_PERFORMANCE_AUDIT.md).

## Current Responsive Coverage
- Dynamic frustum-based 3D camera controller implemented in `src/components/printer-3d.tsx` (`updateCamera`) targeting `320px` portrait mobile through `2560px+` ultrawide displays.
- Adaptive capture widths implemented in `src/components/printer-shell.tsx`:
  - Mobile (`< 600px`): `420px` capture width, `pixelRatio ≤ 1.15`
  - Tablet (`600–1023px`): `640px` capture width, `pixelRatio ≤ 1.25`
  - Desktop (`≥ 1024px`): `760px` capture width, `pixelRatio ≤ 1.35`
- Touch gesture separation via `touch-pan-y` and top-right `Scroll Mode` / `Rotate On` toggle (`md:hidden`).

## Remaining Responsive Issues

| ID | Severity | Location | Issue | Recommended Fix |
|---|---|---|---|---|
| `MEDIUM-02` | Medium | `printer-3d.tsx` (`updateCamera`) | On narrow portrait screens (`320×568`–`360×800`), fitting the wide `11.68`-unit printer pushes the camera back (`dist ≈ 26–32`), reducing perceived size of small `11px` mono labels. | Increase mobile body/label font floor slightly and support pinch-to-zoom inspection. |
| `CRITICAL-02` | Critical | `contact/page.tsx` | Native mobile virtual keyboard never opens when tapping canvas-rendered contact form inputs. | Open native DOM `Sheet`/`Dialog` form on mobile & desktop. |
| `MEDIUM-06` | Medium | `printer-shell.tsx` | Moving window between 1× and 2× DPR monitors keeps stale lower-DPR tile cache. | Include DPR bucket in cache key. |

> *Testing note:* Browser screenshot matrix across all 13 viewports (`320×568` to `2560×1440`) requires Chrome remote debugging / Playwright in Phase 4.
