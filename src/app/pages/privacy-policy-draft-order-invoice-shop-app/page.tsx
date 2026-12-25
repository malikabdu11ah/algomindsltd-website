import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { getLivePageSpec } from "@/content/live-editorial-registry";
import { LiveLegalPolicyView } from "@/components/sections/LiveEditorialTemplates";

const ROUTE = "/pages/privacy-policy-draft-order-invoice-shop-app";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy: Draft Order Invoice Shopify Application | Algominds",
  description:
    "Algominds Ltd privacy policy for the Draft Order Invoices & Quotes Shopify application covering customer order data, PDFs, and Shopify POS records.",
  path: ROUTE,
});

export default function DraftOrderPrivacyPage() {
  const spec = getLivePageSpec(ROUTE)!;
  return <LiveLegalPolicyView spec={spec} eyebrow="Shopify App Privacy" />;
}
