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
Source of truth: `assets/reference/cursors-approved.png` (reference only; redraw as clean SVG, do not trace pixels).

Style: flat shapes, fill `#012815`, outline `#FCF5DF` (about 1.5px at 32px), logo mark inside the arrow and the hand (cream, simplified). Works on dark and cream sections without variants.

| Cursor | File | Applies to | Hotspot (at 32×32) |
|---|---|---|---|
| Default arrow | `public/cursors/default.svg` | page | tip, top-left (~1,1) |
| Hand | `public/cursors/pointer.svg` | `a, button, [role="button"], summary, label[for], select` | tip of index finger (~11,1) |
| I-beam | `public/cursors/text.svg` | `input` (text types), `textarea`, `[contenteditable]` | center (16,16) |

Rules:
- Each SVG needs explicit `width="32" height="32"`. Max 32px; never above 128px.
- CSS, applied only inside `@media (hover: hover) and (pointer: fine)`:
  `cursor: url("/cursors/default.svg") 1 1, auto;` with the matching fallbacks `pointer` and `text`.
- Keep native `not-allowed`/`progress` for disabled/busy states.
- If the mark inside the arrow is unreadable at 32px, use a clean arrow there and keep the mark on the hand only. Report the choice.
- Verify hotspots by clicking small targets. Test Chrome, Firefox, Safari. If a browser fails to render an SVG cursor, add PNG at 1x/2x with `image-set()`.
- Touch devices and keyboard users keep native behavior. Nothing relies on the cursor to convey meaning.

## Loading state
Browsers cannot animate custom cursors. Build a `<Spinner />` component: a sage ring (on dark) or green-900 ring (on cream) with the logo mark inside, rotating slowly. Use it in the contact form submit button and any pending state. Reduced motion: show static ring plus "Sending…" text.
Skip the "processing arrow with hourglass" cursor.
