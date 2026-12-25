import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAppBySlug } from "@/content/apps";
import { buildPageMetadata } from "@/lib/seo";
import { AppDetailView } from "@/components/sections/AppDetailView";

export const metadata: Metadata = buildPageMetadata({
  title: "B2B Onboarding & Wholesale — Shopify Wholesale App | Algominds",
  description:
    "Branded trade account applications with resale certificate upload and one-click Shopify B2B Company & Catalog provisioning ($29–$79/mo).",
  path: "/pages/b2b-onboarding-wholesale",
});

export default function B2bOnboardingPage() {
  const app = getAppBySlug("b2b-onboarding-wholesale");
  if (!app) notFound();
  return <AppDetailView app={app} tourImage="/images/apps/onboarding.webp" />;
}
