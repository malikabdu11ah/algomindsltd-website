import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAppBySlug } from "@/content/apps";
import { buildPageMetadata } from "@/lib/seo";
import { getSeoForRoute } from "@/lib/seo-meta";
import { AppDetailView } from "@/components/sections/AppDetailView";

export const metadata: Metadata = buildPageMetadata({
  ...getSeoForRoute("/pages/tile-paint-calculator"),
  path: "/pages/tile-paint-calculator",
});

export default function TilePaintCalculatorPage() {
  const app = getAppBySlug("tile-paint-calculator");
  if (!app) notFound();
  return <AppDetailView app={app} tourImage="/images/apps/tile-paint-calculator.webp" />;
}
