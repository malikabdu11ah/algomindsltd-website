import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAppBySlug } from "@/content/apps";
import { buildPageMetadata } from "@/lib/seo";
import { getSeoForRoute } from "@/lib/seo-meta";
import { AppDetailView } from "@/components/sections/AppDetailView";

export const metadata: Metadata = buildPageMetadata({
  ...getSeoForRoute("/pages/b2b-wishlist-project-planner"),
  path: "/pages/b2b-wishlist-project-planner",
});

export default function B2bWishlistPage() {
  const app = getAppBySlug("b2b-wishlist-project-planner");
  if (!app) notFound();
  return <AppDetailView app={app} tourImage="/images/apps/wishlist.webp" />;
}
