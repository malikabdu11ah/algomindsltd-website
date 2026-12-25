import React from "react";
import type { Metadata } from "next";
import { PRICING_CAPABILITIES, SPRINT_BUILT_FOR } from "@/content/site";
import { LIVE_PARTNER_CLIENTS } from "@/content/live-media";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildPageMetadata } from "@/lib/seo";
import { PillButton } from "@/components/ui/PillButton";
import { TestimonialsCarousel } from "@/components/sections/TestimonialsCarousel";
import { StrategyCallSection } from "@/components/sections/StrategyCallSection";
import {
  LiveBuildSpectrumSection,
  LiveLeftFaqSection,
  LiveMarqueeHero,
  LivePartnerClientsSection,
} from "@/components/sections/LiveSubpageBlocks";

export const metadata: Metadata = buildPageMetadata({
  title: "Pricing For Shopify Website Growth & Support Teams | Algominds",
  description:
    "Transparent pricing for Fractional Shopify Teams ($6k–$20k/mo with $6k Month One trial), Algominds Builds ($15k–$100k+, 6–12 weeks), and Targeted Sprints ($7.5k/wk).",
  path: "/pages/pricing",
});

const PRICING_FIT_FAQS = [
  {
    question: "Who it's for",
    answer:
      "Brands pushing into at minimum eight figures, if not nine, where improvements at scale pay for themselves.",
  },
  {
    question: "Who it's not for",
    answer:
      "Brands earlier than that, or teams looking for sporadic help. The model only works at the right stage, and we hold to that.",
  },
];

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Pricing", path: "/pages/pricing" },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildFaqJsonLd([
              ...PRICING_FIT_FAQS,
              {
                question: "How much does an Algominds Fractional Shopify Team cost?",
                answer:
                  "Fractional Shopify Teams range from $6,000 to $20,000 per month on 6- or 12-month terms, starting with a $6,000 paid Month One trial covering audit, fixes, and a 6-month roadmap.",
              },
              {
                question: "What is the price range for custom Shopify Plus builds and sprints?",
                answer:
                  "Custom Shopify Plus Builds start at $15,000 and run up to $100,000+ across 6–12 weeks, scoped line by line. Targeted Engineering Sprints are $7,500 per week.",
              },
            ])
          ),
        }}
      />
      {/* 1. Pricing Hero + Live Square-Corner Marquee */}
      <LiveMarqueeHero
        title="Three ways to work with us."
        description="We work with established Shopify brands that need their website to perform at a higher level. Our model replaces fragmented execution with one accountable team - through conversion-focused rebuilds & migrations, fractional web ownership, and targeted sprints that unlock momentum."
        ctaLabel="Schedule a Call"
        ctaHref="#book-a-call"
      />

      {/* 2. Fractional Shopify Teams ($6k to $20k / mo) */}
      <section id="retainers" className="bg-[#EDF3FC] text-[#071B47] py-12 md:py-[72px]">
        <div className="ca-inner grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-6 items-start">
          <div className="lg:col-span-7 flex flex-col items-start">
            <p className="ca-eyebrow text-[#0A3395] mb-6 md:mb-8">Fractional Shopify Teams</p>
            <h2 className="text-[2.75rem] md:text-[4.75rem] leading-none tracking-[-0.04em] m-0">
              The best hire you&apos;ve made.
            </h2>
            <p className="text-[1.75rem] md:text-[2.5rem] leading-none tracking-[-0.03em] mt-8 m-0">
              $6k to $20k <span className="text-[#5B7299]">a month</span>
            </p>
            <p className="mt-6 md:mt-8 text-[1.25rem] md:text-[1.5rem] leading-[1.3] tracking-[-0.03em] max-w-[38ch] mb-0">
              Tailored to your business needs. Replaces multiple specialists you don&apos;t have.
              Hand us as much as you need.
            </p>
            <p className="mt-3 text-[1rem] text-[#1E335C] m-0">
              12-month commitment rates. Six-month terms available. Month One, a paid trial, is
              $6,000.
            </p>
            <div className="flex flex-wrap gap-3 mt-10">
              <PillButton href="/products/shopify-fractional-teams" variant="dark" size="sm">
                See What&apos;s Included
              </PillButton>
              <PillButton href="#book-a-call" variant="outline" size="sm">
                Book a call
              </PillButton>
            </div>
          </div>

          <div className="lg:col-start-9 lg:col-span-4 pt-1.5">
            <p className="ca-eyebrow text-[#0A3395] pb-4 m-0">What you can hand us</p>
            <ol className="m-0 p-0 list-none border-t border-[#C5D4EB]">
              {PRICING_CAPABILITIES.map((cap) => (
                <li
                  key={cap.num}
                  className="flex items-baseline gap-4 py-3 border-b border-[#D8E2F0] text-[1.125rem] leading-[1.3] tracking-[-0.02em]"
                >
                  <span className="w-7 text-sm text-[#475E88] tabular-nums shrink-0">{cap.num}</span>
                  <span>{cap.label}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 3. Algominds Builds + Glowing Orange Distribution Graph */}
      <LiveBuildSpectrumSection />

      {/* 4. Targeted Sprints ($7.5k / wk) */}
      <section id="sprints" className="bg-[#F8FBFF] text-[#071B47] py-12 md:py-[72px]">
        <div className="ca-inner grid grid-cols-1 lg:grid-cols-12 gap-y-12 lg:gap-x-6 items-start">
          <div className="lg:col-span-7 flex flex-col items-start">
            <p className="ca-eyebrow text-[#0A3395] mb-6 md:mb-8">Sprints</p>
            <h2 className="text-[2.75rem] md:text-[4.75rem] leading-none tracking-[-0.04em] m-0">
              For a defined job, done fast.
            </h2>
            <p className="text-[1.75rem] md:text-[2.5rem] leading-none tracking-[-0.03em] mt-8 m-0">
              $7.5k <span className="text-[#5B7299]">a week</span>
            </p>
            <p className="mt-6 md:mt-8 text-[1.25rem] md:text-[1.5rem] leading-[1.3] tracking-[-0.03em] max-w-[38ch] mb-0">
              One week of the senior team on your job, starting on day one. No long-term commitment.
            </p>
            <p className="mt-3 text-[1rem] text-[#1E335C] max-w-[54ch] m-0">
              We scope the job and quote it in weeks before we start. Each week is invoiced before
              it begins. Apps we build get 30 days of fixes after launch, then App care covers
              hosting, updates and fixes. Smaller changes are quoted by the day.
            </p>
            <div className="mt-10">
              <PillButton href="#book-a-call" variant="dark" size="sm">
                Book a call
              </PillButton>
            </div>
          </div>

          <div className="lg:col-start-9 lg:col-span-4 pt-1.5">
            <p className="ca-eyebrow text-[#0A3395] pb-4 m-0">Built for</p>
            <ol className="m-0 p-0 list-none border-t border-[#C5D4EB]">
              {SPRINT_BUILT_FOR.map((item) => (
                <li
                  key={item.num}
                  className="flex items-baseline gap-4 py-3 border-b border-[#D8E2F0] text-[1.125rem] leading-[1.3] tracking-[-0.02em]"
                >
                  <span className="w-7 text-sm text-[#475E88] tabular-nums shrink-0">
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 5. Built To Stick Around — 4 Partner Showcase Rows */}
      <LivePartnerClientsSection
        eyebrow="Built to stick around"
        statement={
          <>
            We don&apos;t just launch projects.{" "}
            <strong className="font-normal text-[#071B47]">
              We build long-term partnerships, becoming an extension of your team as your business
              evolves.
            </strong>
          </>
        }
        ctaLabel="Book a call"
        ctaHref="#book-a-call"
        clients={LIVE_PARTNER_CLIENTS}
      />

      {/* 6. Testimonials Carousel */}
      <TestimonialsCarousel />

      {/* 7. Strategy Call Intro + Who It's For FAQ */}
      <LiveLeftFaqSection
        id="pricing-fit-faq"
        eyebrow="Book a strategy call"
        statement="The first call is an introduction: some light discovery and a feel for whether we are a fit on both sides. If we are, the next step is Month One: an audit, the first fixes and a roadmap for the next six months. Then you hand your store's entire task list to a senior team that integrates with yours. No training, no ramp."
        items={PRICING_FIT_FAQS}
      />

      {/* 8. Strategy Call Scheduler */}
      <StrategyCallSection />
    </>
  );
}
