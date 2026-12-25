import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { getLivePageSpec } from "@/content/live-editorial-registry";
import { LiveLegalPolicyView } from "@/components/sections/LiveEditorialTemplates";

const ROUTE = "/pages/aa-privacy-policy";

export const metadata: Metadata = buildPageMetadata({
  title: "Affiliate eCommerce Analytics Privacy Policy | Algominds",
  description:
    "Algominds Ltd Affiliate eCommerce Analytics Privacy Policy covering order tracking, consent, UK GDPR, and merchant data retention.",
  path: ROUTE,
});

export default function AaPrivacyPolicyPage() {
  const spec = getLivePageSpec(ROUTE)!;
  return <LiveLegalPolicyView spec={spec} eyebrow="Privacy Policy" />;
}
