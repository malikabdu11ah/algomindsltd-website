import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildPageMetadata } from "@/lib/seo";
import { getSeoForRoute } from "@/lib/seo-meta";
import {
  AFFILIATE_APPS,
  AFFILIATE_FAQS,
  AFFILIATE_HERO_BULLETS,
  AFFILIATE_PROCESS,
} from "@/content/partners";
import { PillButton } from "@/components/ui/PillButton";
import {
  PartnerCrossNavBand,
  PartnerFaqAccordionBand,
  PartnerProcessBand,
  PartnerTrackHero,
} from "@/components/sections/PartnerTrackSections";
import { PartnerApplicationForm } from "@/components/interactive/PartnerApplicationForm";

export const metadata: Metadata = buildPageMetadata({
  ...getSeoForRoute("/partners/shopify-affiliate"),
  path: "/partners/shopify-affiliate",
});

export default function ShopifyAffiliatePartnerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Partner Program", path: "/partners" },
              { name: "App Affiliate", path: "/partners/shopify-affiliate" },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildFaqJsonLd(AFFILIATE_FAQS)),
        }}
      />

      {/* 1. Hero */}
      <PartnerTrackHero
        track="shopify-affiliate"
        breadcrumbLabel="App Affiliate"
        eyebrow="Shopify App Affiliate"
        title="Shopify Affiliate Partner for Recurring App Revenue."
        description="Recommend AlgoMinds Shopify apps across your client stores and earn recurring commission for as long as merchants stay subscribed. Transparent terms, no exclusivity, zero quotas."
        bullets={AFFILIATE_HERO_BULLETS}
        primaryCtaLabel="Apply as an affiliate"
      />

      {/* 2. Apps in the Affiliate Program (Conspire Staggered Editorial Showcase) */}
      <section className="bg-[#EDF3FC] text-[#071B47] py-14 md:py-24 border-b border-[#D8E2F0]">
        <div className="ca-inner space-y-12 md:space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <p className="ca-eyebrow text-[#06349A] lg:col-span-4 lg:pt-2 m-0">
              What you&apos;re promoting
            </p>
            <h2 className="lg:col-span-8 text-[2rem] md:text-[3rem] leading-[1.1] tracking-[-0.03em] md:indent-[1.78em] text-[#071B47] m-0">
              Apps in the affiliate program
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:items-start">
            {AFFILIATE_APPS.map((app, idx) => (
              <article
                key={app.name}
                className={`flex flex-col border-t border-[#C5D4EB] pt-6 ${
                  idx % 2 === 1 ? "md:mt-16" : ""
                }`}
              >
                <div className="aspect-[16/10] overflow-hidden bg-white border border-[#C5D4EB]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={app.image}
                    alt={`${app.name} Shopify application interface preview by AlgoMinds`}
                    className="w-full h-full object-cover object-top block"
                    loading="lazy"
                  />
                </div>

                <div className="pt-5 space-y-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="text-[1.625rem] md:text-[2rem] leading-[1.1] tracking-[-0.03em] font-normal text-[#071B47] m-0">
                      {app.name}
                    </h3>
                    <span className="px-3 py-1 bg-[#06349A] text-white font-mono-tech text-xs font-medium shrink-0">
                      {app.price}
                    </span>
                  </div>

                  <p className="text-[1rem] leading-[1.5] text-[#1E335C] m-0">
                    {app.description}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <PillButton href="#apply" variant="dark" size="sm">
                      Join program
                    </PillButton>
                    <Link
                      href={app.detailHref}
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-4 border border-[#C5D4EB] rounded-full text-sm font-medium text-[#071B47] hover:border-[#06349A] transition-colors"
                    >
                      <span>View app details</span>
                      <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Process Steps */}
      <PartnerProcessBand
        eyebrow="How it works"
        title="Four steps from application to revenue"
        steps={AFFILIATE_PROCESS}
        surface="white"
      />

      {/* 4. FAQ Accordions */}
      <PartnerFaqAccordionBand
        heading="Questions affiliates ask"
        items={AFFILIATE_FAQS}
        surface="muted"
      />

      {/* 5. Cross Navigation */}
      <PartnerCrossNavBand excludeSlug="shopify-affiliate" surface="white" />

      {/* 6. Affiliate Sign Up Form */}
      <PartnerApplicationForm
        variant="affiliate"
        defaultModel="App affiliate"
        eyebrow="Sign up"
        heading="Tell us who your merchants are."
        formHeading="Affiliate partner application"
        intro={
          <p className="m-0">
            Tell us which Shopify Plus merchants or B2B stores you work with. Our app team reviews
            applications within two business days and gets your tracked partner links and sandbox
            credentials ready.
          </p>
        }
      />
    </>
  );
}
