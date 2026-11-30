# Review checklist (use after every phase)

## Always
- [ ] `npm run lint`, `npm run typecheck`, `npm run build` all pass.
- [ ] Open the pages touched at 390px, 768px, and 1440px wide. Nothing overflows or overlaps.
- [ ] Press Tab through the page: focus is always visible and the order makes sense.
- [ ] Colors: only green, sage, cream, and ink. No purple, blue, pure black, or pure white.
- [ ] No invented numbers, clients, or testimonials. Placeholders still read `[PLACEHOLDER: ...]`.
- [ ] No platform logos, no "Powered by" / "Trusted by".
- [ ] Agent stopped at the phase end and gave the report.

## By phase
- **0:** swatches match the token table; logo is sharp on dark and cream; fonts load (Instrument Serif + Geist).
- **1:** mobile menu opens/closes with keyboard and Escape; header turns solid on scroll; all routes load.
- **2:** the page alternates dark and cream as in the brief; hero headline has one italic accent word; the stat card is clearly placeholder.
- **3:** every page has one `h1`, consistent styling, and a CTA; no mention of future services.
- **4:** motion is subtle; turn on "reduce motion" in your OS and confirm the page is fully static and readable; no jumpiness while scrolling.
- **5:** click tiny targets (links, checkboxes) and confirm the click lands at the tip of the arrow/finger; test on a phone (native touch behavior); try Safari/Firefox yourself.
- **6:** submit empty, invalid, and valid forms; honeypot field is hidden from people; success and error messages appear.
- **7:** Lighthouse 90+ (mobile) or a clear explanation; sitemap and robots load; list of remaining placeholders is complete.
- **8:** preview URL works on phone and desktop; env vars set; Vercel plan is Pro before launch.

## What to send me after each phase
1. The agent's report.
2. Screenshots (390 and 1440 wide) of the pages touched.
3. Anything that looks off, even slightly.
I will review against the docs and write any fix prompts or the next step.

## If the agent goes off track
Say: "Stop. Re-read AGENTS.md and docs/0X, then list what you changed that contradicts them and revert it." Or paste the problem and screenshot to me and I'll write the correction prompt.
