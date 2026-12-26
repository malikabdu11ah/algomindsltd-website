import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { getSeoForRoute } from "@/lib/seo-meta";
import { getLivePageSpec } from "@/content/live-editorial-registry";
import { LiveLegalPolicyView } from "@/components/sections/LiveEditorialTemplates";

const ROUTE = "/pages/privacy-policy-b2b-wishlist-resource-project-planner-shop-application";

export const metadata: Metadata = buildPageMetadata({
  ...getSeoForRoute(ROUTE),
  path: ROUTE,
});

export default function WishlistPrivacyPage() {
  const spec = getLivePageSpec(ROUTE)!;
  return <LiveLegalPolicyView spec={spec} eyebrow="Shopify App Privacy" />;
}
