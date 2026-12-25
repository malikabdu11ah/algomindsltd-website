import React from "react";
import type { Metadata } from "next";
import { LIVE_PARTNER_CLIENTS, LIVE_REVIEWS_FULL } from "@/content/live-media";
import { buildPageMetadata } from "@/lib/seo";
import { TestimonialsCarousel } from "@/components/sections/TestimonialsCarousel";
import { StrategyCallSection } from "@/components/sections/StrategyCallSection";
import {
  LivePageIntro,
  LivePartnerClientsSection,
} from "@/components/sections/LiveSubpageBlocks";

export const metadata: Metadata = buildPageMetadata({
  title: "Algominds Reviews: What Shopify Brands Say About Us | Algominds",
  description:
    "What Shopify brands say about working with Algominds. Long-term partners in their own words — BodyBio, Cousins Maine Lobster, Tillamook Country Smoker, Simms, and BSD Haus.",
  path: "/pages/reviews",
});

export default function ReviewsPage() {
  return (
    <>
      <LivePageIntro
        eyebrow="Reviews"
        title="What Shopify brands say about working with Algominds."
        subtitle="Long-term partners, in their own words."
        display
        isH1
        withRule
      />

      <TestimonialsCarousel eyebrow="Client reviews" slides={LIVE_REVIEWS_FULL} />

      <LivePartnerClientsSection
        eyebrow="Built to stick around"
        statement={
          <>
            We don&apos;t just launch projects.{" "}
            <strong className="font-normal text-[#071B47]">
              We build long-term partnerships, becoming an extension of your team as your business
              evolves.
            </strong>
          </>
        }
        clients={LIVE_PARTNER_CLIENTS}
        white
      />

      <StrategyCallSection />
    </>
  );
}
