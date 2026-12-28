import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildPageMetadata } from "@/lib/seo";
import { getSeoForRoute } from "@/lib/seo-meta";
import {
  REFERRAL_FAQS,
  REFERRAL_NO_OBLIGATIONS,
  REFERRAL_PERSONAS,
  REFERRAL_PROCESS,
  REFERRAL_RATE_BANDS,
} from "@/content/partners";
import {
  PartnerCrossNavBand,
  PartnerFaqAccordionBand,
  PartnerProcessBand,
  PartnerTrackHero,
} from "@/components/sections/PartnerTrackSections";
import { PartnerApplicationForm } from "@/components/interactive/PartnerApplicationForm";

export const metadata: Metadata = buildPageMetadata({
  ...getSeoForRoute("/partners/referral"),
  path: "/partners/referral",
});

export default function ReferralPartnerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Partner Program", path: "/partners" },
              { name: "Referral Partner", path: "/partners/referral" },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildFaqJsonLd(REFERRAL_FAQS)),
        }}
      />

      {/* 1. Hero */}
      <PartnerTrackHero
        track="referral"
        breadcrumbLabel="Referral Partner"
        eyebrow="Referral Partner"
        title="Make the introduction. Get paid on closed business."
        description="Send the introduction and stay as involved as you like. No certification, no quota, no exclusivity—just a clear fee on closed engagements and trailing share as accounts grow."
        primaryCtaLabel="Refer a client"
      />

      {/* 2. How It Works */}
      <PartnerProcessBand
        eyebrow="How it works"
        title="Four steps, and only the first one is on you"
        steps={REFERRAL_PROCESS}
        surface="muted"
      />

      {/* 3. What Counts as a Referral & Rate Bands */}
      <section className="bg-white text-[#071B47] py-16 md:py-24 border-b border-[#D8E2F0]">
        <div className="ca-inner space-y-12">
          <div className="max-w-[780px] space-y-4">
            <p className="ca-eyebrow text-[#06349A] m-0">What earns a fee</p>
            <h2 className="ca-heading-2 text-[#071B47] m-0">What counts as a referral</h2>
            <p className="text-[1.0625rem] leading-relaxed text-[#1E335C] m-0">
              A referral is a named company, a named decision-maker, and a concrete commerce need—not
              a cold contact list. Once accepted, that opportunity stays attributed to you for 12
              months through proposal and first expansion.
            </p>
          </div>

          <div className="space-y-6">
            <div className="max-w-[760px] space-y-2">
              <h3 className="text-[1.5rem] font-medium tracking-[-0.02em] text-[#071B47] m-0">
                Your rate moves with the relationship
              </h3>
              <p className="text-[1rem] leading-relaxed text-[#1E335C] m-0">
                Everyone starts cleanly on one entry band. Partners introducing qualified brands that
                convert consistently move into higher revenue-share tiers reviewed quarterly in
                writing.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {REFERRAL_RATE_BANDS.map((band) => (
                <div
                  key={band.title}
                  className="rounded-2xl border border-[#D8E2F0] bg-[#EDF3FC]/65 p-7 space-y-2.5"
                >
                  {band.eyebrow && (
                    <p className="ca-eyebrow text-xs text-[#06349A] m-0">{band.eyebrow}</p>
                  )}
                  <h4 className="text-[1.25rem] font-medium text-[#071B47] m-0">{band.title}</h4>
                  <p className="text-[0.95rem] leading-relaxed text-[#1E335C] m-0">
                    {band.description}
                  </p>
                </div>
              ))}
            </div>

            <p className="text-sm text-[#475E88] max-w-[76ch] m-0">
              Three factors shape your band: deal size, frequency of qualified introductions, and
              close rate. Full custom Shopify Plus builds and multi-month retainers qualify for our
              strongest payout schedule.
            </p>
          </div>
        </div>
      </section>

      {/* 4. No Certification / No Quota / No Exclusivity */}
      <section className="bg-[#EDF3FC] text-[#071B47] py-16 md:py-24 border-b border-[#D8E2F0]">
        <div className="ca-inner space-y-10">
          <div className="max-w-[760px] space-y-3">
            <p className="ca-eyebrow text-[#06349A] m-0">What you do not have to do</p>
            <h2 className="ca-heading-2 text-[#071B47] m-0">
              No certification. No quota. No exclusivity.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {REFERRAL_NO_OBLIGATIONS.map((item) => (
              <div
                key={item}
                className="rounded-2xl bg-white border border-[#D8E2F0] p-6 space-y-3"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#EDF3FC] text-[#06349A] font-mono-tech text-sm font-semibold"
                >
                  ✕
                </span>
                <p className="text-[1rem] font-medium leading-snug text-[#071B47] m-0">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Who Refers Well (6 Persona Cards) */}
      <section className="bg-white text-[#071B47] py-16 md:py-24 border-b border-[#D8E2F0]">
        <div className="ca-inner space-y-10">
          <div className="max-w-[760px] space-y-3">
            <p className="ca-eyebrow text-[#06349A] m-0">Who this fits</p>
            <h2 className="ca-heading-2 text-[#071B47] m-0">Who refers well</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {REFERRAL_PERSONAS.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-[#F8FBFF] border border-[#D8E2F0] p-6 md:p-7 space-y-2.5"
              >
                <h3 className="text-[1.25rem] font-medium text-[#071B47] m-0">{item.title}</h3>
                <p className="text-[0.95rem] leading-relaxed text-[#1E335C] m-0">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <p className="text-sm text-[#475E88] m-0">
            Prefer recurring monthly commissions on Shopify apps instead of one-time services
            introductions?{" "}
            <Link
              href="/partners/shopify-affiliate"
              className="text-[#06349A] font-medium underline underline-offset-4"
            >
              Explore the Shopify app affiliate program
            </Link>{" "}
            for recurring SaaS shares.
          </p>
        </div>
      </section>

      {/* 6. FAQ Accordions (6 initial + Show More for 7th) */}
      <PartnerFaqAccordionBand
        heading="Questions referrers ask"
        items={REFERRAL_FAQS}
        initialVisibleCount={6}
        surface="muted"
      />

      {/* 7. Cross Navigation */}
      <PartnerCrossNavBand excludeSlug="referral" surface="white" />

      {/* 8. Apply Form */}
      <PartnerApplicationForm
        variant="track"
        defaultModel="Referral"
        heading="Send us the introduction"
        formHeading="Referral application"
        notesLabel="Who you're introducing (optional)"
        notesPlaceholder="Company name, website, or brief Shopify scope"
        intro={
          <p className="m-0">
            Every referral partner application is reviewed within two business days. Once approved,
            you get a warm-intro agreement, attribution terms in writing, and direct access to our
            partner desk.
          </p>
        }
      />
    </>
  );
}
