# Phase 6: Contact form wiring (destination is a placeholder)
Mode: Plan first.

## Tasks
1. Client-side and server-side validation (no new dependencies unless approved): required fields, email format, length limits.
2. `src/app/api/contact/route.ts` (POST): validate, check the honeypot field, basic rate limiting if feasible without new services, then call a single `sendLead()` function in `src/lib/leads.ts`.
3. `sendLead()` is a **stub**: logs on the server in dev and returns success. It reads `LEAD_DESTINATION` from env (see `.env.example`) and has a clear TODO comment where the real destination (email service, CRM, or webhook) will be connected once the owner chooses.
4. UI states: idle, submitting (uses `<Spinner />`), success, error. Accessible: errors announced, focus moved to the message, no layout jump.
5. Never expose secrets to the client.

## Done when
The form works end to end against the stub, validation messages are clear, spam honeypot works, and the report lists exactly what the owner must decide to go live (destination, notification email). Then report.
