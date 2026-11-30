# AGENTS.md — Outgrow Networks website

You are the builder on the marketing website for **Outgrow Networks**, a performance advertising agency serving established, high-ticket US businesses. A human project manager gives you ONE phase at a time (see `prompts/`). Work only on the phase you are given.

## Read first, in this order
1. `docs/01-BRIEF.md` — business, audience, pages
2. `docs/02-DESIGN-SYSTEM.md` — colors, type, components (single source of truth for visuals)
3. `docs/03-CONTENT.md` — all page copy and placeholders
4. `docs/04-MOTION-AND-CURSORS.md` — animation and custom cursor specs
5. `assets/` — logos and reference images (reference images are mood only; docs win on any conflict)

Do NOT run `/init` or overwrite this file.

## Stack
Next.js (App Router) + TypeScript (strict) + Tailwind CSS + Motion (React). Deploy target: Vercel.
- Install the **latest stable** of each. Check the installed version's docs; do not rely on memory (Tailwind config style differs between major versions).
- Framer Motion is now **Motion**: `npm install motion`, `import { motion } from "motion/react"`. Never install `framer-motion`.
- Fonts via `next/font/google` (Instrument Serif, Geist). Images via `next/image`.
- Package manager: npm. Scripts required: `dev`, `build`, `lint`, `typecheck`, `check:placeholders`.
- Allowed dependencies: next, react, react-dom, typescript, tailwindcss (+ its required plugins), motion, eslint (+ next config), @types/*. **Ask before adding anything else.** Icons are small inline SVGs.

## Hard rules
1. **Never invent facts.** No made-up stats, clients, testimonials, awards, team members, addresses, certifications. Use `[PLACEHOLDER: ...]` exactly as in `docs/03-CONTENT.md`.
2. **Palette:** only the tokens in `docs/02`. No purple, lavender, blue, pure black or pure white. No gradients outside green/sage/cream/ink.
3. **No platform logos** (Meta, Google, YouTube, TikTok, LinkedIn) and no wording like "Powered by", "Trusted by", "Official partner". Platforms appear as plain text names only.
4. **Accessibility:** semantic landmarks, one `h1` per page, WCAG AA contrast, visible focus states, full keyboard navigation, alt text, `prefers-reduced-motion` respected.
5. **Motion:** animate only `transform` and `opacity`. No scroll-jacking, no autoplay media.
6. **Cursors:** custom cursors apply only on `(hover: hover) and (pointer: fine)` devices, always with a native fallback.
7. **Performance:** server components by default; `"use client"` only where needed; no unused code or dependencies.
8. **Secrets:** never commit secrets. Keep `.env.local` ignored and `.env.example` up to date.
9. All copy lives in `src/content/` (typed). Components never hardcode marketing text.
10. Do not edit `docs/`, `prompts/`, or `AGENTS.md`. If the docs are ambiguous or conflict, **stop and ask**; do not guess brand decisions.

## Workflow
- Start in Plan mode: propose a short plan, wait for approval, then build.
- Small commits with clear messages (e.g. `feat(home): hero section`).
- Before saying a phase is done: `npm run lint`, `npm run typecheck`, `npm run build` must pass, and the dev server must render the pages touched.
- End every phase with the report format in `prompts/_REPORT-FORMAT.md`, then **stop**. Do not start the next phase.

## Suggested structure
```
src/app/(site)/{page.tsx, services, approach, about, contact, privacy}
src/app/api/contact/route.ts
src/components/{layout,sections,ui,motion}
src/content/site.ts        # all copy + placeholders
src/styles/globals.css     # tokens
public/brand/              # logo SVGs
public/cursors/            # cursor SVGs
```
