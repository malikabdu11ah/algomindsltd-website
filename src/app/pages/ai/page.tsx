import React from "react";
import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildPageMetadata, buildServiceJsonLd } from "@/lib/seo";
import { getSeoForRoute } from "@/lib/seo-meta";
import { AiEnablementExperience } from "@/components/interactive/AiEnablementExperience";
import { StrategyCallSection } from "@/components/sections/StrategyCallSection";

export const metadata: Metadata = buildPageMetadata({
  ...getSeoForRoute("/pages/ai"),
  path: "/pages/ai",
  keywords: ["AI enablement ecommerce", "Synthetic Shopify QA", "AI Business Brain", "AlgoMinds AI"],
});

export default function AiEnablementPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "AI Enablement", path: "/pages/ai" },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildServiceJsonLd({
              name: "AlgoMinds AI Enablement & Synthetic QA Studio",
              description:
                "Business Brain knowledge unification, continuous desktop and mobile synthetic storefront QA, and dual-reviewed self-healing Shopify engineering.",
              path: "/pages/ai",
            })
          ),
        }}
      />
      <AiEnablementExperience />
      <StrategyCallSection />
    </>
  );
}
