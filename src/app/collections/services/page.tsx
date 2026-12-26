import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { getSeoForRoute } from "@/lib/seo-meta";
import {
  LivePageIntro,
  LiveServicesMatrixSection,
} from "@/components/sections/LiveSubpageBlocks";
import { TestimonialsCarousel } from "@/components/sections/TestimonialsCarousel";
import { StrategyCallSection } from "@/components/sections/StrategyCallSection";

export const metadata: Metadata = buildPageMetadata({
  ...getSeoForRoute("/collections/services"),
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
