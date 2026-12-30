import React from "react";
import Link from "next/link";
import type { ShopifyAppItem } from "@/content/types";
import { getLivePageSpec } from "@/content/live-editorial-registry";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildSoftwareAppJsonLd } from "@/lib/seo";
import { PillButton } from "@/components/ui/PillButton";
import { LiveLeftFaqSection } from "@/components/sections/LiveSubpageBlocks";
import { LiveEditorialBodyBlock } from "@/components/sections/LiveEditorialTemplates";
import { StrategyCallSection } from "@/components/sections/StrategyCallSection";
import { TilePaintCalculator } from "@/components/interactive/TilePaintCalculator";

const COVERAGE_VERTICALS = [
  "Tile & Stone",
  "Architectural Paint",
  "Hardwood & LVP Flooring",
  "Wallpaper & Murals",
  "Decking & Composite",
  "Artificial Turf",
  "Mulch & Landscape",
  "Custom Fencing",
];

const APP_TOUR_MAP: Record<string, string> = {
  "b2b-onboarding-wholesale": "/images/live/all/ca-app-wholesale-tour.jpg",
  "b2b-wishlist-project-planner": "/images/live/all/ca-app-wishlist-tour.jpg",
  "draft-order-invoices": "/images/live/all/ca-app-drafts-tour.jpg",
  "tile-paint-calculator": "/images/live/all/ca-app-calculator-tour.png",
};

const APP_PRIVACY_MAP: Record<string, string> = {
  "b2b-onboarding-wholesale": "/pages/privacy-policy-wholesale-goat-b2b-pricing-application",
  "b2b-wishlist-project-planner":
    "/pages/privacy-policy-b2b-wishlist-resource-project-planner-shop-application",
  "draft-order-invoices": "/pages/privacy-policy-draft-order-invoice-shop-app",
  "tile-paint-calculator": "/pages/data-handling",
};

export function AppDetailView({
  app,
  tourImage,
}: {
  app: ShopifyAppItem;
  tourImage: string;
}) {
  const isCalculator = app.slug === "tile-paint-calculator";
  const spec = getLivePageSpec(app.route);
  const resolvedTourImg = APP_TOUR_MAP[app.slug] || tourImage;
  const privacyHref = APP_PRIVACY_MAP[app.slug] || "/policies/privacy-policy";
  const resolvedFaqs = spec && spec.faqs.length > 0 ? spec.faqs : app.faqs;

  const sections =
    spec && spec.sections.length > 0
      ? spec.sections
      : [
          {
            id: "features",
            heading: "Built into real Shopify Plus workflows",
            paragraphs: [app.summary, app.pricingDetail],
            bullets: app.features,
          },
          {
            id: "execution",
            heading: "Execution Steps",
            paragraphs: [
              `Installed directly inside Shopify Admin and Online Store 2.0 themes with clean Polaris ergonomics.`,
            ],
            bullets: app.workflows,
          },
        ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Best Shopify Apps", path: "/pages/best-shopify-apps" },
              { name: app.name, path: app.route },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildSoftwareAppJsonLd({
              name: app.name,
              description: app.summary,
              priceLabel: app.pricingBadge,
              path: app.route,
            })
          ),
        }}
      />
      {resolvedFaqs.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildFaqJsonLd(resolvedFaqs)),
          }}
        />
      )}

      {/* Dark Live Shopify App Hero */}
      <section className="bg-[#071E54] text-[#FFFFFF] py-14 md:py-24 border-b border-white/15">
        <div className="ca-inner grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono-tech text-white/65">
              <Link href="/pages/best-shopify-apps" className="hover:text-[#93C5FD]">
                Best Shopify Apps
              </Link>
              <span>/</span>
              <span className="text-[#93C5FD]">
                {app.index} · {app.pricingBadge}
              </span>
              <span>·</span>
              <span>
                {app.rating} ({app.reviewCount} reviews)
              </span>
            </div>

            <h1 className="text-[clamp(2.25rem,4.4vw,4rem)] leading-[1.03] tracking-[-0.03em] text-white m-0">
              {spec?.h1 || app.name}
            </h1>

            <p className="text-[1.125rem] leading-[1.5] text-[#EAF1FF] max-w-[54ch] m-0">
              {app.tagline} — {app.summary}
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <PillButton href={app.appStoreUrl} external variant="light" size="sm">
                Install on Shopify App Store
              </PillButton>
              <PillButton href="/pages/contact" variant="outline" size="sm">
                Request Theme Setup Help
              </PillButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl border border-white/15 overflow-hidden bg-[#04143D]/60 shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={resolvedTourImg}
                alt={`${app.name} Shopify Admin and storefront workflow preview`}
                width={1200}
                height={750}
                className="w-full h-auto block"
              />
              <div className="px-5 py-3.5 bg-[#0C276B] border-t border-white/12 flex items-center justify-between text-xs font-mono-tech text-[#EAF1FF]">
                <span>Shopify Admin &amp; Buy Box Tour</span>
                <span className="px-2.5 py-1 rounded-full bg-white text-[#071B47] tabular-nums font-medium">
                  {app.tourDuration || "2:15 min"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {isCalculator && (
        <section className="bg-[#EDF3FC] text-[#071B47] py-14 md:py-20 border-b border-[#D8E2F0]/80">
          <div className="ca-inner space-y-6">
            <TilePaintCalculator />
            <div className="pt-4">
              <p className="ca-eyebrow text-[#0A3395] mb-3">
                8 Supported Coverage &amp; Measurement Verticals
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {COVERAGE_VERTICALS.map((vert) => (
                  <div
                    key={vert}
                    className="px-4 py-3 rounded-lg bg-white border border-[#D8E2F0] text-sm font-medium"
                  >
                    {vert}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      <LiveEditorialBodyBlock
        sections={sections}
        backHref="/pages/best-shopify-apps"
        backLabel="All Shopify Apps"
      />

      {/* Privacy & Security Ledger Link Strip */}
      <section className="bg-white text-[#071B47] pb-12 border-b border-[#D8E2F0]">
        <div className="ca-inner flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#D8E2F0] text-sm">
          <span className="text-[#405780]">
            App Data Protection &amp; GDPR Documentation · Algominds Ltd
          </span>
          <div className="flex flex-wrap gap-5 font-medium">
            <Link href={privacyHref} className="underline underline-offset-4 hover:text-[#0A3395]">
              App Privacy Policy
            </Link>
            <Link
              href="/pages/data-handling"
              className="underline underline-offset-4 hover:text-[#0A3395]"
            >
              Data Handling Architecture
            </Link>
          </div>
        </div>
      </section>

      <LiveLeftFaqSection
        id={`faq-app-${app.slug}`}
        eyebrow="App Documentation"
        statement={`${app.name} FAQs`}
        ctaLabel="Book a call"
        ctaHref="#book-a-call"
        items={resolvedFaqs}
      />

      <StrategyCallSection />
    </>
  );
}
