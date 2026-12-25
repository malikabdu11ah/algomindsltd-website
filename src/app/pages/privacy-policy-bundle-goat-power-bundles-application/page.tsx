import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { getLivePageSpec } from "@/content/live-editorial-registry";
import { LiveLegalPolicyView } from "@/components/sections/LiveEditorialTemplates";

const ROUTE = "/pages/privacy-policy-bundle-goat-power-bundles-application";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy: Bundle Goat Power Bundles Shopify Application | Algominds",
  description:
    "Algominds Ltd privacy policy for the Bonde / Bundle Goat Shopify application covering merchant store data, bundles, and subscription metrics.",
  path: ROUTE,
});

export default function BundlePrivacyPage() {
  const spec = getLivePageSpec(ROUTE)!;
  return <LiveLegalPolicyView spec={spec} eyebrow="Shopify App Privacy" />;
}
