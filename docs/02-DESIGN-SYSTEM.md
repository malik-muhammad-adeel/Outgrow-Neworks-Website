# 02 — Design System

Mood: premium, calm, confident. **Deep green and cream with sage accent, plus new brand blue.** Colors come from the green concept and the logo only. The lavender concept is a reference for layout, type style, and text treatment only (ignore its colors).

## Color tokens (define in `globals.css`, expose to Tailwind)
| Token | Hex | Use |
|---|---|---|
| `ink-950` | `#07100B` | Dark page background |
| `green-950` | `#012815` | Deepest green, cursor fill, text on cream |
| `green-900` | `#053422` | Brand/logo green, cards on dark, buttons on cream |
| `green-800` | `#0B4A31` | Derived: borders, hover on dark surfaces, hero shapes |
| `sage-300` | `#B2D0B2` | Accent: primary button on dark, italic accent word, highlights |
| `sage-200` | `#CBE0CB` | Derived: accent hover |
| `cream-100` | `#FCF4E3` | Light sections, text on dark, logo on dark |
| `cream-200` | `#F1E8D2` | Derived: alt surface and borders on cream |
| `--blue-500` | `#3B82F6` | New brand blue: links, interactive elements, cursors |
| `--blue-600` | `#2563EB` | Derived: blue hover, active states |

Derived tokens (`green-800`, `sage-200`, `cream-200`) may be tuned by eye; keep them in the same hue family.

Text on dark: `cream-100`; muted = cream-100 at 70%.
Text on cream: `green-950`; muted = green-900 at 75%.
Sage is **never** used as text color on cream (too low contrast). Verify every text/background pair meets WCAG AA.
Hairline borders: dark `cream-100/12%`, cream `green-950/12%`.

## Typography
- Display (headlines): **Instrument Serif** (regular + italic) via `next/font/google`.
- Sans (nav, body, UI): **Geist** via `next/font/google`.
- If either is unavailable, fall back to Newsreader (serif) / Inter (sans) and report it.
- Signature treatment: large serif headline with **one italic accent word** (sage on dark, `green-900` on cream), e.g. "Advertising that turns spend into *growth.*"

| Role | Spec |
|---|---|
| H1 | Serif, `clamp(3.25rem, 9vw, 7.5rem)`, line-height 0.95, tracking -0.02em |
| H2 | Serif, `clamp(2.25rem, 5vw, 4.25rem)`, line-height 1.02 |
| H3 | Serif or Geist 500, 1.5–1.75rem |
| Body | Geist 400, 1.0625–1.125rem, line-height 1.6, max width ~62ch |
| Eyebrow | Geist 500, 0.75rem, uppercase, tracking 0.16em |

## Layout
Container max 1240px; side padding 24px (mobile) / 40px (desktop). Section padding 96px (mobile) to 140px (desktop). Mobile-first. Breakpoints: 390, 768, 1024, 1440 must all look intentional.

## Shape
Buttons: pill (fully rounded). Cards: 24px radius, 1px hairline border. No heavy shadows; depth comes from layered surfaces (ink-950 → green-950 → green-900). **Cursor: trailing `--blue-500` ring + dot; `--blue-600` on hover/active.**

## Components
- **Button primary (on dark):** sage-300 fill, ink-950 text. Hover: sage-200 + 2px lift + arrow nudges right 3px.
- **Button primary (on cream):** green-900 fill, cream-100 text.
- **Button secondary:** transparent, 1px outline at 30% of text color, same hover behavior.
- Min height 48px, arrow "→" as inline SVG, visible focus ring (2px, 3px offset, sage on dark / green-900 on cream).
- **Header:** transparent over hero; logo mark (28px) + "Outgrow Networks" wordmark (Geist 500, 18px); nav links 14px; secondary-style CTA pill. After scroll: ink-950 at 80% with backdrop blur. Mobile: full-screen menu, focus-trapped, Escape closes.
- **Section:** wrapper with `variant="dark" | "cream" | "cream-alt"` that sets background, text, and border tokens.
- **Stat card (hero):** green-950/60% surface, hairline border, 24px radius; sage sparkline (inline SVG), big serif figure, tiny label. Content is placeholder (see `docs/03`).
- **Platform strip:** label + five plain-text names, hairline top/bottom borders.
- **Approach steps:** four numbered items (01–04) joined by a thin connecting line (vertical on mobile, horizontal on desktop).
- **Service cards:** cream surface (on cream-alt sections), 24px radius, number, title, one line.
- **Form fields:** 48px min height, hairline border, visible labels, inline error text, clear focus state.

## Hero visual (no stock/3D imagery)
Build from the brand itself: oversized logo-mark stripes (geometry from `public/brand/logo-mark.svg`) bleeding off the right edge in `green-900` and `green-800`, with sage hairline accents at ~20% opacity, plus a soft radial sage glow (≤10% opacity). Pure SVG/CSS. The person may later supply custom art to replace it.

## Logo
- Master: `public/brand/logo-mark.svg` (`fill="currentColor"`, viewBox 0 0 807 752). Pre-colored copies: `logo-mark-green.svg` (on cream), `logo-mark-cream.svg` (on dark).
- Build a `<Logo />` component (mark + wordmark; mark-only variant). Use `currentColor`.
- Generate favicon and app icons from the master SVG (cream mark on `green-900` tile). The PNGs in `assets/brand/` are references only.
- Minimum mark size: 20px. Clear space around the mark: at least one stripe-width.
