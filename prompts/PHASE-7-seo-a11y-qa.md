# Phase 7: SEO, accessibility, performance, QA
Mode: Plan first, then audit and fix.

## Tasks
1. Metadata per page, Open Graph and Twitter cards (brand-card placeholder image), `sitemap.xml`, `robots.txt`, canonical URLs from an env var, Organization JSON-LD with placeholders only.
2. Accessibility audit: automated (axe or Lighthouse) plus manual keyboard pass; fix issues. Check contrast for every token pair.
3. Performance: Lighthouse on Home and Contact (mobile). Aim for 90+ in all four categories; list anything below and why.
4. Responsive pass at 390 / 768 / 1024 / 1440; reduced-motion pass; no console errors.
5. Remove temporary pages (`/` swatch leftovers if any, `/dev/cursors` from production).
6. Run `npm run check:placeholders` and list every remaining placeholder (these are expected; they are the owner's to-do list).

## Done when
Audit results are reported with before/after scores and a clear list of remaining owner to-dos. Then report.
