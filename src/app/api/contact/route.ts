import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import {
  campusAmbassadorSchema,
  contactFormSchema,
  partnerApplicationSchema,
} from "@/lib/contact-schema";
import { deliverLead, type LeadKind } from "@/lib/lead-delivery";
import { isRateLimited } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BODY_BYTES = 16 * 1024;

const callLeadSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your name."),
  workEmail: z.string().trim().email("Please enter a valid work email."),
  meetingDate: z
    .string()
    .trim()
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Select a valid meeting date."),
  meetingTime: z.string().trim().min(3, "Select a meeting time."),
  companyWebsiteBotTrap: z.string().max(0).optional(),
});

const blueprintLeadSchema = z.object({
  workEmail: z.string().trim().email("Please enter a valid work email."),
  storeUrl: z.string().trim().min(3, "Enter a store URL."),
  companyWebsiteBotTrap: z.string().max(0).optional(),
});

const SCHEMAS = {
  brief: contactFormSchema,
  call: callLeadSchema,
  blueprint: blueprintLeadSchema,
  partner: partnerApplicationSchema,
  campus: campusAmbassadorSchema,
} as const;

function isLeadKind(v: unknown): v is LeadKind {
  return v === "brief" || v === "call" || v === "blueprint" || v === "partner" || v === "campus";
}

function reply(
  body:
    | { ok: true; delivery: "sent" | "stored" }
    | { ok: false; error: string; fieldErrors?: Record<string, string[]> },
  status: number,
  headers?: HeadersInit
) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store", ...headers },
  });
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return reply({ ok: false, error: "Send this request as JSON." }, 415);
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (isRateLimited(ip)) {
    return reply(
      { ok: false, error: "Too many submissions from this connection. Please try again shortly." },
      429,
      { "Retry-After": "600" }
    );
  }

  const raw = await request.text();
  if (Buffer.byteLength(raw) > MAX_BODY_BYTES) {
    return reply({ ok: false, error: "Submission payload exceeds size limit." }, 413);
  }

  let payload: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
      throw new Error("Invalid root object");
    }
    payload = parsed as Record<string, unknown>;
  } catch {
    return reply({ ok: false, error: "Invalid JSON payload." }, 400);
  }

  const { kind = "brief", ...values } = payload;
  if (!isLeadKind(kind)) {
    return reply({ ok: false, error: "Unknown request kind." }, 400);
  }

  if (values.companyWebsiteBotTrap) {
    return reply({ ok: true, delivery: "sent" }, 200);
  }

  const parsed = SCHEMAS[kind].safeParse(values);
  if (!parsed.success) {
    return reply(
      {
        ok: false,
        error: "Please review highlighted fields and try again.",
        fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
      },
      422
    );
  }

  const cleanFields = Object.fromEntries(
    Object.entries(parsed.data)
      .filter(
        ([key, val]) =>
          key !== "companyWebsiteBotTrap" &&
          val !== undefined &&
          val !== "" &&
          (!Array.isArray(val) || val.length > 0)
      )
      .map(([key, val]) => [key, Array.isArray(val) ? val.join(", ") : val])
  ) as Record<string, string | number | boolean>;

  try {
    const delivery = await deliverLead({
      id: randomUUID(),
      kind,
      receivedAt: new Date().toISOString(),
      fields: cleanFields,
    });
    return reply({ ok: true, delivery }, 200);
  } catch (err) {
    console.error(
      `[algominds/api/contact] delivery failed: ${err instanceof Error ? err.message : "unknown"}`
    );
    return reply(
      {
        ok: false,
        error:
          "We couldn't route your inquiry just now. Please email hello@algomindsltd.com directly.",
      },
      502
    );
  }
}
