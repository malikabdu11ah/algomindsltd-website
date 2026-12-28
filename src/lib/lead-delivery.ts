import { appendFile, mkdir } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

export type LeadKind = "brief" | "call" | "blueprint" | "partner" | "campus";

export interface LeadRecord {
  id: string;
  kind: LeadKind;
  receivedAt: string;
  fields: Record<string, string | number | boolean>;
}

const TIMEOUT_MS = 8_000;

const SUBJECTS: Record<LeadKind, string> = {
  brief: "New AlgoMinds project brief",
  call: "Strategy call reservation",
  blueprint: "QA blueprint / store review inquiry",
  partner: "New AlgoMinds Partner Program application",
  campus: "New AlgoMinds Campus Ambassador application",
};

const singleLine = (v: unknown) => String(v ?? "").replace(/[\r\n]+/g, " ").trim();

export function formatLeadText(lead: LeadRecord): string {
  const rows = Object.entries(lead.fields).map(([k, v]) => `${k}: ${v}`);
  return [`Lead ${lead.id}`, `Type: ${lead.kind}`, `Received: ${lead.receivedAt}`, "", ...rows].join(
    "\n"
  );
}

async function sendViaResend(lead: LeadRecord, apiKey: string, to: string, from: string) {
  const who = singleLine(
    lead.fields.fullName ??
      lead.fields.name ??
      (lead.fields.firstName ? `${lead.fields.firstName} ${lead.fields.lastName ?? ""}` : undefined) ??
      lead.fields.storeUrl ??
      lead.fields.workEmail ??
      lead.fields.email
  ).slice(0, 80);
  const replyEmail = lead.fields.workEmail ?? lead.fields.email;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "Idempotency-Key": lead.id,
    },
    body: JSON.stringify({
      from,
      to: to.split(",").map((addr) => addr.trim()),
      reply_to: replyEmail ? singleLine(replyEmail) : undefined,
      subject: `${SUBJECTS[lead.kind]}: ${who}`,
      text: formatLeadText(lead),
    }),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Resend responded with HTTP ${res.status}`);
}

async function sendViaWebhook(lead: LeadRecord, url: string) {
  const secret = process.env.CONTACT_WEBHOOK_SECRET;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(secret ? { Authorization: `Bearer ${secret}` } : {}),
    },
    body: JSON.stringify(lead),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`Webhook responded with HTTP ${res.status}`);
}

async function persistLocally(lead: LeadRecord) {
  const defaultPath = process.env.VERCEL
    ? path.join(os.tmpdir(), "algominds-leads.jsonl")
    : ".data/leads.jsonl";
  const file = path.resolve(process.cwd(), process.env.CONTACT_LOG_FILE || defaultPath);
  await mkdir(path.dirname(file), { recursive: true });
  await appendFile(file, `${JSON.stringify(lead)}\n`, { mode: 0o600 });
}

/**
 * Sends a qualified lead to configured email/webhook channels, falling back to local `.data/leads.jsonl`.
 */
export async function deliverLead(lead: LeadRecord): Promise<"sent" | "stored"> {
  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL, CONTACT_WEBHOOK_URL } =
    process.env;
  const channels: Array<Promise<void>> = [];

  if (RESEND_API_KEY) {
    const recipient = CONTACT_TO_EMAIL || "hello@algomindsltd.com";
    if (CONTACT_FROM_EMAIL) {
      channels.push(sendViaResend(lead, RESEND_API_KEY, recipient, CONTACT_FROM_EMAIL));
    } else {
      channels.push(
        Promise.reject(new Error("RESEND_API_KEY requires CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL"))
      );
    }
  }
  if (CONTACT_WEBHOOK_URL) {
    channels.push(sendViaWebhook(lead, CONTACT_WEBHOOK_URL));
  }

  if (channels.length === 0) {
    await persistLocally(lead);
    return "stored";
  }

  const settled = await Promise.allSettled(channels);
  if (settled.some((r) => r.status === "fulfilled")) {
    return "sent";
  }
  const firstErr = settled.find((r): r is PromiseRejectedResult => r.status === "rejected");
  throw new Error(String(firstErr?.reason?.message ?? "All lead channels failed"));
}
