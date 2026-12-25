import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { getLivePageSpec } from "@/content/live-editorial-registry";
import { LiveLegalPolicyView } from "@/components/sections/LiveEditorialTemplates";

const ROUTE = "/pages/data-handling";

export const metadata: Metadata = buildPageMetadata({
  title: "Data Handling & Security Architecture | Algominds",
  description:
    "Algominds Ltd data handling, sub-processor governance, API token encryption, and security lifecycle across our Shopify apps.",
  path: ROUTE,
});

export default function DataHandlingPage() {
  const spec = getLivePageSpec(ROUTE)!;
  return <LiveLegalPolicyView spec={spec} eyebrow="Security & Governance" />;
}
