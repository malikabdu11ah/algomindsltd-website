import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAppBySlug } from "@/content/apps";
import { buildPageMetadata } from "@/lib/seo";
import { AppDetailView } from "@/components/sections/AppDetailView";

export const metadata: Metadata = buildPageMetadata({
  title: "Draft Order Invoices & Quotes — Shopify Invoice App | Algominds",
  description:
    "Turn Shopify Draft Orders into clean white-label B2B quotes and Net-30 invoices with PO tracking and LTL freight lines ($29–$79/mo).",
  path: "/pages/draft-order-invoices",
});

export default function DraftOrderInvoicesPage() {
  const app = getAppBySlug("draft-order-invoices");
  if (!app) notFound();
  return <AppDetailView app={app} tourImage="/images/apps/draft-orders.webp" />;
}
