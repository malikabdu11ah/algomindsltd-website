import React from "react";
import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildPageMetadata, buildServiceJsonLd } from "@/lib/seo";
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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Shopify Development Services", path: "/collections/services" },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildServiceJsonLd({
              name: "Shopify Development Services",
              description:
                "Custom Shopify Plus storefronts, zero-downtime migrations, conversion rate optimization, fractional senior teams, and custom Shopify apps.",
              path: "/collections/services",
            })
          ),
        }}
      />
      <LivePageIntro
        eyebrow="Shopify services"
        title="Shopify Development Services"
        display
        isH1
      />

      <LiveServicesMatrixSection />

      <TestimonialsCarousel />

      <StrategyCallSection />
    </>
  );
}
