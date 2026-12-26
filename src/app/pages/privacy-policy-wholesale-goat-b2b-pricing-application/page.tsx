import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { getSeoForRoute } from "@/lib/seo-meta";
import { getLivePageSpec } from "@/content/live-editorial-registry";
import { LiveLegalPolicyView } from "@/components/sections/LiveEditorialTemplates";

const ROUTE = "/pages/privacy-policy-wholesale-goat-b2b-pricing-application";

export const metadata: Metadata = buildPageMetadata({
  ...getSeoForRoute(ROUTE),
  path: ROUTE,
});

export default function WholesalePrivacyPage() {
  const spec = getLivePageSpec(ROUTE)!;
  return <LiveLegalPolicyView spec={spec} eyebrow="Shopify App Privacy" />;
}
