"use client";

import React, { useMemo, useState } from "react";
import { CaOrb } from "@/components/interactive/CaOrb";
import { PillButton } from "@/components/ui/PillButton";

export interface ProcessPhaseItem {
  code?: string;
  title: string;
  description: string;
}

export interface ValuesCardItem {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
}

export function LiveProcessGrid({
  eyebrow,
  statement,
  ctaLabel = "Schedule a Call",
  ctaHref = "#book-a-call",
  items,
  dark = false,
}: {
  eyebrow: string;
  statement: React.ReactNode;
  ctaLabel?: string;
  ctaHref?: string;
  items: ProcessPhaseItem[];
  dark?: boolean;
}) {
  return (
    <section
      className={
        dark
          ? "bg-[#071E54] text-[#FFFFFF] py-16 md:py-24 border-t border-white/12"
          : "bg-white text-[#071B47] py-16 md:py-24 border-t border-[#D8E2F0]/80"
      }
    >
      <div className="ca-inner">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-14 md:mb-20 items-start">
          <div className="lg:col-span-4 flex flex-col items-start gap-6">
            <h2 className={`ca-eyebrow m-0 ${dark ? "text-[#93C5FD]" : "text-[#516891]"}`}>
              {eyebrow}
            </h2>
            {ctaLabel && (
              <PillButton href={ctaHref} variant={dark ? "light" : "dark"} size="sm">
                {ctaLabel}
              </PillButton>
            )}
          </div>
          <div className="lg:col-span-8">
            <div
              className={`ca-statement max-w-[30ch] ${dark ? "text-white" : "text-[#071B47]"}`}
            >
              {statement}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, idx) => (
            <div
              key={item.title}
              className={`flex flex-col justify-between gap-10 min-h-[250px] p-7 rounded-lg ${
                dark
                  ? "bg-white/[0.04] border border-white/12 text-white"
                  : "bg-[#EDF3FC] text-[#071B47]"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[clamp(1.625rem,2.4vw,2.25rem)] leading-[1.1] tracking-[-0.03em] m-0">
                  {item.title}
                </h3>
                {item.code && (
                  <span
                    className={`font-mono-tech text-xs px-2.5 py-1 rounded-full border shrink-0 ${
                      dark
                        ? "border-white/20 text-white/65"
                        : "border-[#D8E2F0] text-[#516891]"
                    }`}
                  >
                    {item.code}
                  </span>
                )}
              </div>
              <p
                className={`text-[1rem] leading-[1.55] tracking-[-0.015em] m-0 ${
                  dark ? "text-[#E2ECFF]" : "text-[#2C426B]"
                }`}
              >
                {item.description}
              </p>
              <span className="sr-only">Step {idx + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LiveValuesGrid({
  eyebrow,
  statement,
  ctaLabel = "Schedule a Call",
  ctaHref = "#book-a-call",
  items,
}: {
  eyebrow: string;
  statement: string;
  ctaLabel?: string;
  ctaHref?: string;
  items: ValuesCardItem[];
}) {
  return (
    <section className="bg-white text-[#071B47] py-16 md:py-24 border-t border-[#D8E2F0]/80">
      <div className="ca-inner">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-14 md:mb-20 items-start">
          <div className="lg:col-span-4">
            <h2 className="ca-eyebrow text-[#0A3395] m-0">{eyebrow}</h2>
          </div>
          <div className="lg:col-span-8 flex flex-col items-start gap-7">
            <p className="ca-statement text-[#071B47] m-0 max-w-[26ch]">{statement}</p>
            {ctaLabel && (
              <PillButton href={ctaHref} variant="dark" size="sm">
                {ctaLabel}
              </PillButton>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-6">
          {items.map((item) => (
            <article key={item.eyebrow} className="flex flex-col">
              <p className="ca-eyebrow text-[#0A3395] pb-4 mb-6 border-b border-[#D8E2F0] m-0">
                {item.eyebrow}
              </p>
              <h3 className="text-[clamp(1.75rem,2.5vw,2.25rem)] leading-[1.1] tracking-[-0.03em] text-[#071B47] mb-4 whitespace-pre-line">
                {item.title}
              </h3>
              <div className="space-y-4 text-[1rem] leading-[1.55] tracking-[-0.015em] text-[#2C426B]">
                {item.paragraphs.map((p, i) => (
                  <p key={i} className="m-0">
                    {p}
                  </p>
                ))}
              </div>
              {item.bullets && item.bullets.length > 0 && (
                <ul className="mt-6 pt-5 border-t border-[#D8E2F0] space-y-2.5 text-[0.9375rem] text-[#1E335C] list-none p-0 mb-0">
                  {item.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-[#0A3395] mt-2 shrink-0"
                        aria-hidden="true"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const CRO_APPROACH_CARDS = [
  {
    eyebrow: "A/B testing and site optimization",
    title: "Stop guessing, start knowing",
    description:
      "Without A/B testing, every design change or marketing decision is a gamble. Testing replaces guesswork with data-backed insights, so every change you ship is one you can prove.",
    image: "/images/live/pages/cro-1.png",
  },
  {
    eyebrow: "AOV, LTV and engagement",
    title: "Data-driven growth that goes beyond conversions",
    description:
      "Our approach goes beyond conversion rate. We focus on the KPIs that drive sustainable growth: average order value, lifetime value, and engagement metrics like bounce rate, pages per session, and session duration. The best CRO strategies don’t just increase sales, they create experiences that keep customers coming back.",
    image: "/images/live/pages/cro-card-2.png",
  },
  {
    eyebrow: "CRO through design",
    title: "Engage customers with strategic Shopify design",
    description:
      "A well-designed store does more than look good. It keeps visitors engaged longer and raises conversion potential. We craft designs that present information clearly while reinforcing your brand, using design as a conversion tool that lays the foundation for growth and retention.",
    image: "/images/live/pages/cro-card-3.png",
  },
] as const;

export function CroApproachesSection() {
  return (
    <section className="bg-[#071E54] text-[#FFFFFF] py-16 md:py-24">
      <div className="ca-inner">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14 md:mb-16">
          <div className="lg:col-span-4">
            <h2 className="ca-eyebrow text-[#93C5FD] m-0">
              How we approach Shopify conversion rate optimization
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="ca-statement text-white m-0 max-w-[26ch]">
              Testing, the metrics beyond conversion rate, and design that sells.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CRO_APPROACH_CARDS.map((card) => (
            <article
              key={card.title}
              className="rounded-lg border border-white/15 bg-white/[0.03] overflow-hidden flex flex-col justify-between"
            >
              <div className="p-7 space-y-4">
                <p className="ca-eyebrow text-[#93C5FD] m-0">{card.eyebrow}</p>
                <h3 className="text-[clamp(1.5rem,2.2vw,1.875rem)] leading-[1.15] tracking-[-0.025em] text-white m-0">
                  {card.title}
                </h3>
                <p className="text-[0.9375rem] leading-[1.55] text-[#E2ECFF] m-0">
                  {card.description}
                </p>
              </div>
              <div className="px-5 pt-2">
                <div className="rounded-t-md overflow-hidden border-t border-x border-white/15 bg-[#04143D]/55 aspect-[16/10]">
                  <img
                    src={card.image}
                    alt={`${card.title} engineering workflow preview`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CroRoiCalculator() {
  const [visitors, setVisitors] = useState(100000);
  const [cvr, setCvr] = useState(1.5);
  const [aov, setAov] = useState(42.5);
  const [liftPct, setLiftPct] = useState(15);
  const [quickUrl, setQuickUrl] = useState("");
  const [quickEmail, setQuickEmail] = useState("");
  const [requested, setRequested] = useState(false);

  const metrics = useMemo(() => {
    const safeV = Math.max(0, Number(visitors) || 0);
    const safeC = Math.max(0, Number(cvr) || 0) / 100;
    const safeA = Math.max(0, Number(aov) || 0);
    const safeL = Math.max(0, Number(liftPct) || 0) / 100;
    const currentMonthly = Math.round(safeV * safeC * safeA);
    const liftedMonthly = Math.round(currentMonthly * (1 + safeL));
    const addedMonthly = liftedMonthly - currentMonthly;
    const addedYearly = addedMonthly * 12;
    return { currentMonthly, liftedMonthly, addedMonthly, addedYearly };
  }, [visitors, cvr, aov, liftPct]);

  const fmt = (n: number) => "$" + n.toLocaleString("en-US");

  return (
    <section
      id="cro-calculator"
      className="bg-white text-[#071B47] py-16 md:py-24 border-t border-[#D8E2F0]/80 scroll-mt-24"
    >
      <div className="ca-inner">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-14 items-start">
          <div className="lg:col-span-4">
            <h2 className="ca-eyebrow text-[#0A3395] m-0">Results, not smoke and mirrors</h2>
          </div>
          <div className="lg:col-span-8">
            <p className="ca-statement text-[#071B47] m-0 max-w-[26ch]">
              Calculate your last month averages to see what Algominds can do for you
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Inputs */}
          <div className="lg:col-span-6 p-7 md:p-9 rounded-lg bg-[#EDF3FC] space-y-6">
            <p className="text-[1.125rem] font-medium tracking-[-0.02em] text-[#071B47] m-0">
              Input your store numbers for the past month
            </p>

            <div className="space-y-5">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="cro-visitors" className="text-[#2C426B] font-medium">
                    Monthly visitors
                  </label>
                  <span className="font-mono-tech font-medium text-[#071B47]">
                    {visitors.toLocaleString("en-US")}
                  </span>
                </div>
                <input
                  id="cro-visitors"
                  type="range"
                  min={10000}
                  max={500000}
                  step={5000}
                  value={visitors}
                  onChange={(e) => setVisitors(Number(e.target.value))}
                  className="w-full accent-[#0A3395] cursor-pointer min-h-[28px]"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="cro-cvr" className="text-[#2C426B] font-medium">
                    Conversion rate (%)
                  </label>
                  <span className="font-mono-tech font-medium text-[#071B47]">{cvr.toFixed(2)}%</span>
                </div>
                <input
                  id="cro-cvr"
                  type="range"
                  min={0.5}
                  max={6}
                  step={0.1}
                  value={cvr}
                  onChange={(e) => setCvr(Number(e.target.value))}
                  className="w-full accent-[#0A3395] cursor-pointer min-h-[28px]"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="cro-aov" className="text-[#2C426B] font-medium">
                    Average order value ($)
                  </label>
                  <span className="font-mono-tech font-medium text-[#071B47]">
                    ${aov.toFixed(2)}
                  </span>
                </div>
                <input
                  id="cro-aov"
                  type="range"
                  min={20}
                  max={350}
                  step={2.5}
                  value={aov}
                  onChange={(e) => setAov(Number(e.target.value))}
                  className="w-full accent-[#0A3395] cursor-pointer min-h-[28px]"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-2">
                  <label htmlFor="cro-lift" className="text-[#2C426B] font-medium">
                    Conversion lift we model (%)
                  </label>
                  <span className="font-mono-tech font-medium text-[#93C5FD]">{liftPct}%</span>
                </div>
                <input
                  id="cro-lift"
                  type="range"
                  min={10}
                  max={35}
                  step={1}
                  value={liftPct}
                  onChange={(e) => setLiftPct(Number(e.target.value))}
                  className="w-full accent-[#0A3395] cursor-pointer min-h-[28px]"
                />
              </div>
            </div>
          </div>

          {/* Right Output + Free A/B Test Blueprint */}
          <div className="lg:col-span-6 p-7 md:p-9 rounded-lg bg-[#071E54] text-white flex flex-col justify-between gap-6">
            <div className="grid grid-cols-2 gap-6 pb-6 border-b border-white/15">
              <div>
                <p className="ca-eyebrow text-[#93C5FD] mb-2">Revenue today</p>
                <p className="text-[clamp(1.75rem,3vw,2.5rem)] leading-none tracking-[-0.03em] text-white/90 m-0">
                  {fmt(metrics.currentMonthly)}
                </p>
                <p className="text-xs text-[#93C5FD] mt-1">/ month</p>
              </div>
              <div>
                <p className="ca-eyebrow text-[#93C5FD] mb-2">With a {liftPct}% lift</p>
                <p className="text-[clamp(1.75rem,3vw,2.5rem)] leading-none tracking-[-0.03em] text-white m-0">
                  {fmt(metrics.liftedMonthly)}
                </p>
                <p className="text-xs text-[#93C5FD] mt-1">/ month</p>
              </div>
            </div>

            <div className="space-y-1">
              <p className="ca-eyebrow text-[#93C5FD] m-0">Added revenue</p>
              <p className="text-[clamp(2.25rem,4vw,3.5rem)] leading-none tracking-[-0.03em] text-[#93C5FD] m-0">
                +{fmt(metrics.addedMonthly)} / month
              </p>
              <p className="text-[0.9375rem] text-[#EAF1FF] m-0 pt-1">
                {fmt(metrics.addedYearly)} a year, from the traffic you already pay for.
              </p>
            </div>

            <div className="pt-4 border-t border-white/15 space-y-4">
              <p className="text-[0.9375rem] leading-[1.5] text-[#E2ECFF] m-0">
                We’ll set your first A/B test up for free. Share your Shopify store URL and work
                email below or on the strategy call.
              </p>

              {requested ? (
                <div role="status" className="p-4 rounded-md bg-white/[0.06] border border-[#7DE8C7]/40">
                  <p className="text-sm text-[#7DE8C7] font-medium m-0">
                    Blueprint queued for {quickUrl}. We’ll email {quickEmail} within 48 business
                    hours.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (quickUrl && quickEmail) setRequested(true);
                  }}
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                >
                  <input
                    type="text"
                    required
                    aria-label="Shopify store URL"
                    placeholder="yourbrand.com"
                    value={quickUrl}
                    onChange={(e) => setQuickUrl(e.target.value)}
                    className="min-h-[44px] px-4 rounded-full bg-white/10 border border-white/20 text-white text-sm placeholder:text-[#93C5FD] outline-none focus:border-white"
                  />
                  <input
                    type="email"
                    required
                    aria-label="Work email"
                    placeholder="you@brand.com"
                    value={quickEmail}
                    onChange={(e) => setQuickEmail(e.target.value)}
                    className="min-h-[44px] px-4 rounded-full bg-white/10 border border-white/20 text-white text-sm placeholder:text-[#93C5FD] outline-none focus:border-white"
                  />
                  <div className="sm:col-span-2 flex">
                    <PillButton type="submit" variant="vermilion" size="sm" className="w-full">
                      Get Your Free A/B Test
                    </PillButton>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const PUBLIC_SHOPIFY_APPS = [
  {
    name: "Bonde",
    badge: "Subscriptions, no transaction fees",
    desc: "Bonde is a best-in-class Shopify subscription app with no transaction fees. Loyalty, upsells and bundles are built in alongside subscriptions, so one app runs your whole repeat-purchase program instead of five stitched together.",
  },
  {
    name: "Onboarding & Wholesale",
    badge: "B2B for your Shopify store",
    desc: "Wholesale registration forms with approval, buyer document management, and B2B pricing on any Shopify plan. Unlimited price groups, net terms, and quick order.",
  },
  {
    name: "Wishlist Project Planner",
    badge: "B2B for your Shopify store",
    desc: "Shopify wishlist app for B2B & project planning: multiple wishlists, subgroups, quantities, sharing, PDF quotes, draft orders & add to cart.",
  },
  {
    name: "Draft Order Invoices",
    badge: "B2B for your Shopify store",
    desc: "Customers view & pay draft order invoices from their account page - with PDF downloads, quote requests, automated payment reminders, and Shopify POS support.",
  },
  {
    name: "Tile & Paint Calculator",
    badge: "For tile and paint stores",
    desc: "Tile and paint buy boxes for Shopify product pages: square feet to whole boxes with overage, coats to containers, spec rows, catalog health and sample tracking. Free.",
  },
] as const;

export function CustomPublicAppsSection() {
  return (
    <section className="bg-[#071E54] text-[#FFFFFF] py-16 md:py-24">
      <div className="ca-inner">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-14 md:mb-20 items-start">
          <div className="lg:col-span-4 flex flex-col items-start gap-6">
            <h2 className="ca-eyebrow text-[#93C5FD] m-0">Our public apps</h2>
            <PillButton href="#book-a-call" variant="light" size="sm">
              Book a call
            </PillButton>
          </div>
          <div className="lg:col-span-8 space-y-5">
            <p className="ca-statement text-white m-0 max-w-[30ch]">
              Our apps power hundreds of Shopify stores and reach millions of customers every month.
            </p>
            <p className="text-[1.0625rem] leading-[1.55] text-[#E2ECFF] max-w-[54ch] m-0">
              The team that builds your custom app also maintains five public apps on the Shopify
              App Store. That is the bar: production software, used every day by stores that cannot
              afford downtime.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PUBLIC_SHOPIFY_APPS.map((app) => (
            <article
              key={app.name}
              className="p-7 rounded-lg border border-white/15 bg-white/[0.03] flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.06em] text-[#93C5FD] m-0">
                  {app.badge}
                </p>
                <h3 className="text-[clamp(1.375rem,2vw,1.75rem)] leading-[1.15] tracking-[-0.025em] text-white m-0">
                  {app.name}
                </h3>
                <p className="text-[0.9375rem] leading-[1.55] text-[#E2ECFF] m-0">{app.desc}</p>
              </div>
              <a
                href="https://apps.shopify.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[0.875rem] font-medium text-white hover:text-[#93C5FD] transition-colors"
              >
                <span>Find it on the Shopify App Store</span>
                <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const CUSTOM_CLIENT_APPS = [
  {
    name: "Zia Tile",
    years: "+6",
    desc: "A trade program application that lets B2B customers log in to the same store for partner pricing, a box and overage calculator so tile orders arrive complete, sample ordering from the product page, arrival estimates synced with their ERP, and a custom LTL freight carrier integration.",
    tags: [
      "Trade program application",
      "Box & overage calculator",
      "ERP-synced arrival estimates",
      "LTL freight integration",
      "Sample ordering",
    ],
    image: "/images/live/pages/zia-tile-card.jpg",
  },
  {
    name: "Simms Fishing",
    years: "+4",
    desc: "As Simms's fractional web team: a store locator app connected directly to distributor inventory systems and updating in real time, and the trade program application rebuilt from the ground up.",
    tags: ["Store locator app", "Distributor inventory sync", "Trade program application", "Shopify Plus"],
    image: "/images/live/pages/simms-banner-1.png",
  },
  {
    name: "Sto N Sho",
    desc: "A vehicle part finder so customers land on the exact bracket that fits their car, plus a wholesale B2B portal for dealers on the same storefront, with bulk-quantity prompts that guide new dealers into the application flow.",
    tags: ["Vehicle part finder", "Wholesale B2B portal", "Dealer application flow", "Store locator"],
    image: "/images/live/pages/StoNSho-Desktop-Homepage.png",
  },
  {
    name: "Cousins Maine Lobster",
    years: "+6",
    desc: "The franchise portal every Cousins location runs through: ordering and compliance systems, training, and franchise events tooling, alongside the DTC stores we build and manage.",
    tags: [
      "Franchise portal",
      "Ordering & compliance systems",
      "Training systems",
      "Franchise events tooling",
    ],
    image: "/images/live/pages/cml-work-preview.jpg",
  },
] as const;

export function CustomClientAppsSection() {
  return (
    <section className="bg-white text-[#071B47] py-16 md:py-24 border-t border-[#D8E2F0]/80">
      <div className="ca-inner">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-14 md:mb-20">
          <div className="lg:col-span-4">
            <h2 className="ca-eyebrow text-[#0A3395] m-0">Built for clients</h2>
          </div>
          <div className="lg:col-span-8">
            <p className="ca-statement text-[#071B47] m-0 max-w-[30ch]">
              Software their checkout depends on. Four of the custom applications and integrations
              we run for long-term clients.
            </p>
          </div>
        </div>

        <div className="divide-y divide-[#D8E2F0] border-t border-[#D8E2F0]">
          {CUSTOM_CLIENT_APPS.map((client) => (
            <div key={client.name} className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-12 items-start">
              <div className="lg:col-span-5">
                <h3 className="text-[clamp(1.75rem,2.5vw,2.25rem)] leading-[1.1] tracking-[-0.03em] m-0">
                  {client.name}
                </h3>
                {"years" in client && client.years && (
                  <p className="text-sm text-[#516891] mt-1 m-0">{client.years} years partnered</p>
                )}
              </div>

              <div className="lg:col-span-4 space-y-5">
                <p className="text-[1rem] leading-[1.55] tracking-[-0.015em] text-[#1E335C] m-0">
                  {client.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {client.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3.5 py-1 rounded-full bg-[#EBF1FA] text-[#172B54] text-[0.875rem] tracking-[-0.015em]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-3">
                <div className="aspect-[16/10] rounded-lg overflow-hidden bg-[#EBF1FA]">
                  <img
                    src={client.image}
                    alt={`${client.name} storefront preview`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const SPRINT_ROWS = [
  { label: "Each Sprint", value: "1 week of the senior team", highlight: false },
  {
    label: "Best suited for",
    value: "A defined job: an integration, a storefront tool or a complete app with its own admin",
    highlight: false,
  },
  {
    label: "How it is quoted",
    value: "Scoped and quoted in weeks before we start; each week is invoiced before it begins",
    highlight: false,
  },
  { label: "Regular progress updates", value: "Included", highlight: true },
  { label: "Dedicated project manager", value: "Included", highlight: true },
  { label: "Changes along the way", value: "Quoted before they are built", highlight: false },
  {
    label: "After launch",
    value: "30 days of fixes, then App care covers hosting, updates and fixes",
    highlight: false,
  },
] as const;

export function SprintPricingMatrix() {
  return (
    <section className="bg-white text-[#071B47] py-16 md:py-24 border-t border-[#D8E2F0]/80">
      <div className="ca-inner">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-14 md:mb-20">
          <div className="lg:col-span-4">
            <h2 className="ca-eyebrow text-[#0A3395] m-0">Pricing</h2>
          </div>
          <div className="lg:col-span-8">
            <p className="ca-statement text-[#071B47] m-0 max-w-[30ch]">
              Custom apps are scoped and quoted in Sprints, one week of the senior team each. Most
              integrations ship in one; a full application with its own admin usually takes two or
              three.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 items-start pb-6 border-b border-[#D8E2F0]">
          <div className="hidden md:block md:col-span-5" />
          <div className="md:col-span-7 space-y-4">
            <p className="text-[1.125rem] font-medium tracking-[-0.02em] m-0">Sprint</p>
            <p className="text-[clamp(3.25rem,6vw,5.375rem)] leading-none tracking-[-0.03em] m-0">
              $7.5k
            </p>
            <PillButton href="#book-a-call" variant="dark" size="sm">
              Book a call
            </PillButton>
          </div>
        </div>

        <div className="divide-y divide-[#D8E2F0] border-b border-[#D8E2F0]">
          {SPRINT_ROWS.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 py-6 items-center"
            >
              <p className="md:col-span-5 text-[1.125rem] tracking-[-0.02em] text-[#516891] m-0">
                {row.label}
              </p>
              <div className="md:col-span-7">
                <span
                  className={`inline-flex items-center min-h-[42px] px-4 py-1.5 rounded-full text-[1.0625rem] tracking-[-0.02em] ${
                    row.highlight ? "bg-[#DCE7FA] text-[#071B47] font-medium" : "text-[#071B47]"
                  }`}
                >
                  {row.value}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MigrationHeroPlanner() {
  const [urlInput, setUrlInput] = useState("");
  const [scanning, setScanning] = useState(false);
  const [planDomain, setPlanDomain] = useState<string | null>(null);

  const handleScan = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = urlInput
      .trim()
      .replace(/^https?:\/\//i, "")
      .replace(/\/.*$/, "");
    if (!cleaned) return;
    setScanning(true);
    setPlanDomain(null);
    window.setTimeout(() => {
      setScanning(false);
      setPlanDomain(cleaned);
    }, 650);
  };

  return (
    <section className="bg-white text-[#071B47] pt-14 pb-16 md:pt-24 md:pb-24">
      <div className="ca-inner flex flex-col items-center text-center max-w-[920px] mx-auto">
        <p className="ca-eyebrow text-[#0A3395] mb-5">Shopify Migration Services</p>
        <h1 className="text-[clamp(2.25rem,5vw,4.5rem)] leading-[1.04] tracking-[-0.03em] text-[#071B47] mb-6">
          Shopify Migration Services
        </h1>
        <p className="text-[1.125rem] leading-[1.55] tracking-[-0.015em] text-[#2C426B] max-w-[60ch] mb-10">
          We move stores from WooCommerce and WordPress, BigCommerce, Magento, Squarespace and
          NetSuite SuiteCommerce to Shopify and Shopify Plus with no data loss and no SEO loss. Close
          to a hundred migrations completed since 2011, each one rebuilt to run faster, look better
          and sell more.
        </p>

        <div className="w-full max-w-[720px] space-y-4">
          <p className="text-[0.875rem] font-medium tracking-[-0.01em] text-[#1E335C] m-0">
            Enter your website to see your move to Shopify
          </p>
          <form
            onSubmit={handleScan}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 p-2 sm:pl-4 rounded-2xl sm:rounded-full border border-[#C5D4EB] bg-white shadow-sm focus-within:border-[#0A3395]"
          >
            <div className="flex items-center gap-3 flex-1 min-w-0 px-2 sm:px-0">
              <CaOrb active={scanning} size={36} />
              <span className="font-mono-tech text-xs text-[#0A3395]/75 select-none">https://</span>
              <input
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="yourbrand.com"
                aria-label="Enter your current store URL"
                className="flex-1 min-w-0 py-2.5 bg-transparent text-[#071B47] placeholder:text-[#475E88] text-base outline-none"
              />
            </div>
            <PillButton type="submit" variant="dark" size="sm">
              {scanning ? "Inspecting..." : "See my plan"}
            </PillButton>
          </form>
          <p className="text-[0.8125rem] text-[#5B7299] m-0">
            A few seconds, and no email needed. We only read what any visitor can see.
          </p>

          {planDomain && (
            <div
              role="region"
              aria-label="Migration readiness summary"
              className="mt-6 text-left p-6 md:p-8 rounded-2xl bg-[#EDF3FC] border border-[#D8E2F0] space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#D8E2F0]">
                <div>
                  <p className="ca-eyebrow text-[#0A3395] m-0">Migration Scope Preview</p>
                  <p className="text-xl font-medium text-[#071B47] m-0 mt-1">{planDomain}</p>
                </div>
                <span className="px-3.5 py-1 rounded-full bg-[#0A3395] text-white text-xs font-mono-tech uppercase">
                  6–10 Week Plan
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm text-[#1E335C]">
                <div className="p-4 rounded-xl bg-white">
                  <strong className="block text-[#071B47] mb-1">1. SEO &amp; Redirect Map</strong>
                  Crawl all indexed URLs, canonicals, structured schema &amp; build verified 301
                  rules.
                </div>
                <div className="p-4 rounded-xl bg-white">
                  <strong className="block text-[#071B47] mb-1">2. Catalog &amp; Customers</strong>
                  Map SKUs, variants, customer accounts, orders &amp; B2B price lists into Shopify.
                </div>
                <div className="p-4 rounded-xl bg-white">
                  <strong className="block text-[#071B47] mb-1">3. Theme &amp; Launch QA</strong>
                  Rebuild on modern OS 2.0 modular sections, GA4/Meta pixels &amp; zero-downtime
                  cutover.
                </div>
              </div>
              <div className="pt-2">
                <PillButton href="#book-a-call" variant="dark" size="sm">
                  Review your migration on a call
                </PillButton>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

const MIGRATION_PLATFORMS = [
  {
    id: "woocommerce",
    label: "WooCommerce",
    eyebrow: "Moving from WordPress to Shopify",
    heading: "WooCommerce / WordPress to Shopify",
    paragraphs: [
      "WooCommerce might have been a great way to start, but it costs more than you think. Plugins fight with each other, updates break the site, and security, backups and hosting all fall on you. You end up spending more time fixing the store than growing the business, and support usually blames the next plugin in line.",
      "Shopify removes the maintenance entirely. No servers, backups or plugin patches: hosting and security updates are handled for you with 99.9% uptime. Shopify's checkout converts over 17% higher than WooCommerce on its own, and Shop Pay autofills address and payment details for returning customers.",
      "Moving from WordPress to Shopify means untangling years of plugin data: product attributes and variations, customer accounts, order history and the blog content that earns your organic traffic. We map all of it, keep your URL structure intact with redirects, and rebuild the front end on a modern Shopify theme. See how we did it for Nature's Answer, a WooCommerce migration to Shopify Plus.",
    ],
    handleItems: [
      "Full product, variation, customer, order and WordPress content migration",
      "URL redirects and structure mapping to preserve SEO",
      "Replacing the plugin stack with Shopify apps or native features",
      "Theme setup based on your brand, or a complete redesign",
      "Analytics and pixel continuity, QA, launch support and training",
    ],
  },
  {
    id: "bigcommerce",
    label: "BigCommerce",
    eyebrow: "Moving from BigCommerce to Shopify",
    heading: "BigCommerce to Shopify",
    paragraphs: [
      "BigCommerce only looks good on paper. Most brands outgrow it: the app ecosystem is shallow, the admin feels clunky, meaningful theme changes need custom code and workarounds, and point of sale has to go through a third-party connector that leads to inventory and reporting problems. Fewer developers work on BigCommerce, which means limited support, higher costs and slower timelines.",
      "Shopify gives you the tools BigCommerce doesn't: over 8,000 trusted apps, a clean admin your team can use without support, a flexible theme system with drag-and-drop page building, an optimized checkout by default and unified commerce across DTC, POS, B2B wholesale and marketplaces.",
      "BigCommerce stores usually carry years of options, customer groups and pricing rules. We translate those into Shopify's variant, customer segment and B2B models, map every URL and 301-redirect it, and migrate analytics and pixels so tracking never breaks. Clients see organic traffic preserved or improved, higher checkout conversion and up to 80% faster site speed.",
    ],
    handleItems: [
      "Full product, customer and order migration with no data loss",
      "URL mapping and 301 redirects to preserve SEO",
      "Theme setup and customization to match or improve your current design",
      "App selection and integrations tailored to your business",
      "Analytics and pixel migration (GA4, Meta, Klaviyo), training and launch support",
    ],
  },
  {
    id: "magento",
    label: "Magento",
    eyebrow: "Moving from Magento to Shopify",
    heading: "Magento to Shopify",
    paragraphs: [
      "Magento is powerful, but it costs time, money and growth. Every change needs a developer, so updating a homepage means logging tickets and waiting days. Upgrades break extensions, security patches stack up, and Magento-certified agencies charge a premium for even simple tasks. Non-technical teams end up blocked and the site is heavy and server-dependent, so you are always fighting for speed.",
      "Shopify gives you speed, simplicity and built-in growth tools. It is fully hosted and secure by default, so you never think about infrastructure again. Apps replace expensive custom builds for subscriptions, bundles, B2B and loyalty, and Shopify Plus handles the complexity Magento brands need: B2B pricing, custom workflows, international storefronts and headless builds.",
      "Magento migrations are the most involved we do: large catalogs with configurable products, multi-store and multi-currency setups, custom attributes and ERP integrations. We rebuild the data model on Shopify Plus, replace extensions with native features or apps, and keep SEO rankings fully preserved. Most projects are live in six to twelve weeks, and clients report up to an 80% drop in internal dev requests and up to 2x faster product and collection pages.",
    ],
    handleItems: [
      "Full catalog, configurable product, customer and order migration",
      "Multi-store, B2B and international setups rebuilt on Shopify Plus",
      "Extension audit and replacement with native features or apps",
      "URL mapping and 301 redirects to preserve SEO",
      "ERP, analytics and pixel integrations, QA, launch support and training",
    ],
  },
  {
    id: "squarespace",
    label: "Squarespace",
    eyebrow: "Moving from Squarespace to Shopify",
    heading: "Squarespace to Shopify",
    paragraphs: [
      "Squarespace is a great website builder, but it was never built to be a store. Growing brands hit its limits quickly: basic inventory and discount tools, a checkout you can't optimize, few integrations and no path to wholesale, POS or marketplaces.",
      "Shopify gives you fast-loading themes, one of the highest-converting checkouts in ecommerce and an app ecosystem that grows with the business. Your team keeps the easy, visual editing experience they are used to, with a platform built for selling underneath it.",
      "Squarespace migrations are the quickest we do, usually at the short end of six to twelve weeks. We export your products, customers and content, rebuild your pages on a modern Shopify theme, redirect every old URL and verify the whole store before launch, with a senior strategist guiding you through the Shopify platform.",
    ],
    handleItems: [
      "Product, customer, order and page content migration",
      "URL redirects and SEO setup so rankings carry over",
      "Theme setup that keeps your brand, or a fresh redesign",
      "Payments, shipping, taxes and app setup verified before launch",
      "Launch support and training on the Shopify admin",
    ],
  },
  {
    id: "suitecommerce",
    label: "NetSuite SuiteCommerce",
    eyebrow: "Moving from NetSuite SuiteCommerce to Shopify",
    heading: "SuiteCommerce to Shopify",
    paragraphs: [
      "SuiteCommerce is NetSuite's own storefront. It reads directly from the records your inventory and accounting use. That's both its strength and its limit. Page changes often need a NetSuite developer, and few agencies work on SuiteCommerce.",
      "On Shopify, your team edits the store and NetSuite is optional. Keep it as your ERP and we can connect orders, stock and customers to Shopify. If you leave it, we plan where inventory, lot tracking and accounting go before anything moves. Either way, that work is separate from the build.",
      "What makes these moves different is behind the login: price levels by customer type, scheduled orders and custom scripts. We review those with you first because they shape the build more than your product count does. We work with brands that run NetSuite behind their Shopify store, including Zia Tile and BodyBio.",
    ],
    handleItems: [
      "Product, customer and order migration from NetSuite",
      "Price levels and customer types rebuilt on Shopify",
      "Auto-ship orders planned with your subscription app and payment processor",
      "NetSuite work scoped separately, in Sprints or with a fractional team",
      "URL redirects, analytics, QA, launch support and training",
    ],
  },
] as const;

export function MigrationPlatformSwitcher() {
  const [activeId, setActiveId] = useState<(typeof MIGRATION_PLATFORMS)[number]["id"]>(
    "woocommerce"
  );
  const current = MIGRATION_PLATFORMS.find((p) => p.id === activeId) ?? MIGRATION_PLATFORMS[0];

  return (
    <section className="bg-[#071E54] text-[#FFFFFF] py-16 md:py-24">
      <div className="ca-inner">
        <div
          role="tablist"
          aria-label="Source platform migration guides"
          className="flex flex-wrap gap-2 pb-10 mb-12 border-b border-white/15"
        >
          {MIGRATION_PLATFORMS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeId === tab.id}
              onClick={() => setActiveId(tab.id)}
              className={`min-h-[44px] px-5 rounded-full text-[0.9375rem] tracking-[-0.015em] transition-colors cursor-pointer border ${
                activeId === tab.id
                  ? "bg-white text-[#071B47] border-white font-medium"
                  : "bg-transparent text-[#E2ECFF] border-white/20 hover:border-white/50 hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <p className="ca-eyebrow text-[#93C5FD] m-0">{current.eyebrow}</p>
            <h2 className="text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.06] tracking-[-0.03em] text-white m-0">
              {current.heading}
            </h2>
            <div className="space-y-4 text-[1.0625rem] leading-[1.6] text-[#E2ECFF]">
              {current.paragraphs.map((p, i) => (
                <p key={i} className="m-0">
                  {p}
                </p>
              ))}
            </div>
            <div className="pt-2">
              <PillButton href="#book-a-call" variant="light" size="sm">
                Book a call
              </PillButton>
            </div>
          </div>

          <div className="lg:col-span-5 p-7 md:p-8 rounded-lg bg-white/[0.04] border border-white/15">
            <p className="ca-eyebrow text-[#93C5FD] mb-5">What we handle</p>
            <ul className="space-y-3.5 text-[1rem] leading-[1.45] text-white/90 list-none p-0 m-0">
              {current.handleItems.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    className="w-2 h-2 rounded-full bg-[#3B82F6] mt-2 shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
