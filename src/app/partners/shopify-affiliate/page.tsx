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
        title="Install Shopify apps. Earn recurring revenue."
        description="Recommend AlgoMinds Shopify apps across your client stores and earn recurring commission for as long as merchants stay subscribed. Transparent terms, no exclusivity, zero quotas."
        bullets={AFFILIATE_HERO_BULLETS}
        primaryCtaLabel="Apply as an affiliate"
      />

      {/* 2. Apps in the Affiliate Program */}
      <section className="bg-[#EDF3FC] text-[#071B47] py-16 md:py-24 border-b border-[#D8E2F0]">
        <div className="ca-inner space-y-10 md:space-y-12">
          <div className="max-w-[780px] space-y-3">
            <p className="ca-eyebrow text-[#06349A] m-0">What you&apos;re promoting</p>
            <h2 className="ca-heading-2 text-[#071B47] m-0">Apps in the affiliate program</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {AFFILIATE_APPS.map((app) => (
              <article
                key={app.name}
                className="bg-white rounded-2xl border border-[#D8E2F0] overflow-hidden flex flex-col justify-between shadow-sm"
              >
                <div className="aspect-[16/10] overflow-hidden bg-[#F8FBFF] border-b border-[#D8E2F0]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={app.image}
                    alt={`${app.name} Shopify application interface preview by AlgoMinds`}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                  />
                </div>

                <div className="p-6 md:p-8 flex-1 flex flex-col justify-between gap-6">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="text-[1.375rem] font-medium text-[#071B47] m-0">{app.name}</h3>
                      <span className="px-3 py-1 rounded-full bg-[#EDF3FC] text-[#06349A] font-mono-tech text-xs font-semibold">
                        {app.price}
                      </span>
                    </div>
                    <p className="text-[0.95rem] leading-relaxed text-[#1E335C] m-0">
                      {app.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href="#apply"
                      className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-[#06349A] hover:bg-[#071E54] text-white text-sm font-medium transition-colors"
                    >
                      <span>Join program</span>
                      <span aria-hidden="true">→</span>
                    </a>
                    <Link
                      href={app.detailHref}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full border border-[#C5D4EB] text-sm font-medium text-[#071B47] hover:border-[#06349A] transition-colors"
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
        heading="Tell us who your merchants are"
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
