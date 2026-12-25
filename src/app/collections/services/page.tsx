import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import {
  LivePageIntro,
  LiveServicesMatrixSection,
} from "@/components/sections/LiveSubpageBlocks";
import { TestimonialsCarousel } from "@/components/sections/TestimonialsCarousel";
import { StrategyCallSection } from "@/components/sections/StrategyCallSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Shopify Plus Services | Algominds",
  description:
    "Fractional Shopify Plus teams, custom builds, zero-SEO-loss migrations, custom Shopify apps, and conversion rate optimization — scoped clearly by Algominds.",
  path: "/collections/services",
});

export default function ServicesCatalogPage() {
  return (
    <>
      <LivePageIntro
        eyebrow="Shopify services"
        title="Services"
        display
        isH1
      />

      <LiveServicesMatrixSection />

      <TestimonialsCarousel />

      <StrategyCallSection />
    </>
  );
}
