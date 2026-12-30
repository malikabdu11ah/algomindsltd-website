import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { getSeoForRoute } from "@/lib/seo-meta";
import { CASE_STUDIES } from "@/content/case-studies";
import { VERTICAL_HUBS } from "@/content/verticals";
import { LIVE_WORK_GRID_CARDS } from "@/content/live-media";
import {
  LiveMoreProjectsSection,
  LivePageIntro,
  LiveWorkStaggeredGrid,
} from "@/components/sections/LiveSubpageBlocks";
import { StrategyCallSection } from "@/components/sections/StrategyCallSection";

export const metadata: Metadata = buildPageMetadata({
  ...getSeoForRoute("/blogs/work"),
  path: "/blogs/work",
});

export default function WorkDirectoryPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Shopify Case Studies", path: "/blogs/work" },
            ])
          ),
        }}
      />
      <LivePageIntro
        eyebrow="Shopify services"
        dark
        isH1
        statement={
          <>
            We build Shopify websites for brands that are looking to scale their ad spend and{" "}
            <span className="text-[#93C5FD]">
              streamline the back office. Top design &amp; development talent, guided by thoughtful
              strategy and a proven process.
            </span>
          </>
        }
        ctaLabel="Schedule a Call"
        ctaHref="#book-a-call"
      />

      <LiveWorkStaggeredGrid eyebrow="Top projects" cards={LIVE_WORK_GRID_CARDS} />

      <LiveMoreProjectsSection />

      {/* Preserves full discoverability across all 5 Shopify industry verticals & 21 indexed projects */}
      <section className="bg-white text-[#071B47] pb-16 md:pb-20 border-t border-[#D8E2F0]/80 pt-12">
        <div className="ca-inner flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-1">
            <h2 className="ca-eyebrow text-[#0A3395] m-0">Industry Playbooks</h2>
            <p className="text-[1rem] text-[#2C426B] m-0">
              Explore all {CASE_STUDIES.length} indexed Shopify builds by vertical.
            </p>
          </div>
          <nav aria-label="Shopify Industry Playbooks" className="flex flex-wrap gap-2">
            {VERTICAL_HUBS.map((hub) => (
              <Link
                key={hub.route}
                href={hub.route}
                className="inline-flex items-center min-h-[40px] px-4 rounded-full border border-[#C5D4EB] text-[0.875rem] tracking-[-0.015em] text-[#071B47] hover:bg-[#0A3395] hover:text-white transition-colors"
              >
                {hub.shortLabel}
              </Link>
            ))}
            <Link
              href="/blogs/work/shopify-agency-for-b2b-wholesale-brands"
              className="inline-flex items-center min-h-[40px] px-4 rounded-full border border-[#C5D4EB] text-[0.875rem] tracking-[-0.015em] text-[#071B47] hover:bg-[#0A3395] hover:text-white transition-colors"
            >
              B2B &amp; Wholesale
            </Link>
          </nav>
        </div>
      </section>

      <StrategyCallSection />
    </>
  );
}
