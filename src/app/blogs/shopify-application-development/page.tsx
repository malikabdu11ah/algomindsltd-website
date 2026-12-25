import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/seo";
import { CASE_STUDIES } from "@/content/case-studies";
import { LivePageIntro, LiveServicesMatrixSection } from "@/components/sections/LiveSubpageBlocks";
import { StrategyCallSection } from "@/components/sections/StrategyCallSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Shopify Application Development Case Studies | Algominds",
  description:
    "Production Shopify Admin apps, Checkout Extensibility extensions, ERP bridges, and SaaS platforms built by Algominds Ltd.",
  path: "/blogs/shopify-application-development",
});

export default function ShopifyAppDevIndexPage() {
  const appCases = CASE_STUDIES.filter((c) => c.category === "app-dev");

  return (
    <>
      <LivePageIntro
        eyebrow="Engineering & SaaS"
        title="Shopify application development"
        display
        isH1
        subtitle="Custom Shopify Plus applications, ERP sync engines, and public App Store SaaS products built by Algominds Ltd."
      />

      <section className="bg-white text-[#071B47] py-12 md:py-20">
        <div className="ca-inner">
          <h2 className="ca-eyebrow text-[#0A3395] mb-10">Featured Engineering Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              ...appCases.map((c) => ({
                title: c.client,
                desc: c.headline,
                href: c.route,
                image: c.image,
                tag: c.vertical,
              })),
              {
                title: "Health Supplements Architecture",
                desc: "Subscription retention, practitioner onboarding, and compliance-first Shopify apps.",
                href: "/blogs/shopify-application-development/health-supplements",
                image: "/images/live/pages/Rec1tangle_27_name-scrambler-MBCsE.jpg",
                tag: "Health & Supplements",
              },
            ].map((card) => (
              <article
                key={card.href}
                className="group border-t border-b border-[#D8E2F0] py-6 flex flex-col justify-between gap-6"
              >
                <Link href={card.href} className="space-y-4 block">
                  <div className="aspect-[16/9] overflow-hidden rounded-sm bg-[#EDF3FC]">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <p className="ca-eyebrow text-[#0A3395] m-0">{card.tag}</p>
                  <h3 className="text-[1.375rem] font-medium leading-[1.15] tracking-[-0.025em] text-[#071B47] m-0">
                    {card.title}
                  </h3>
                  <p className="text-[0.9375rem] text-[#33486E] leading-[1.5] m-0">{card.desc}</p>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <LiveServicesMatrixSection eyebrow="Related Capabilities" />

      <StrategyCallSection />
    </>
  );
}
