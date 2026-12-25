import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { MARKET_CITIES } from "@/content/markets";
import { buildPageMetadata } from "@/lib/seo";
import { PillButton } from "@/components/ui/PillButton";
import { StrategyCallSection } from "@/components/sections/StrategyCallSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Global Shopify Plus Markets — UK, Pakistan & 25 US Hubs | Algominds",
  description:
    "Algominds Ltd operates from Sevenoaks (UK) and Islamabad (Pakistan), serving Shopify Plus brands across 25 core North American metro hubs including New York City, Los Angeles, Dallas, Chicago, and Seattle.",
  path: "/blogs/markets",
});

export default function MarketsHubPage() {
  return (
    <>
      <section className="bg-white text-[#071B47] py-14 md:py-24 border-b border-[#D8E2F0]/80">
        <div className="ca-inner space-y-6">
          <p className="ca-eyebrow text-[#0A3395]">
            Algominds Ltd · UK Registered Office &amp; Islamabad Engineering Hub
          </p>
          <h1 className="ca-heading-1 max-w-[18ch]">
            Global Shopify Plus Markets — UK, Pakistan &amp; North America
          </h1>
          <p className="ca-lead text-[#2C426B] max-w-[52ch]">
            Registered in Sevenoaks, England (Company No. 10384104) with engineering operations in
            Sector F-7 Markaz, Islamabad, serving high-growth D2C and B2B commerce brands
            worldwide.
          </p>
          <div className="flex flex-wrap gap-3">
            <PillButton href="/pages/los-angeles-shopify-agency" variant="dark" size="sm">
              Algominds Engineering Studio
            </PillButton>
            <PillButton href="/pages/contact" variant="vermilion" size="sm">
              Book Strategy Review
            </PillButton>
          </div>
        </div>
      </section>

      <section className="bg-[#EDF3FC] text-[#071B47] py-16 md:py-24">
        <div className="ca-inner grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {MARKET_CITIES.map((market) => (
            <Link
              key={market.slug}
              href={market.route}
              className="group p-6 rounded-3xl bg-white border border-[#D8E2F0] hover:border-[#0A3395] transition-colors flex flex-col justify-between gap-6"
            >
              <div className="space-y-2.5">
                <p className="font-mono-tech text-xs uppercase text-[#0A3395]">
                  {market.state} ({market.stateAbbr})
                </p>
                <h2 className="text-2xl font-medium text-[#071B47]">
                  Shopify Plus Agency — {market.city}
                </h2>
                <p className="text-sm text-[#33486E] leading-relaxed">{market.regionNote}</p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#D8E2F0]/80">
                {market.industries.map((ind) => (
                  <span
                    key={ind}
                    className="px-2.5 py-0.5 rounded-full bg-[#EDF3FC] font-mono-tech text-[11px] text-[#2C426B]"
                  >
                    {ind}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <StrategyCallSection />
    </>
  );
}
