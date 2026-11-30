# Phase 5: Custom cursors and loading spinner
Mode: Plan first. Implement the "Custom cursors" and "Loading state" sections of `docs/04-MOTION-AND-CURSORS.md`. Reference image: `assets/reference/cursors-approved.png` (redraw as clean SVG; do not trace pixels).

## Tasks
1. Create `public/cursors/default.svg`, `pointer.svg`, `text.svg` (32×32, explicit width/height, fill `#012815`, outline `#FCF5DF`).
2. Apply with CSS only inside `@media (hover: hover) and (pointer: fine)`, with native fallbacks and the hotspots from the doc.
3. Check the logo mark inside the arrow at real size. If unreadable, simplify and report.
4. Build `<Spinner />` (ring plus logo mark, slow rotation, reduced-motion static fallback).
5. Provide a temporary `/dev/cursors` page (excluded from production build) to test each state on dark and cream backgrounds.

## Done when
Hotspots land correctly on small targets, cursors are visible on both backgrounds, touch devices are unaffected, keyboard users are unaffected. Report the cross-browser results you could test and what still needs a human check (Safari/Firefox).
