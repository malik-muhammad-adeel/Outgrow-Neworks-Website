# Outgrow Networks

Marketing website for Outgrow Networks. Built with Next.js (App Router), TypeScript (strict), Tailwind CSS 4, and Motion. Deploy target: Vercel.

## Requirements

- Node.js 22 LTS (or newer stable) and npm.

## Local setup

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`. `.env.local` is gitignored; never commit it.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site origin, e.g. `https://outgrownetworks.com` (no trailing slash). Used for metadata, Open Graph, canonical URLs, sitemap and robots. |
| `NOTIFICATION_EMAIL` | Inbox that receives strategy-call leads. Server-only; never displayed on the site. |
| `RESEND_API_KEY` | Resend API key used by `sendLead()` to email leads. Server-only. |
| `EMAIL_FROM` | Sender header, e.g. `Outgrow Networks <onboarding@resend.dev>` until a custom domain is verified in Resend. |

Leads are delivered through [Resend](https://resend.com) from `src/lib/leads.ts`. Without `RESEND_API_KEY` and `NOTIFICATION_EMAIL`, form submissions return an error.

## Email setup (Resend)

1. Create a free Resend account using the **same address** you put in `NOTIFICATION_EMAIL` (the sandbox sender `onboarding@resend.dev` can deliver to the account owner).
2. In Resend, create an API key and paste it into `.env.local` as `RESEND_API_KEY`.
3. Restart `npm run dev` and submit the contact form; the lead should arrive by email.
4. For production, verify your domain in Resend, set `EMAIL_FROM` to an address on that domain, and add all variables in Vercel under **Project Settings → Environment Variables**.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server (includes `/dev/cursors`). |
| `npm run build` | Production build. |
| `npm start` | Serve the production build locally. |
| `npm run lint` | ESLint. |
| `npm run typecheck` | TypeScript, no emit. |
| `npm run check:placeholders` | Fail if `[PLACEHOLDER: ...]` text remains under `src/`, or if any `DEMO` value from `src/content/demo.ts` is still imported by the site. |

## Structure

```
src/app/                 routes, API handler, metadata, OG image, sitemap, robots
src/components/layout/   header, footer, site shell, motion provider
src/components/sections/ home page sections
src/components/forms/    contact form
src/components/ui/       button, section, container, logo, spinner, helpers
src/components/motion/   reveal, word reveal, count-up, line draw, hero art
src/content/site.ts      all marketing copy (single source of truth)
src/content/demo.ts      DEMO launch data to be replaced before go-live
src/lib/                 validation, lead stub, SEO helpers
src/styles/globals.css   design tokens and cursor styles
public/brand/            logo assets
public/cursors/          branded cursor SVGs
```

## Deployment

Connect the Git repository to a Vercel project, add the environment variables above under **Project Settings → Environment Variables**, then deploy. A custom domain is attached in **Project Settings → Domains**; set `NEXT_PUBLIC_SITE_URL` to that origin and redeploy so canonical URLs match. Vercel's Hobby plan is non-commercial only — a commercial site needs Pro (or another host).

## Before going live

`npm run check:placeholders` currently **fails by design**: `src/content/site.ts` still imports demo values from `src/content/demo.ts` (contact details, social links, story, stats, privacy text). It passes once each `DEMO` export has been replaced with owner-approved data and removed from the site.

- Replace the demo contact details, social links, team/story, stats, and privacy text in `src/content/site.ts` with owner-approved information.
- Verify a sending domain in Resend and update `EMAIL_FROM`, then test the form on the production deployment.
- Have the privacy policy reviewed, replace the generated OG image if desired, and confirm trademark clearance.
- Test reduced motion and cursor rendering/hotspots in Chrome, Firefox and Safari.
