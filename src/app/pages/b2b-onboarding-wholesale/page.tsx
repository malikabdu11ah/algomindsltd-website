import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAppBySlug } from "@/content/apps";
import { buildPageMetadata } from "@/lib/seo";
import { getSeoForRoute } from "@/lib/seo-meta";
import { AppDetailView } from "@/components/sections/AppDetailView";

export const metadata: Metadata = buildPageMetadata({
  ...getSeoForRoute("/pages/b2b-onboarding-wholesale"),
  path: "/pages/b2b-onboarding-wholesale",
});

export default function B2bOnboardingPage() {
  const app = getAppBySlug("b2b-onboarding-wholesale");
  if (!app) notFound();
  return <AppDetailView app={app} tourImage="/images/apps/onboarding.webp" />;
}
