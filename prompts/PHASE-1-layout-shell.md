# Phase 1: Layout shell and core components
Mode: Plan first. Read `docs/02-DESIGN-SYSTEM.md` (Components) again.

## Tasks
1. `<Container>` and `<Section variant="dark|cream|cream-alt">` (sets background, text, border, and focus tokens).
2. `<Button>` (primary and secondary, dark and cream contexts, as `<a>`/`next/link` or `<button>`) with the arrow icon and focus ring. **No animation yet.**
3. `<Header>`: logo, nav (Services, Approach, About, Contact), "Book a strategy call" pill. Transparent on top of dark hero; solid blurred after scroll (simple, no library). Mobile: full-screen menu, focus trap, Escape to close, scroll lock, accessible button labels.
4. `<Footer>` per the brief and content doc.
5. Shared page layout using Header + Footer. Active nav state.
6. Create empty placeholder routes: `/services`, `/approach`, `/about`, `/contact`, `/privacy` (each with an `h1` from the content doc).

## Done when
All routes navigate, keyboard-only navigation works including the mobile menu, layout is correct at 390 / 768 / 1440. Then report.
