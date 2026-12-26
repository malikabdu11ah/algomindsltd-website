import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAppBySlug } from "@/content/apps";
import { buildPageMetadata } from "@/lib/seo";
import { getSeoForRoute } from "@/lib/seo-meta";
import { AppDetailView } from "@/components/sections/AppDetailView";

export const metadata: Metadata = buildPageMetadata({
  ...getSeoForRoute("/pages/draft-order-invoices"),
  path: "/pages/draft-order-invoices",
});

export default function DraftOrderInvoicesPage() {
  const app = getAppBySlug("draft-order-invoices");
  if (!app) notFound();
  return <AppDetailView app={app} tourImage="/images/apps/draft-orders.webp" />;
}
