import React from "react";
import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildPageMetadata, buildServiceJsonLd } from "@/lib/seo";
import { AiEnablementExperience } from "@/components/interactive/AiEnablementExperience";
import { StrategyCallSection } from "@/components/sections/StrategyCallSection";

export const metadata: Metadata = buildPageMetadata({
  title: "AI Business Intelligence & Consulting for eCommerce Brands | Algominds",
  description:
    "Unified company memory (The Business Brain), non-destructive synthetic QA shoppers (The AI Site Manager), and dual-reviewed self-healing Shopify storefronts by Algominds Ltd.",
  path: "/pages/ai",
  keywords: ["AI enablement ecommerce", "Synthetic Shopify QA", "AI Business Brain", "Algominds AI"],
});

const AI_FAQS = [
  {
    question: "What is the Algominds Business Brain for eCommerce?",
    answer:
      "The Business Brain indexes Slack threads, leadership calls, Git theme releases, paid ad changes, and store metrics into one queryable company memory so teams trace revenue shifts by meaning.",
  },
  {
    question: "Does the AI Site Manager ever touch real customer orders or payment checkout?",
    answer:
      "Never. Hard production guardrails ensure synthetic shoppers verify mobile and desktop buying flows cleanly and halt before payment without submitting real forms or mutating admin data.",
  },
];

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
              name: "Algominds AI Enablement & Synthetic QA Studio",
              description:
                "Business Brain knowledge unification, continuous desktop and mobile synthetic storefront QA, and dual-reviewed self-healing Shopify engineering.",
              priceUsd: 7500,
              path: "/pages/ai",
            })
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildFaqJsonLd(AI_FAQS)),
        }}
      />
      <AiEnablementExperience />
      <StrategyCallSection />
    </>
  );
}
