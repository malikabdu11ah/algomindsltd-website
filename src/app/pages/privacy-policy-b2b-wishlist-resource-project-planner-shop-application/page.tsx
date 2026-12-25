import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { getLivePageSpec } from "@/content/live-editorial-registry";
import { LiveLegalPolicyView } from "@/components/sections/LiveEditorialTemplates";

const ROUTE = "/pages/privacy-policy-b2b-wishlist-resource-project-planner-shop-application";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy: B2B Wishlist Project Planner Application | Algominds",
  description:
    "Algominds Ltd privacy policy for the B2B Wishlist & Project Planner Shopify application covering project lists, PDF quotes, and sharing records.",
  path: ROUTE,
});

export default function WishlistPrivacyPage() {
  const spec = getLivePageSpec(ROUTE)!;
  return <LiveLegalPolicyView spec={spec} eyebrow="Shopify App Privacy" />;
}
