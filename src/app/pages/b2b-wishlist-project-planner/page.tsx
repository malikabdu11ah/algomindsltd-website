import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAppBySlug } from "@/content/apps";
import { buildPageMetadata } from "@/lib/seo";
import { AppDetailView } from "@/components/sections/AppDetailView";

export const metadata: Metadata = buildPageMetadata({
  title: "B2B Wishlist Project Planner — Shopify Wishlist App | Algominds",
  description:
    "Trade buyers save products by job name and room subgroup, export branded PDF quotes, and convert lists cleanly into Draft Orders ($29–$99/mo).",
  path: "/pages/b2b-wishlist-project-planner",
});

export default function B2bWishlistPage() {
  const app = getAppBySlug("b2b-wishlist-project-planner");
  if (!app) notFound();
  return <AppDetailView app={app} tourImage="/images/apps/wishlist.webp" />;
}
