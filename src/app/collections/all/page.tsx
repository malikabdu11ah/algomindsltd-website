import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SERVICES } from "@/content/services";
import { SHOPIFY_APPS } from "@/content/apps";
import { buildPageMetadata } from "@/lib/seo";
import { StrategyCallSection } from "@/components/sections/StrategyCallSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Catalog — Services & Shopify Apps | Algominds",
  description:
    "Browse the complete Algominds service catalog and public Shopify Plus B2B & conversion app suite.",
  path: "/collections/all",
});

export default function AllCatalogPage() {
  return (
    <>
      <section className="bg-white text-[#071B47] py-14 md:py-20 border-b border-[#D8E2F0]/80">
        <div className="ca-inner space-y-4">
          <p className="ca-eyebrow text-[#0A3395]">All Services &amp; Software</p>
          <h1 className="ca-heading-1">Complete Offering Directory</h1>
          <p className="text-lg text-[#2C426B] max-w-[54ch]">
            Every service SKU and public Shopify application built and supported by Algominds.
          </p>
        </div>
      </section>

      <section className="bg-[#EDF3FC] text-[#071B47] py-14 md:py-20">
        <div className="ca-inner space-y-12">
          <div>
            <h2 className="ca-heading-2 mb-6">Agency Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((svc) => (
                <Link
                  key={svc.slug}
                  href={svc.route}
                  className="p-6 rounded-3xl bg-white border border-[#D8E2F0] hover:border-[#0A3395] transition-colors flex flex-col justify-between gap-6"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between font-mono-tech text-xs text-[#516891]">
                      <span>{svc.index}</span>
                      <span>From {svc.catalogPriceLabel}</span>
                    </div>
                    <h3 className="text-xl font-medium text-[#071B47]">{svc.shortTitle}</h3>
                    <p className="text-sm text-[#33486E]">{svc.tagline}</p>
                  </div>
                  <span className="font-mono-tech text-xs uppercase text-[#0A3395]">
                    Inspect Service ↗
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="ca-heading-2 mb-6">Public Shopify Applications</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SHOPIFY_APPS.map((app) => (
                <Link
                  key={app.slug}
                  href={app.route}
                  className="p-6 rounded-3xl bg-white border border-[#D8E2F0] hover:border-[#0A3395] transition-colors flex flex-col justify-between gap-6"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between font-mono-tech text-xs">
                      <span className="text-[#516891]">{app.index}</span>
                      <span className="px-2 py-0.5 rounded-full bg-[#EBF1FA] text-[#0A3395] border border-[#0A3395]/20 font-semibold">
                        {app.pricingBadge}
                      </span>
                    </div>
                    <h3 className="text-xl font-medium text-[#071B47]">{app.name}</h3>
                    <p className="text-sm text-[#33486E]">{app.tagline}</p>
                  </div>
                  <span className="font-mono-tech text-xs uppercase text-[#0A3395]">
                    View App Details ↗
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <StrategyCallSection />
    </>
  );
}
