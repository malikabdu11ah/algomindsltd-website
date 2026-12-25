import { z } from "zod";

export const LOOKING_FOR_OPTIONS = [
  "An ongoing senior team (fractional)",
  "A new Shopify build",
  "A defined project (one to a few weeks)",
  "Not sure yet",
] as const;

export const ANNUAL_REVENUE_OPTIONS = [
  "Pre-launch",
  "$500K to $1M",
  "$1M to $10M",
  "$10M to $50M",
  "$50M+",
] as const;

export const PROJECT_BUDGET_OPTIONS = [
  "Under $15K",
  "$15K to $40K",
  "$40K+",
  "Not sure yet",
] as const;

export const PAID_MEDIA_SPEND_OPTIONS = [
  "Under $50K/month",
  "$50K to $150K/month",
  "$150K to $500K/month",
  "$500K to $1M/month",
  "$1M+/month",
] as const;

export const CURRENT_PLATFORM_OPTIONS = [
  "Shopify Plus",
  "Shopify",
  "Magento / Adobe Commerce",
  "BigCommerce",
  "Salesforce Commerce Cloud",
  "WooCommerce",
  "Custom / in-house",
  "Not online yet",
] as const;

export const TIMELINE_OPTIONS = [
  "Live as soon as possible",
  "This quarter",
  "Next 6 months",
  "Exploring / planning",
] as const;

export const ERP_OPTIONS = [
  "Microsoft Dynamics 365 F&O",
  "Microsoft Dynamics 365 Business Central",
  "NetSuite",
  "SAP",
  "Salsify (PIM)",
  "Other",
  "None yet",
] as const;

export const HEAR_ABOUT_US_OPTIONS = [
  "AI assistant (ChatGPT, Claude, Perplexity)",
  "Google search",
  "Shopify Partner Directory",
  "Clutch or another directory",
  "Referral / word of mouth",
  "LinkedIn",
  "Instagram",
  "YouTube",
  "Event",
  "Other",
] as const;

export const contactFormSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name."),
  workEmail: z.string().trim().email("Please enter a valid work email address."),
  storeUrl: z
    .string()
    .trim()
    .refine(
      (val) =>
        val === "" ||
        /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/.*)?$/.test(val),
      "Enter a valid store domain (e.g., yourbrand.com)."
    ),
  lookingFor: z.enum(LOOKING_FOR_OPTIONS, {
    errorMap: () => ({ message: "Please choose what you are looking for." }),
  }),
  annualRevenue: z.enum(ANNUAL_REVENUE_OPTIONS, {
    errorMap: () => ({ message: "Please select annual revenue range." }),
  }),
  projectBudget: z.enum(PROJECT_BUDGET_OPTIONS, {
    errorMap: () => ({ message: "Please select project budget range." }),
  }),
  buildBudgetSlider: z.number().min(15).max(100).optional(),
  monthlyBudgetSlider: z.number().min(6).max(20).optional(),
  paidMediaSpend: z.enum(PAID_MEDIA_SPEND_OPTIONS, {
    errorMap: () => ({ message: "Please select monthly paid media spend." }),
  }),
  currentPlatform: z.enum(CURRENT_PLATFORM_OPTIONS, {
    errorMap: () => ({ message: "Please select your current platform." }),
  }),
  timeline: z.enum(TIMELINE_OPTIONS, {
    errorMap: () => ({ message: "Please select your target timeline." }),
  }),
  erpSystem: z.enum(ERP_OPTIONS, {
    errorMap: () => ({ message: "Please select your ERP or back-office system." }),
  }),
  hearAboutUs: z.enum(HEAR_ABOUT_US_OPTIONS, {
    errorMap: () => ({ message: "Please select how you heard about us." }),
  }),
  problemSummary: z
    .string()
    .trim()
    .min(10, "Please share a few details about your store, goals, or blockers."),
  companyWebsiteBotTrap: z.string().max(0, "Spam check failed.").optional(),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export function normalizeStoreDomain(raw: string): string | null {
  const cleaned = raw.trim().replace(/^https?:\/\//i, "").replace(/\/+$/, "");
  if (!/^([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(\/.*)?$/.test(cleaned)) {
    return null;
  }
  return `https://${cleaned}`;
}
