# Local implementation and verification

Implemented `/engine`: native WebGL orbital assembly using the existing mark geometry, HTML/SVG fallback, skippable entry, four connected campaign panels, session exploration state/reset, two-mode Growth Simulator, persistent exit, and homepage/footer launch links. The renderer is imported only when Engine mounts. No dependencies were added.

Implemented `/explore`: Growth Blueprint, Service Fit Finder, Creative Decision Lab, Work in Context, and Proof and Methods. The tools use existing service/portfolio records and original illustrative copy. Scope and acceptance criteria are in `EXPLORATION_FEATURES.md`.

Refined the homepage headline and layout, navigation grouping/active states, and branded speed comparison. Removed the announcement divider and fixed scroll-progress strip above navigation. Preserved the actual PageSpeed form and service. Added `/engine` and `/explore` to the sitemap and route metadata.

## Run locally

Normal environment: `npm.cmd run dev`.

For this restricted environment: `npm.cmd run dev:offline` starts a Webpack preview at port 3100 with an explicitly named test font fixture. It uses local Arial in place of downloaded Google Fonts; it does not validate production font loading. Production font configuration remains unchanged.

- `npm.cmd run lint`
- `npm.cmd run typecheck`
- `npm.cmd run test:engine`
- `npm.cmd run build:offline`
- `npm.cmd run test:browser:offline` (requires the offline build; no running server needed)

The disk-backed browser harness fulfills requests from `.next` and `public`. It tests real built JavaScript, HTML, styles and images, but cannot establish live HTTP status handling, server middleware behavior, actual network performance or external service availability.

## Verification evidence

- Simulator: four automated tests cover the specified fixture, reverse mode/round trip, invalid input, overflow, zero spend, percentage boundaries and display-only rounding.
- Browser journeys: 1440x900, 768x1024, 390x844 and 844x390; intro skip, arbitrary system order, both feedback paths, campaign propagation, simulator mode changes and invalid input, contact destination, reload, homepage/footer entry, Back/Forward, repeated exit and all five exploration tools.
- Extended browser checks: keyboard activation and Escape focus restoration; 40 rapid selections; hidden-render pause; WebGL context loss and fallback; renderer cleanup on exit; no renderer chunk requested by home; mobile navigation; 360/390/768/1440 overflow; built public/detail/404 content, sitemap and metadata.
- Speed form: success and seven error states via intercepted fixtures, plus replay. No live PageSpeed request or contact/newsletter submission was sent.
- Screenshot evidence: `artifacts/verification/engine-{overview,system,simulator}-{1440,768,390,844}.png`, `home-*.png`, `explore-*.png`, `fallback-reduced.png`, `speed-comparison.png`.
- Detailed machine results: `artifacts/verification/results.json` and `extended-results.json`.

## Environment limitations

The original `npm.cmd run build` fails in Turbopack's CSS child-process connection before application verification. The Webpack alternate successfully compiles the site, but production Google Fonts downloads are denied (EACCES). The explicit offline font fixture allows a full production-mode Webpack build without weakening types or changing production fonts.

Chromium launches, but HTTP navigation to localhost is denied (ERR_NETWORK_ACCESS_DENIED). Therefore live HTTP/API smoke tests and Lighthouse network/performance auditing remain unverified. No performance score is claimed. Fonts and visual screenshots use the offline fallback; final production-font comparison must be checked in an unrestricted local environment. No before-change screenshots were captured.

The configured canonical origin remains the existing `https://outgrownetworks.com`; owner confirmation, actual email delivery, PageSpeed credentials, and reviewed legal text remain launch dependencies. No deployment, push, commits or external form submission were performed.

The placeholder audit exits successfully but reports existing demo email, phone, social URLs, SEO text, budget ranges and testimonials. These were not invented or replaced in this work and still require owner verification before launch. The separately loaded renderer chunk is 4,038 bytes before compression in the verified build; this is a bundle-size observation, not a Lighthouse or real-user performance score.

Final restoration check: `node scripts/verify-restoration.mjs` passed. It verifies simulator access directly from the intro and return to the footer's saved entry scroll position with keyboard focus restored. The assertion measures the position saved at click time, accounting for browser automation scrolling the link into view. On resumption, the prior implementation was already committed as 79bb79e; this session preserved that commit and made no push or deployment.

Hydration repair: removed the page-wide observer that mutated attributes inside not-yet-hydrated Suspense boundaries. Each Reveal now observes its own element after hydration and owns its pending state through React. Lint, typecheck and offline production build passed. `node scripts/verify-hydration.mjs` passed console hydration checks and scroll-reveal visibility on Home, Services and Approach, including reload and reduced motion, using the documented disk-backed browser harness.
Engine rotation: added pointer-drag full horizontal rotation, vertical tilt, arrow keys, Home/reset controls and grab cursor. Lint, typecheck, offline build and scripts/verify-rotation.mjs passed; browser verification checks visible rotation and reset shader angles under reduced motion.
