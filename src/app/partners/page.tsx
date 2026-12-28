import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { getSeoForRoute } from "@/lib/seo-meta";
import {
  PARTNER_MAIN_PROCESS,
  PARTNER_METRICS,
  PARTNER_MODELS,
  PARTNER_REGIONS,
  WHITE_LABEL_COMMITMENTS,
} from "@/content/partners";
import { PillButton } from "@/components/ui/PillButton";
import { PartnerOverviewHeroVisual } from "@/components/sections/PartnerVisuals";
import {
  PartnerProcessBand,
  PartnerSimpleCardGridSection,
} from "@/components/sections/PartnerTrackSections";
import { PartnerApplicationForm } from "@/components/interactive/PartnerApplicationForm";

export const metadata: Metadata = buildPageMetadata({
  ...getSeoForRoute("/partners"),
  path: "/partners",
});

export default function PartnersProgramPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Partner Program", path: "/partners" },
            ])
          ),
        }}
      />

      {/* 1. Conspire-Style Executive Hero */}
      <section className="bg-[#071E54] text-white pt-10 pb-14 md:pt-16 md:pb-20 border-b border-white/15">
        <div className="ca-inner space-y-12 md:space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-6">
              <p className="ca-eyebrow text-[#93C5FD] m-0">AlgoMinds Partner Program</p>
              <h1 className="ca-heading-1 text-white m-0">
                Sell, deliver, or refer. One program, four ways in.
              </h1>
            </div>

            <div className="lg:col-span-5 flex flex-col items-start gap-6">
              <p className="text-[1.0625rem] leading-[1.5] text-[#E2ECFF] m-0">
                Resell AlgoMinds Shopify Plus services and apps in your market, deliver under your
                own brand with our engineering behind you, or simply make the introduction. Senior
                teams across the UK and Islamabad, ready for your clients.
              </p>
              <div className="flex flex-wrap gap-3">
                <PillButton href="#apply" variant="light" size="sm">
                  Become a partner
                </PillButton>
                <PillButton href="#models" variant="outline" size="sm">
                  Compare models
                </PillButton>
              </div>
            </div>
          </div>

          <PartnerOverviewHeroVisual />

          {/* Hairline 3-column metrics strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-b border-white/20 divide-y sm:divide-y-0 sm:divide-x divide-white/20">
            {PARTNER_METRICS.map((stat) => (
              <div key={stat.label} className="py-6 sm:px-6 first:sm:pl-0 last:sm:pr-0 space-y-1">
                <p className="text-[2.25rem] md:text-[3rem] leading-none font-normal tracking-[-0.03em] text-white tabular-nums m-0">
                  {stat.value}
                </p>
                <p className="ca-eyebrow text-xs text-[#93C5FD] m-0 pt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Four Ways to Partner (Conspire Hairline Index Matrix) */}
      <section id="models" className="bg-white text-[#071B47] py-14 md:py-24">
        <div className="ca-inner space-y-12 md:space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <p className="ca-eyebrow text-[#06349A] lg:col-span-4 lg:pt-1.5 m-0">
              Four ways to partner
            </p>
            <div className="lg:col-span-8 space-y-4">
              <h2 className="text-[2rem] md:text-[3rem] leading-[1.1] tracking-[-0.03em] md:indent-[1.78em] text-[#071B47] m-0">
                Pick the model that fits how you work with clients
              </h2>
              <p className="text-[1.0625rem] leading-relaxed text-[#1E335C] max-w-[58ch] m-0">
                Every model is open globally. Start with one, add another later—and reseller
                partners often begin with a single referral.
              </p>
            </div>
          </div>

          <div className="border-b border-[#C5D4EB]">
            {PARTNER_MODELS.map((model, idx) => (
              <article
                key={model.slug}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-10 md:py-12 border-t border-[#C5D4EB] items-start"
              >
                <div className="lg:col-span-3 space-y-3">
                  <div className="flex items-center gap-3">
                    <span className="font-mono-tech text-3xl leading-none text-[#06349A] tabular-nums">
                      {`0${idx + 1}`}
                    </span>
                    <span className="px-2.5 py-1 bg-[#06349A] text-white text-xs font-mono-tech uppercase tracking-[0.05em]">
                      {model.eyebrow} · {model.badge}
                    </span>
                  </div>
                  <h3 className="text-[1.75rem] md:text-[2.125rem] leading-[1.1] tracking-[-0.03em] font-normal text-[#071B47] m-0">
                    <Link href={model.route} className="hover:text-[#06349A] transition-colors">
                      {model.title}
                    </Link>
                  </h3>
                </div>

                <div className="lg:col-span-4">
                  <p className="text-[1rem] leading-[1.55] text-[#1E335C] m-0">
                    {model.description}
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-col items-start gap-5">
                  <ul className="w-full divide-y divide-[#D8E2F0] border-t border-b border-[#D8E2F0] m-0 p-0 list-none text-sm text-[#071B47]">
                    {model.bullets.map((bullet) => (
                      <li key={bullet} className="py-2.5 flex items-start gap-2.5">
                        <span className="text-[#06349A] font-bold" aria-hidden="true">
                          ✓
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <PillButton href={model.route} variant="dark" size="sm">
                    {model.ctaLabel}
                  </PillButton>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. White-Label Delivery Showcase (Conspire `.ca-story` Dark Section) */}
      <section className="bg-[#071E54] text-white py-14 md:py-24">
        <div className="ca-inner space-y-12 md:space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-4 space-y-5">
              <p className="ca-eyebrow text-[#93C5FD] m-0">White-label delivery</p>
              <div className="flex flex-wrap gap-2">
                {["Your NDA", "Your tools", "Your process", "Clean IP transfer"].map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center px-3 py-1 border border-white/25 rounded-full text-xs font-mono-tech text-[#DBEAFE]"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <h2 className="text-[2rem] md:text-[3rem] leading-[1.1] tracking-[-0.03em] md:indent-[1.78em] text-white m-0">
                Your brand on the proposal. Our engineers behind it.
              </h2>
              <p className="text-[1.0625rem] leading-relaxed text-[#E2ECFF] max-w-[58ch] m-0">
                Keep full brand ownership across strategy, account management, and client demos while
                AlgoMinds Shopify Plus engineers execute inside your workflow across DTC builds, B2B
                wholesale portals, CRO, and AI tooling.
              </p>
            </div>
          </div>

          <div className="border-b border-white/20">
            {WHITE_LABEL_COMMITMENTS.map((card, idx) => (
              <div
                key={card.title}
                className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-8 md:py-10 border-t border-white/20 items-baseline"
              >
                <span className="lg:col-span-2 font-mono-tech text-2xl text-white/35 tabular-nums">
                  {`0${idx + 1}`}
                </span>
                <h3 className="lg:col-span-4 text-[1.5rem] font-normal tracking-[-0.025em] text-white m-0">
                  {card.title}
                </h3>
                <p className="lg:col-span-6 text-[1rem] leading-[1.55] text-[#DBEAFE] m-0">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Built for Global Resale (Conspire Hairline 4-Column Regions) */}
      <PartnerSimpleCardGridSection
        eyebrow="Built for global resale"
        title="Sell in your market, deliver from ours"
        items={PARTNER_REGIONS}
        columns={4}
        surface="white"
      />

      {/* 5. How It Works (Conspire 01-04 Hairline Process Strip) */}
      <PartnerProcessBand
        eyebrow="How it works"
        title="From application to first shared deal"
        steps={PARTNER_MAIN_PROCESS}
        surface="muted"
      />

      {/* 6. Partner Application Form (Conspire Underline Input Architecture) */}
      <PartnerApplicationForm
        variant="overview"
        defaultModel="Reseller"
        heading="Tell us how you want to partner."
        intro={
          <p className="m-0">
            Tell us which markets and Shopify merchants you serve. Our partner team responds within
            two business days—or explore{" "}
            <Link
              href="/partners/shopify-affiliate"
              className="text-white underline underline-offset-4 hover:text-[#93C5FD]"
            >
              the app affiliate program
            </Link>{" "}
            for recurring app commissions.
          </p>
        }
      />
    </>
  );
}
