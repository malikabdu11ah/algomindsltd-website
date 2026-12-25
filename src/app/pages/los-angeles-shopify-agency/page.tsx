import React from "react";
import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import { LIVE_WORK_GRID_CARDS } from "@/content/live-media";
import { getLivePageSpec } from "@/content/live-editorial-registry";
import { LiveStudioAndMarketView } from "@/components/sections/LiveEditorialTemplates";

export const metadata: Metadata = buildPageMetadata({
  title: "Shopify Plus Engineering Studio: Design & Development | Algominds",
  description:
    "Algominds Ltd — Shopify Plus Premier Partner serving high-growth commerce brands from Sevenoaks (UK) and Islamabad (Pakistan).",
  path: "/pages/los-angeles-shopify-agency",
});

export default function StudioAgencyPage() {
  const spec = getLivePageSpec("/pages/los-angeles-shopify-agency");

  return (
    <LiveStudioAndMarketView
      eyebrow="Algominds Ltd · Sevenoaks (UK) & F-7 Markaz, Islamabad"
      title="Shopify Plus design and development studio built for scale."
      description="We are an official Shopify Partner helping eight- and nine-figure brands build custom storefronts, ERP workflows, and high-converting retention engines—backed by UK Registered Office accountability and senior engineering pods."
      sections={spec?.sections.slice(0, 4) ?? []}
      cards={LIVE_WORK_GRID_CARDS.slice(0, 6)}
      faqs={[
        {
          question: "Where is Algominds Ltd registered and operating?",
          answer:
            "Algominds Ltd (Company No. 10384104) has its Registered Office at 52a Westerham Road, Sevenoaks, England, TN13 2PZ and its engineering studio at 2nd & 3rd Floor, Emirates Tower, M-13, Bhittai Road, Sector F-7 Markaz, Islamabad, 44210.",
        },
        {
          question: "How quickly can our team get started?",
          answer:
            "Book a 30-minute Google Meet or email hello@algomindsltd.com. Fractional teams start with a 30-day paid trial ($6,000), while Shopify Builds scope line by line within days.",
        },
      ]}
    />
  );
}
