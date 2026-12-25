import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { getLivePageSpec } from "@/content/live-editorial-registry";
import { LiveLegalPolicyView } from "@/components/sections/LiveEditorialTemplates";

const ROUTE = "/pages/privacy-policy-wholesale-goat-b2b-pricing-application";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy: Onboarding & Wholesale Shopify Application | Algominds",
  description:
    "Algominds Ltd privacy policy for the Wholesale Onboarding & B2B Pricing Shopify application covering resale documents and merchant accounts.",
  path: ROUTE,
});

export default function WholesalePrivacyPage() {
  const spec = getLivePageSpec(ROUTE)!;
  return <LiveLegalPolicyView spec={spec} eyebrow="Shopify App Privacy" />;
}
