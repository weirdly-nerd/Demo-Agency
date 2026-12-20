# ACCESSIBILITY REPORT

Derived from [COMPLETE_UX_PERFORMANCE_AUDIT.md](./COMPLETE_UX_PERFORMANCE_AUDIT.md).

## Current Positive Signals
- `prefers-reduced-motion` is respected inside `printer-3d.tsx` (dampens vibration and eases transitions to instant).
- `aria-label` is present on the 3D container, theme switcher, and navigation landmarks.
- `htmlFor` / `id` associations are present on `/contact` form inputs.
- Semantic HTML (`<article>`, `<header>`, `<nav>`, `<footer>`, heading hierarchy) exists in the React source DOM.

## Accessibility Deficiencies

| ID | Severity | WCAG Area | Issue | Recommended Fix |
|---|---|---|---|---|
| `CRITICAL-01` | Critical | 2.1.1 Keyboard / 4.1.2 Name, Role, Value | Entire semantic DOM sits inside `aria-hidden="true"` off-screen (`left: -10000px`). Invisible to screen readers and unreachable by keyboard. | Expose a real semantic accessibility tree (visually-hidden or live overlay layer) synced with active route & scroll. |
| `CRITICAL-02` | Critical | 2.1.1 Keyboard / 3.3.1 Form Entry | Contact form fields are non-editable inside the WebGL texture capture. | Render real interactive form controls in a native DOM `Sheet`/`Dialog` or overlay. |
| `HIGH-05` | High | 4.1.3 Status Messages | Print progress, capture status, and form confirmation lack `aria-live="polite"`. | Add `role="status" aria-live="polite"` live regions. |
| `MEDIUM-03` | Medium | 2.4.1 Bypass Blocks / 2.1.1 Keyboard | No skip-to-content link and no keyboard-focusable trigger for the 3D power button. | Add a focusable semantic button synced to `handleTogglePrint` and keyboard rotation shortcuts. |
