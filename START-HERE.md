# Outgrow Networks: handoff package (start here)

## What this is
Everything OpenCode needs to build the Outgrow Networks website, one phase at a time, plus a checklist for you to review each phase.

## Contents
- `AGENTS.md`: rules the agent follows (OpenCode reads this automatically)
- `docs/`: brief, design system, content, motion and cursor specs
- `prompts/`: one prompt per phase (paste the file contents into OpenCode)
- `assets/`: logos and reference images (mood only; docs win)
- `public/brand/`: master logo SVG (rebuilt from your approved logo; 99.7% match)
- `REVIEW-CHECKLIST.md`: how to check each phase

## Setup (once)
1. Create a project folder, unzip this package into it, and run `git init`.
2. Install OpenCode (see opencode.ai for the current instructions) and run `opencode` inside the folder.
3. Connect a model provider (`/connect`). Pick a strong model; one that can read images is better, but the written docs are complete without them.
4. **Do not run `/init`**: AGENTS.md is already written.

## Each phase
1. Open `prompts/PHASE-N-....md`, copy its contents into OpenCode.
2. OpenCode's **Plan** mode asks before editing (Tab switches Plan and Build). Read the plan, approve it, then let it build.
3. Run the review checklist. Send me the agent's report and screenshots.
4. I'll confirm or write a fix prompt. Only then start the next phase.

## Order
0 Setup → 1 Layout shell → 2 Home → 3 Inner pages → 4 Motion → 5 Cursors + spinner → 6 Contact form → 7 SEO/a11y/QA → 8 Deploy

## Decisions I made that you can change (tell me)
- Fonts: Instrument Serif (headlines) + Geist (text), matching the lavender concept's style.
- Derived colors: `green-800`, `sage-200`, `cream-200`.
- Hero art: built from the logo's stripes (no stock or 3D imagery).
- Platforms shown as plain text, not logos.
- Contact form budget ranges and the "How we report" cadence are proposals.
- Future services (SEO, content, etc.) are not advertised yet.

## You still need to supply
Contact email, privacy policy (lawyer-reviewed), contact-form destination, real stats and case studies when you have them, founder story and photo, OG image. Vercel Pro is required for the live commercial site.
