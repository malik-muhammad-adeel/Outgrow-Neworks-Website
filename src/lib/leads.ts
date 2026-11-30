import type { LeadValues } from "@/lib/validation";

export type LeadPayload = LeadValues & {
  receivedAt: string;
};

export async function sendLead(payload: LeadPayload) {
  const destination = process.env.LEAD_DESTINATION;
  const notificationEmail = process.env.NOTIFICATION_EMAIL;

  // TODO: Replace this stub with the owner-selected destination (email service, CRM, or webhook)
  // using LEAD_DESTINATION and NOTIFICATION_EMAIL once those choices are confirmed.
  if (process.env.NODE_ENV !== "production") {
    console.info("[sendLead:stub] lead accepted", {
      destinationConfigured: Boolean(destination),
      notificationConfigured: Boolean(notificationEmail),
      fields: Object.keys(payload).filter((key) => key !== "receivedAt"),
    });
  }

  return { ok: true as const };
}
