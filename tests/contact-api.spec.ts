import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST } from "../src/app/api/contact/route";
import { resetRateLimit } from "../src/lib/rate-limit";

const VALID_BRIEF = {
  fullName: "Jordan Lee",
  workEmail: "jordan@ziatile.com",
  storeUrl: "https://ziatile.com",
  lookingFor: "A new Shopify build",
  annualRevenue: "$10M to $50M",
  projectBudget: "$40K+",
  buildBudgetSlider: 45,
  paidMediaSpend: "$50K to $150K/month",
  currentPlatform: "Shopify Plus",
  timeline: "This quarter",
  erpSystem: "NetSuite",
  hearAboutUs: "Shopify Partner Directory",
  problemSummary: "Migrating multi-warehouse tile catalog and B2B trade quotes.",
  companyWebsiteBotTrap: "",
};

let dir: string;
let logFile: string;

const post = (body: unknown, headers: Record<string, string> = {}) =>
  POST(
    new Request("http://localhost/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: typeof body === "string" ? body : JSON.stringify(body),
    })
  );

const savedLeads = () =>
  fs.existsSync(logFile)
    ? fs
        .readFileSync(logFile, "utf8")
        .trim()
        .split("\n")
        .filter(Boolean)
        .map((line) => JSON.parse(line))
    : [];

beforeEach(() => {
  resetRateLimit();
  dir = fs.mkdtempSync(path.join(os.tmpdir(), "conspire-leads-"));
  logFile = path.join(dir, "leads.jsonl");
  for (const key of [
    "RESEND_API_KEY",
    "CONTACT_TO_EMAIL",
    "CONTACT_FROM_EMAIL",
    "CONTACT_WEBHOOK_URL",
    "CONTACT_WEBHOOK_SECRET",
  ]) {
    vi.stubEnv(key, "");
  }
  vi.stubEnv("CONTACT_LOG_FILE", logFile);
  for (const level of ["info", "warn", "error"] as const) {
    vi.spyOn(console, level).mockImplementation(() => {});
  }
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  fs.rmSync(dir, { recursive: true, force: true });
});

describe("POST /api/contact", () => {
  it("stores a validated project brief locally when external email/webhook channels are unset", async () => {
    const res = await post(VALID_BRIEF);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, delivery: "stored" });
    const leads = savedLeads();
    expect(leads).toHaveLength(1);
    expect(leads[0].kind).toBe("brief");
    expect(leads[0].fields.workEmail).toBe(VALID_BRIEF.workEmail);
    expect(leads[0].fields).not.toHaveProperty("companyWebsiteBotTrap");
  });

  it("returns 422 field errors on invalid input and persists nothing", async () => {
    const res = await post({ ...VALID_BRIEF, workEmail: "invalid", problemSummary: "short" });
    expect(res.status).toBe(422);
    const json = await res.json();
    expect(Object.keys(json.fieldErrors).sort()).toEqual(["problemSummary", "workEmail"]);
    expect(savedLeads()).toHaveLength(0);
  });

  it("silently neutralizes filled honeypot spam traps", async () => {
    const res = await post({ ...VALID_BRIEF, companyWebsiteBotTrap: "https://bot.example" });
    expect(res.status).toBe(200);
    expect(savedLeads()).toHaveLength(0);
  });

  it("accepts Strategy Call reservations and blueprint submissions", async () => {
    const callRes = await post({
      kind: "call",
      fullName: "Jordan Lee",
      workEmail: "jordan@ziatile.com",
      meetingDate: "2026-12-29",
      meetingTime: "9:30 AM",
    });
    expect(callRes.status).toBe(200);

    const bpRes = await post({
      kind: "blueprint",
      workEmail: "jordan@ziatile.com",
      storeUrl: "ziatile.com",
    });
    expect(bpRes.status).toBe(200);
    expect(savedLeads().map((l) => l.kind)).toEqual(["call", "blueprint"]);
  });

  it("accepts Partner Program and Campus Ambassador applications", async () => {
    const partnerRes = await post({
      kind: "partner",
      model: "Reseller",
      firstName: "Sam",
      lastName: "Taylor",
      workEmail: "sam@agency.example",
      company: "Taylor Digital",
      countryMarket: "United Kingdom",
      notes: "We advise UK Shopify Plus brands.",
      consentProcess: true,
    });
    expect(partnerRes.status).toBe(200);

    const campusRes = await post({
      kind: "campus",
      name: "Ayesha Khan",
      email: "ayesha@nust.edu.pk",
      whatsapp: "+923001234567",
      university: "NUST",
      city: "Islamabad",
      degreeSemester: "BS CS 6th Semester",
      linkedin: "https://www.linkedin.com/in/ayesha-khan",
      experience: "Organized two campus hackathons and Shopify workshops.",
      weeklyAvailability: "6-8 hours / week",
    });
    expect(campusRes.status).toBe(200);
    expect(savedLeads().map((l) => l.kind)).toEqual(["partner", "campus"]);
  });

  it("rejects malformed JSON and non-JSON content types cleanly", async () => {
    expect((await post("{broken")).status).toBe(400);
    expect((await post("[]")).status).toBe(400);
    expect((await post("a=1", { "Content-Type": "application/x-www-form-urlencoded" })).status).toBe(415);
  });
});
