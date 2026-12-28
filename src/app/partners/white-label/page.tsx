import React from "react";
import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildPageMetadata } from "@/lib/seo";
import { getSeoForRoute } from "@/lib/seo-meta";
import {
  WHITE_LABEL_FAQS,
  WHITE_LABEL_FIT_ALT,
  WHITE_LABEL_FIT_YES,
  WHITE_LABEL_PILLARS,
  WHITE_LABEL_PODS,
  WHITE_LABEL_PROCESS,
} from "@/content/partners";
import {
  PartnerCrossNavBand,
  PartnerFaqAccordionBand,
  PartnerFitBand,
  PartnerProcessBand,
  PartnerSimpleCardGridSection,
  PartnerTrackHero,
} from "@/components/sections/PartnerTrackSections";
import { PartnerApplicationForm } from "@/components/interactive/PartnerApplicationForm";

export const metadata: Metadata = buildPageMetadata({
  ...getSeoForRoute("/partners/white-label"),
  path: "/partners/white-label",
});

export default function WhiteLabelPartnerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Partner Program", path: "/partners" },
              { name: "White Label Delivery", path: "/partners/white-label" },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildFaqJsonLd(WHITE_LABEL_FAQS)),
        }}
      />

      {/* 1. Hero */}
      <PartnerTrackHero
        track="white-label"
        breadcrumbLabel="White Label Delivery"
        eyebrow="White Label Delivery"
        title="Your brand on the proposal. Our engineers behind it."
        description="Sell as your own studio and deliver with our senior Shopify Plus team. Your NDA, your tools, your process—completely invisible in everything your client sees."
        primaryCtaLabel="Apply for white-label delivery"
      />

      {/* 2. Four Commitments */}
      <PartnerSimpleCardGridSection
        eyebrow="What invisible actually means"
        title="Four commitments, in the agreement"
        items={WHITE_LABEL_PILLARS}
        columns={4}
        surface="muted"
      />

      {/* 3. Pod Scaling Model */}
      <section className="bg-white text-[#071B47] py-16 md:py-24 border-b border-[#D8E2F0]">
        <div className="ca-inner space-y-10 md:space-y-12">
          <div className="max-w-[780px] space-y-3">
            <p className="ca-eyebrow text-[#06349A] m-0">Pods</p>
            <h2 className="ca-heading-2 text-[#071B47] m-0">
              Start with two engineers. Grow to a product team.
            </h2>
            <p className="text-[1.0625rem] leading-relaxed text-[#1E335C] max-w-[60ch] m-0">
              Pods scale alongside each client engagement rather than locking you into annual overhead.
              Begin with two engineers in discovery, add design and QA once scope firms up, and run a
              full product squad on launch.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHITE_LABEL_PODS.map((pod) => (
              <div
                key={pod.stage}
                className="rounded-2xl border border-[#D8E2F0] bg-[#F8FBFF] p-7 space-y-3"
              >
                <span className="inline-block px-3 py-1 rounded-full bg-[#06349A] text-white font-mono-tech text-xs font-medium">
                  {pod.composition}
                </span>
                <h3 className="text-[1.375rem] font-medium text-[#071B47] m-0">{pod.stage}</h3>
                <p className="text-[0.95rem] leading-relaxed text-[#1E335C] m-0">
                  {pod.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Compliance & Exit-Clean Architecture */}
      <section className="bg-[#071E54] text-white py-16 md:py-24">
        <div className="ca-inner grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-2xl border border-white/15 bg-white/[0.05] p-7 md:p-9 space-y-4">
            <p className="ca-eyebrow text-[#93C5FD] m-0">Compliance and contracting</p>
            <h3 className="text-[1.5rem] font-medium text-white m-0">
              Accountable contracting &amp; clean delivery
            </h3>
            <p className="text-[1rem] leading-relaxed text-[#E2ECFF] m-0">
              Contracts run cleanly through AlgoMinds Ltd (Registered in England, Co. No. 10384104),
              paired with GDPR-conscious data practices, mandatory pull-request code reviews, and
              role-based repository access for every client store.
            </p>
            <div className="flex flex-wrap gap-2 pt-2">
              {["UK Registered (10384104)", "GDPR Aligned", "Peer PR Reviews", "Mutual NDA"].map(
                (badge) => (
                  <span
                    key={badge}
                    className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-mono-tech text-[#DBEAFE]"
                  >
                    {badge}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/[0.05] p-7 md:p-9 space-y-4">
            <p className="ca-eyebrow text-[#93C5FD] m-0">Exit clean</p>
            <h3 className="text-[1.5rem] font-medium text-white m-0">
              Built so you can walk away with everything
            </h3>
            <p className="text-[1rem] leading-relaxed text-[#E2ECFF] m-0">
              Clean handover is engineered from day one, never scrambled at the finish line. GitHub
              repositories belong to you, architecture notes are documented for internal teams, and
              API credentials and third-party accounts stay under your agency&apos;s custody.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Process Steps */}
      <PartnerProcessBand
        eyebrow="How it works"
        title="From application to first pod"
        steps={WHITE_LABEL_PROCESS}
        surface="white"
      />

      {/* 6. Who This Fits */}
      <PartnerFitBand
        title="Is white-label the right model for you?"
        fitItems={WHITE_LABEL_FIT_YES}
        alternativeItems={WHITE_LABEL_FIT_ALT}
      />

      {/* 7. FAQ Accordions */}
      <PartnerFaqAccordionBand
        heading="Questions agencies ask"
        items={WHITE_LABEL_FAQS}
        surface="white"
      />

      {/* 8. Cross Navigation */}
      <PartnerCrossNavBand excludeSlug="white-label" surface="muted" />

      {/* 9. Apply Form */}
      <PartnerApplicationForm
        variant="track"
        defaultModel="White label delivery"
        heading="Tell us what you are turning away"
        formHeading="White-label application"
        intro={
          <p className="m-0">
            Our partner lead reviews every agency application within two business days. If there is a
            match, we set up an intro call, sign your mutual NDA, and share transparent rate bands.
          </p>
        }
      />
    </>
  );
}
