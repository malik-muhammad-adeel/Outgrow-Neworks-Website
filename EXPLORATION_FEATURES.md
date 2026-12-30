# Exploration tools: scope and acceptance

Existing equivalents reviewed: portfolio browsing, package tabs, FAQ, contact, PageSpeed testing and Engine campaign/simulator. Five additions on /explore:

1. Growth Blueprint: goal, stage and constraint produce a conversation agenda; no forecasts. Acceptance: every selection changes the agenda, reset restores defaults, contact link works.
2. Service Fit Finder: challenge and delivery preference narrow existing service records with an explanation. Acceptance: supported combinations map to existing routes, reset works. Distinct from blueprint's planning agenda.
3. Creative Decision Lab: inspect message hierarchy for discovery versus evaluation intent using a fictional workshop example; no campaign metrics. Acceptance: intent changes both layouts and rationale, keyboard comparison works. Distinct from Engine's consultation campaign.
4. Work-in-Context Viewer: inspect existing approved project screenshots alongside their supplied descriptions, with selectable gallery frames. No invented before/after work or performance improvements. Acceptance: project/frame selection updates image and alt text; concept labels retained.
5. Proof and Methods Index: filter existing portfolio records by concept/non-concept and show available asset/link evidence, with missing outcome evidence explicitly identified. Acceptance: filters work, all links resolve to existing records; no certifications or results inferred from screenshots.

All tools: client-side state only; no personal data collection, tracking or new services. Semantic labels, native controls, 44px targets, stacked mobile layout, visible focus and no required animation. Images use Next Image and are loaded on demand. Inputs: existing services/portfolio plus original educational copy. Likely files: src/content/explore.ts, src/components/explore/*, src/app/(site)/explore/page.tsx. Verify with lint/types/build and browser interaction tests.
