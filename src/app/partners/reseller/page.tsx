import React from "react";
import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildPageMetadata } from "@/lib/seo";
import { getSeoForRoute } from "@/lib/seo-meta";
import {
  RESELLER_BENEFITS,
  RESELLER_CATALOG,
  RESELLER_FAQS,
  RESELLER_FIT_ALT,
  RESELLER_FIT_YES,
  RESELLER_PROCESS,
  RESELLER_TERRITORIES,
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
  ...getSeoForRoute("/partners/reseller"),
  path: "/partners/reseller",
});

export default function ResellerPartnerPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Partner Program", path: "/partners" },
              { name: "Reseller Partner", path: "/partners/reseller" },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildFaqJsonLd(RESELLER_FAQS)),
        }}
      />

      {/* 1. Hero */}
      <PartnerTrackHero
        track="reseller"
        breadcrumbLabel="Reseller Partner"
        eyebrow="Reseller Partner"
        title="Reseller Partner Program Software & Shopify Plus."
        description="Territory margin, 12-month deal registration, and pre-sales Shopify Plus architects on your calls. You hold the contract; we price, scope, and deliver behind you."
        primaryCtaLabel="Apply as a reseller"
      />

      {/* 2. What You Can Resell */}
      <PartnerSimpleCardGridSection
        eyebrow="What you can resell"
        title="One agreement, the full catalog"
        items={RESELLER_CATALOG}
        columns={3}
        surface="muted"
      />

      {/* 3. What the Agreement Gives You */}
      <PartnerProcessBand
        eyebrow="What the agreement gives you"
        title="Margin, protection, and people on your calls"
        steps={RESELLER_BENEFITS}
        surface="white"
      />

      {/* 4. Territories */}
      <PartnerSimpleCardGridSection
        eyebrow="Territories"
        title="Sell in your market, deliver from ours"
        items={RESELLER_TERRITORIES}
        columns={4}
        surface="muted"
        footerNote="Every market is open. The four groups above outline our registered UK base and primary delivery overlap zones; anywhere else, you lead locally and we deliver with pre-agreed overlap hours."
      />

      {/* 5. Process Steps */}
      <PartnerProcessBand
        eyebrow="How it works"
        title="From application to first registered deal"
        steps={RESELLER_PROCESS}
        surface="white"
      />

      {/* 6. Who This Fits */}
      <PartnerFitBand
        title="Is reselling the right model for you?"
        fitItems={RESELLER_FIT_YES}
        alternativeItems={RESELLER_FIT_ALT}
      />

      {/* 7. FAQ Accordions */}
      <PartnerFaqAccordionBand
        heading="Questions resellers ask"
        items={RESELLER_FAQS}
        surface="white"
      />

      {/* 8. Cross Navigation */}
      <PartnerCrossNavBand excludeSlug="reseller" surface="muted" />

      {/* 9. Apply Form */}
      <PartnerApplicationForm
        variant="track"
        defaultModel="Reseller"
        heading="Tell us your market"
        formHeading="Reseller application"
        intro={
          <p className="m-0">
            Every reseller application is reviewed within two business days. If it fits, you receive
            a call, territory terms in writing, and a named partner contact—not a portal login and
            silence.
          </p>
        }
      />
    </>
  );
}
