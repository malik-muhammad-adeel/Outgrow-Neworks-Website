# Phase 0: Project setup and foundations
Mode: start in Plan, get approval, then Build.

Read `AGENTS.md` and all four files in `docs/`, then look at `assets/`.

## Tasks
1. Scaffold a Next.js (latest stable) App Router project with TypeScript strict and Tailwind CSS in this folder, keeping `AGENTS.md`, `docs/`, `prompts/`, `assets/`, and `public/brand/` intact. Install `motion`.
2. Add scripts: `typecheck` (`tsc --noEmit`) and `check:placeholders` (fails if any `[PLACEHOLDER` string exists under `src/`).
3. Define every color token from `docs/02-DESIGN-SYSTEM.md` in `globals.css` and expose them to Tailwind. Set up Instrument Serif and Geist with `next/font/google` and expose them as `font-serif` and `font-sans`.
4. Create `src/content/site.ts` (typed) with the global copy from `docs/03`.
5. Build `<Logo />` (mark + wordmark, mark-only variant, `currentColor`) using `public/brand/logo-mark.svg`. Generate favicon and app icons from the same SVG.
6. Create the base layout: `html lang="en"`, fonts, dark page background, skip-to-content link, `<MotionConfig reducedMotion="user">`.
7. Add a temporary `/` page that shows the palette swatches, type scale, and logo on dark and cream so the foundations can be reviewed. Mark it temporary.
8. `.gitignore`, `.env.example`, `git init`, first commit.

## Done when
Lint, typecheck, and build pass; the swatch page matches the tokens; the logo renders sharply on both backgrounds. Then report (see `_REPORT-FORMAT.md`).
