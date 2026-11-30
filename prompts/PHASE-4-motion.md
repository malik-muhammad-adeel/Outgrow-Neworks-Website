# Phase 4: Motion
Mode: Plan first. Implement exactly `docs/04-MOTION-AND-CURSORS.md` (Principles, Effects, Reduced motion).

## Tasks
1. Shared helpers: `<Reveal>`, word-by-word headline component, count-up (numeric values only), draw-in helper for lines/sparkline. Use `LazyMotion` + `m`.
2. Apply to Home first, then inner pages: scroll reveals, hero headline, hero glow, button hover, approach line, stat-card sparkline, header scroll state.
3. Respect reduced motion: test with the OS setting or DevTools emulation; everything must be visible and static.

## Constraints
Only `transform` and `opacity`. No layout shift (CLS). No scroll-jacking. Keep client components small and isolated.

## Done when
Animations feel subtle and consistent, reduced-motion works, no console errors, no CLS regression. Then report.
