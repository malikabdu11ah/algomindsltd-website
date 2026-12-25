import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAppBySlug } from "@/content/apps";
import { buildPageMetadata } from "@/lib/seo";
import { AppDetailView } from "@/components/sections/AppDetailView";

export const metadata: Metadata = buildPageMetadata({
  title: "Tile & Paint Calculator: Measurement Price Calculator for Shopify | Algominds",
  description:
    "Free Dec 2026 Shopify app turning room square footage and cuts/breakage overage into exact boxes or two-coat paint gallons directly inside your Buy Box.",
  path: "/pages/tile-paint-calculator",
});

export default function TilePaintCalculatorPage() {
  const app = getAppBySlug("tile-paint-calculator");
  if (!app) notFound();
  return <AppDetailView app={app} tourImage="/images/apps/tile-paint-calculator.webp" />;
}
