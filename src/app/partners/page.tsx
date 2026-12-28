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

      {/* 1. Hero Section */}
      <section className="bg-gradient-to-b from-[#071E54] via-[#071E54] to-[#06349A] text-white pt-10 pb-14 md:pt-16 md:pb-20 border-b border-white/15">
        <div className="ca-inner space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="ca-eyebrow text-[#93C5FD] m-0">AlgoMinds Partner Program</p>
              <h1 className="text-[clamp(2.5rem,5vw,4.35rem)] leading-[1.02] tracking-[-0.03em] font-normal text-white m-0">
                Sell, deliver, or refer. One program, four ways in.
              </h1>
              <p className="text-[1.125rem] leading-[1.55] text-[#E2ECFF] max-w-[54ch] m-0">
                Resell AlgoMinds Shopify Plus services and apps in your market, deliver under your
                own brand with our engineering behind you, or simply make the introduction. Senior
                Shopify Plus teams across the UK and Islamabad, ready for your clients.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <PillButton href="#apply" variant="light" size="sm">
                  Become a partner
                </PillButton>
                <PillButton href="#models" variant="outline" size="sm">
                  Compare models
                </PillButton>
              </div>
            </div>

            <div className="lg:col-span-6">
              <PartnerOverviewHeroVisual />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/20">
            {PARTNER_METRICS.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <p className="text-[2rem] md:text-[2.5rem] leading-none font-normal tracking-[-0.03em] text-white tabular-nums m-0">
                  {stat.value}
                </p>
                <p className="text-sm text-[#DBEAFE]/80 m-0">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Four Ways to Partner (2x2 Grid) */}
      <section id="models" className="bg-white text-[#071B47] py-16 md:py-24 border-b border-[#D8E2F0]">
        <div className="ca-inner space-y-10 md:space-y-14">
          <div className="max-w-[780px] space-y-3">
            <p className="ca-eyebrow text-[#06349A] m-0">Four ways to partner</p>
            <h2 className="ca-heading-2 text-[#071B47] m-0">
              Pick the model that fits how you work with clients
            </h2>
            <p className="text-[1.0625rem] leading-relaxed text-[#1E335C] max-w-[58ch] m-0">
              Every model is open globally. Start with one, add another later—and reseller partners
              often begin with a single referral.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PARTNER_MODELS.map((model) => (
              <article
                key={model.slug}
                className="rounded-2xl border border-[#D8E2F0] bg-[#F8FBFF] hover:border-[#06349A] p-7 md:p-9 flex flex-col justify-between gap-6 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="ca-eyebrow text-xs text-[#06349A]">{model.eyebrow}</span>
                    <span className="px-3 py-1 rounded-full bg-[#06349A] text-white text-xs font-mono-tech font-medium">
                      {model.badge}
                    </span>
                  </div>

                  <h3 className="text-[1.625rem] font-medium tracking-[-0.025em] text-[#071B47] m-0">
                    {model.title}
                  </h3>
                  <p className="text-[1rem] leading-relaxed text-[#1E335C] m-0">
                    {model.description}
                  </p>

                  <ul className="space-y-2.5 pt-2 m-0 p-0 list-none text-sm text-[#1E335C]">
                    {model.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span className="text-[#06349A] font-semibold" aria-hidden="true">
                          ✓
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#D8E2F0]">
                  <Link
                    href={model.route}
                    className="inline-flex items-center gap-2 text-base font-medium text-[#06349A] hover:underline underline-offset-4"
                  >
                    <span>{model.ctaLabel}</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. White-Label Delivery Showcase (Dark Navy Band) */}
      <section className="bg-[#071E54] text-white py-16 md:py-24">
        <div className="ca-inner">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <p className="ca-eyebrow text-[#93C5FD] m-0">White-label delivery</p>
              <h2 className="ca-heading-2 text-white m-0">
                Your brand on the proposal. Our engineers behind it.
              </h2>
              <p className="text-[1.0625rem] leading-relaxed text-[#E2ECFF] m-0">
                Keep full brand ownership across strategy, account management, and client demos while
                AlgoMinds Shopify Plus engineers execute inside your workflow across DTC builds, B2B
                wholesale portals, CRO, and AI tooling.
              </p>

              <div className="flex flex-wrap gap-2.5 pt-1">
                {["Your NDA", "Your tools", "Your process", "Clean IP transfer"].map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-white/25 bg-white/[0.06] text-xs font-mono-tech text-[#DBEAFE]"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WHITE_LABEL_COMMITMENTS.map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-white/15 bg-white/[0.05] p-6 space-y-2.5"
                >
                  <h3 className="text-[1.1875rem] font-medium text-white m-0">{card.title}</h3>
                  <p className="text-sm leading-relaxed text-[#DBEAFE]/85 m-0">{card.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Built for Global Resale (4-Column Regions) */}
      <PartnerSimpleCardGridSection
        eyebrow="Built for global resale"
        title="Sell in your market, deliver from ours"
        items={PARTNER_REGIONS}
        columns={4}
        surface="white"
      />

      {/* 5. How It Works (01-04 Process Steps) */}
      <PartnerProcessBand
        eyebrow="How it works"
        title="From application to first shared deal"
        steps={PARTNER_MAIN_PROCESS}
        surface="muted"
      />

      {/* 6. Partner Application Form */}
      <PartnerApplicationForm
        variant="overview"
        defaultModel="Reseller"
        heading="Tell us how you want to partner"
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
