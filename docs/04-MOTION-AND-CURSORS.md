# 04 — Motion and Custom Cursors

## Principles
Subtle, premium, on-theme (sage on deep green). Motion supports reading; it never blocks it. Use Motion (`motion/react`). Honor reduced motion: wrap the app in `<MotionConfig reducedMotion="user">` and make every effect degrade to a static state. Animate only `transform` and `opacity`. Prefer `LazyMotion` + `m` components to keep the bundle small.

Defaults: ease `[0.22, 1, 0.36, 1]`, reveal duration 0.6s, distance 24px, stagger 0.08s, `viewport={{ once: true, amount: 0.2 }}`.

## Effects
1. **Scroll reveal:** sections and their children fade in and rise 24px once. Reusable `<Reveal>`.
2. **Hero headline:** reveal word by word (0.06s stagger). The italic accent word fades into sage last.
3. **Hero background:** slow drifting sage glow (≤10% opacity, 24–30s loop, transform only). Hero stripes may shift very slightly on scroll (parallax ≤24px).
4. **Buttons/links:** 200ms hover lift (-2px); arrow nudges 3px right; underline draws on text links.
5. **Approach line:** connecting line draws itself (scale/`pathLength`) as steps enter view; each step number fades in with it.
6. **Stat card:** sparkline draws in once. Count-up runs once on enter **only when the value is real numeric data** (placeholders show static text).
7. **Header:** background and blur fade in after ~40px scroll.
8. **Page transitions:** none (keep it fast and simple).

## Reduced motion
Static final states: no movement, no drawing, no glow drift. Content fully visible.

## Custom cursors
Reference: `https://creativerealmdesigns.com/` trailing ring + dot follower. Implemented in `src/components/ui/custom-cursor.tsx` and mounted once in `src/app/layout.tsx`.

Style: 32px ring (`--blue-500` at 50% border, 6% fill) trails the pointer with a 0.28 lerp, plus a 5px `--blue-500` dot at the pointer. The native cursor stays visible as the fallback.

| State | Applies to | Ring | Dot |
|---|---|---|---|
| Rest | everywhere | 1.5px blue border, 6% blue fill | 5px `--blue-500` |
| Hover | `a, button, input, textarea, select, [role="button"], .interactive, [data-cursor-interactive], summary, label` (excluding disabled) | scale 1.4, `--blue-500` border, 14% fill | scale 0.5, `--blue-600` |
| Click | any pointer down | scale 0.9, `--blue-600` border, 18% fill | scale 1.3 |

Rules:
- Enabled only when `(hover: hover) and (pointer: fine)` matches and `prefers-reduced-motion: reduce` does not; re-evaluates on media-query change.
- Hidden on coarse pointers / viewports ≤768px and under reduced motion. Native cursor remains visible.
- Keep native `not-allowed`/`progress` for disabled/busy states (`[disabled]`, `[aria-disabled="true"]`, `[aria-busy="true"]`).
- Hide the overlay when the pointer leaves the document or the tab is hidden.
- Touch devices and keyboard users keep native behavior. Nothing relies on the cursor to convey meaning.
- Dev test page: `/dev/cursors` (dev-only).

## Loading state
Browsers cannot animate custom cursors. Build a `<Spinner />` component: a sage ring (on dark) or green-900 ring (on cream) with the logo mark inside, rotating slowly. Use it in the contact form submit button and any pending state. Reduced motion: show static ring plus "Sending…" text.
Skip the "processing arrow with hourglass" cursor.
