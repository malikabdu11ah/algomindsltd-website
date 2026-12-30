import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SHOPIFY_APPS } from "@/content/apps";
import { buildBreadcrumbJsonLd, buildPageMetadata, buildSoftwareAppJsonLd } from "@/lib/seo";
import { getSeoForRoute } from "@/lib/seo-meta";
import { PillButton } from "@/components/ui/PillButton";
import { LiveLeftFaqSection } from "@/components/sections/LiveSubpageBlocks";
import { LiveValuesGrid } from "@/components/sections/LiveProductSections";
import { StrategyCallSection } from "@/components/sections/StrategyCallSection";

export const metadata: Metadata = buildPageMetadata({
  ...getSeoForRoute("/pages/best-shopify-apps"),
  path: "/pages/best-shopify-apps",
});

const TOUR_CARDS = [
  {
    slug: "b2b-onboarding-wholesale",
    image: "/images/live/all/ca-app-wholesale-tour.jpg",
    privacyHref: "/pages/privacy-policy-wholesale-goat-b2b-pricing-application",
  },
  {
    slug: "b2b-wishlist-project-planner",
    image: "/images/live/all/ca-app-wishlist-tour.jpg",
    privacyHref: "/pages/privacy-policy-b2b-wishlist-resource-project-planner-shop-application",
  },
  {
    slug: "draft-order-invoices",
    image: "/images/live/all/ca-app-drafts-tour.jpg",
    privacyHref: "/pages/privacy-policy-draft-order-invoice-shop-app",
  },
  {
    slug: "tile-paint-calculator",
    image: "/images/live/all/ca-app-calculator-tour.png",
    privacyHref: "/pages/data-handling",
  },
] as const;

export default function BestShopifyAppsHubPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Best Shopify Apps", path: "/pages/best-shopify-apps" },
            ])
          ),
        }}
      />
      {SHOPIFY_APPS.map((app) => (
        <script
          key={app.slug}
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
      ))}

      {/* Dark Live Hero Banner */}
      <section className="bg-[#071E54] text-[#FFFFFF] py-16 md:py-24 border-b border-white/15">
        <div className="ca-inner grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="ca-eyebrow text-[#93C5FD]">5.0 ★ Algominds App Studio</p>
            <h1 className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] tracking-[-0.03em] text-white m-0">
              The best Shopify apps for B2B &amp; wholesale stores.
            </h1>
            <p className="text-[1.125rem] leading-[1.5] text-[#E2ECFF] max-w-[54ch] m-0">
              Four apps, one trade workflow — built inside multi-year Shopify Plus engagements
              like Zia Tile, BSD Haus, and Tillamook Country Smoker.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <PillButton href="/pages/tile-paint-calculator" variant="light" size="sm">
                Launch Live Tile/Paint Demo
              </PillButton>
              <PillButton href="/pages/contact" variant="outline" size="sm">
                Custom App Sprints
              </PillButton>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-xl border border-white/15 overflow-hidden bg-[#04143D]/55 aspect-[16/10] shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/live/all/ca-apps-brand-via-motif.jpg"
                alt="Best Shopify apps for B2B and wholesale storefronts showcase"
                width={1200}
                height={750}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Numbered 01-04 Trade Suite with Real Tour Previews */}
      <section className="bg-white text-[#071B47] py-16 md:py-24">
        <div className="ca-inner divide-y divide-[#D8E2F0] border-t border-b border-[#D8E2F0]">
          {SHOPIFY_APPS.slice(0, 4).map((app, i) => {
            const tour = TOUR_CARDS[i];
            return (
              <div
                key={app.slug}
                className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center py-14 md:py-16"
              >
                <div className="lg:col-span-6 space-y-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono-tech text-sm text-[#5B7299]">{app.index}</span>
                    <span className="px-3 py-1 rounded-full bg-[#0A3395] text-white font-mono-tech text-xs font-medium">
                      {app.pricingBadge}
                    </span>
                    <span className="px-3 py-1 rounded-full border border-[#D8E2F0] font-mono-tech text-xs text-[#2C426B]">
                      {app.rating} ({app.reviewCount} reviews)
                    </span>
                  </div>
                  <h2 className="text-[clamp(1.75rem,2.8vw,2.5rem)] leading-[1.08] tracking-[-0.03em] text-[#071B47] m-0">
                    {app.name}
                  </h2>
                  <p className="text-[1.0625rem] text-[#1E335C] leading-[1.55] m-0">{app.summary}</p>
                  <ul className="space-y-2.5 text-[0.9375rem] text-[#2C426B] list-none p-0 m-0">
                    {app.workflows.map((w) => (
                      <li key={w} className="flex items-start gap-2.5">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-[#0A3395] mt-2 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <PillButton href={app.route} variant="dark" size="sm">
                      Open App Details
                    </PillButton>
                    <Link
                      href={tour.privacyHref}
                      className="text-sm text-[#33486E] hover:text-[#071B47] underline underline-offset-4"
                    >
                      App Privacy Policy
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-6">
                  <Link
                    href={app.route}
                    className="group block rounded-xl border border-[#D8E2F0] overflow-hidden bg-[#EDF3FC] hover:border-[#0A3395] transition-colors"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={tour.image}
                      alt={`${app.name} interactive Shopify tour preview`}
                      className="w-full h-auto block transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                    <div className="px-5 py-3.5 bg-white border-t border-[#D8E2F0] flex items-center justify-between text-xs font-mono-tech">
                      <span>Interactive Product Tour Walkthrough</span>
                      <span className="px-2.5 py-1 rounded-full bg-[#071E54] text-white tabular-nums">
                        ▶ {app.tourDuration}
                      </span>
                    </div>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <LiveValuesGrid
        eyebrow="Why Algominds Apps"
        statement="Production software built on the exact APIs high-volume merchants depend on"
        items={[
          {
            eyebrow: "Performance",
            title: "Zero theme bloat",
            paragraphs: [
              "App embeds inject clean lightweight vanilla scripts with sub-20ms DOM hydration so Paid Media LCP never suffers.",
            ],
          },
          {
            eyebrow: "B2B Native",
            title: "Companies & net terms",
            paragraphs: [
              "Works directly with Shopify B2B catalogs, Draft Orders, and standard Shopify checkouts—no brittle workarounds.",
            ],
          },
          {
            eyebrow: "Security",
            title: "Audited infrastructure",
            paragraphs: [
              "Hosted across Vercel, Cloudflare, Neon Postgres, Upstash, and Trigger.dev with explicit GDPR data isolation.",
            ],
          },
        ]}
      />

      {/* Bonde Flagship Growth Engine */}
      <section className="bg-[#071E54] text-[#FFFFFF] py-16 md:py-24">
        <div className="ca-inner grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="ca-eyebrow text-[#93C5FD] m-0">05 · Flagship Subscriptions App</p>
            <h2 className="text-[clamp(2rem,3.4vw,3rem)] leading-[1.06] tracking-[-0.03em] text-white m-0">
              {SHOPIFY_APPS[4].name}
            </h2>
            <p className="text-[1.0625rem] text-[#EAF1FF] leading-[1.55] m-0">
              {SHOPIFY_APPS[4].summary}
            </p>
            <p className="font-mono-tech text-sm text-[#93C5FD] m-0">
              {SHOPIFY_APPS[4].pricingDetail}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <PillButton href={SHOPIFY_APPS[4].route} variant="light" size="sm">
                Read Bonde Architecture Study
              </PillButton>
              <Link
                href="/pages/privacy-policy-bundle-goat-power-bundles-application"
                className="inline-flex items-center min-h-[44px] px-4 rounded-full border border-white/25 text-sm text-[#F0F6FF] hover:border-white"
              >
                Privacy Policy
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/mockups/bonde.svg"
              alt="Bonde Subscriptions & Bundles Shopify app interface overview"
              className="w-full h-auto rounded-xl border border-white/15"
            />
          </div>
        </div>
      </section>

      <LiveLeftFaqSection
        id="faq-apps"
        eyebrow="FAQ"
        statement="Frequently asked questions"
        ctaLabel="Book a call"
        ctaHref="#book-a-call"
        items={[
          {
            question: "Do your public Shopify apps work on standard Shopify plans and Shopify Plus?",
            answer:
              "Yes. Every Algominds app installs seamlessly across all Shopify tiers, supporting native B2B Companies & Catalogs on Plus as well as custom wholesale price lists on Standard/Advanced.",
          },
          {
            question: "Can Algominds customize the styling of an app embed to match our store?",
            answer:
              "Yes. Our theme team helps merchants configure free styling embeds such as the Tile & Paint Calculator directly inside your live theme within 24 hours.",
          },
        ]}
      />

      <StrategyCallSection />
    </>
  );
}
