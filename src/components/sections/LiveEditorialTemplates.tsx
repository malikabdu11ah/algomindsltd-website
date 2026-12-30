"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import type { LivePageSpec, LiveEditorialSectionBlock } from "@/content/live-editorial-registry";
import type { LiveWorkGridCard } from "@/content/live-media";
import type { FaqItem } from "@/content/types";
import { SITE_CONFIG } from "@/content/site";
import { PillButton } from "@/components/ui/PillButton";
import {
  LiveLeftFaqSection,
  LiveMarqueeHero,
  LiveMoreProjectsSection,
  LiveServicesMatrixSection,
  LiveWorkStaggeredGrid,
} from "@/components/sections/LiveSubpageBlocks";
import { StrategyCallSection } from "@/components/sections/StrategyCallSection";

export function LiveEditorialBodyBlock({
  sections,
  backHref,
  backLabel = "Back",
  dark = false,
  showOfficeCard = false,
}: {
  sections: LiveEditorialSectionBlock[];
  backHref?: string;
  backLabel?: string;
  dark?: boolean;
  showOfficeCard?: boolean;
}) {
  const [activeId, setActiveId] = useState<string>(sections[0]?.id ?? "");

  useEffect(() => {
    if (!sections.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-20% 0px -65% 0px" }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [sections]);

  return (
    <section
      className={
        dark
          ? "bg-[#071E54] text-[#FFFFFF] py-14 md:py-24"
          : "bg-white text-[#071B47] py-14 md:py-24"
      }
    >
      <div className="ca-inner">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky TOC Column (3 cols on Desktop) */}
          <aside className="lg:col-span-3 lg:sticky lg:top-24 min-w-0">
            {sections.length > 1 && (
              <nav aria-label="Section navigation">
                <ul className="flex flex-col gap-3 m-0 p-0 list-none">
                  {sections.map((sec) => {
                    const isActive = activeId === sec.id;
                    return (
                      <li key={sec.id}>
                        <a
                          href={`#${sec.id}`}
                          onClick={() => setActiveId(sec.id)}
                          className={`block pb-3 border-b text-[0.9375rem] font-medium leading-[1.2] tracking-[-0.02em] transition-all ${
                            dark
                              ? isActive
                                ? "border-white text-white lg:pl-4"
                                : "border-white/20 text-[#93C5FD] hover:text-white"
                              : isActive
                              ? "border-[#0A3395] text-[#0A3395] font-semibold lg:pl-4"
                              : "border-[#D8E2F0] text-[#516891] hover:text-[#0A3395]"
                          }`}
                        >
                          {sec.heading}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            )}

            {backHref && (
              <Link
                href={backHref}
                className={`inline-flex items-center gap-2 mt-6 text-[0.9375rem] font-medium tracking-[-0.02em] hover:underline underline-offset-4 ${
                  dark ? "text-[#BFDBFE]" : "text-[#0A3395]"
                }`}
              >
                <span aria-hidden="true">←</span>
                <span>{backLabel}</span>
              </Link>
            )}
          </aside>

          {/* Right Editorial Content Column (8 cols on Desktop) */}
          <div className="lg:col-start-5 lg:col-span-8 min-w-0 space-y-14">
            {sections.map((sec, idx) => (
              <div
                key={sec.id}
                id={sec.id}
                className={`scroll-mt-24 ${
                  idx > 0
                    ? `pt-10 border-t ${dark ? "border-white/15" : "border-[#D8E2F0]"}`
                    : ""
                }`}
              >
                {sec.heading && (
                  <h2
                    className={`text-[clamp(1.625rem,2.5vw,2.25rem)] leading-[1.1] tracking-[-0.03em] mb-6 m-0 ${
                      dark ? "text-white" : "text-[#071B47]"
                    }`}
                  >
                    {sec.heading}
                  </h2>
                )}

                <div
                  className={`space-y-5 text-[1.0625rem] leading-[1.6] tracking-[-0.015em] ${
                    dark ? "text-[#EAF1FF]" : "text-[#1E335C]"
                  }`}
                >
                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="m-0">
                      {p}
                    </p>
                  ))}

                  {sec.bullets.length > 0 && (
                    <ul className="space-y-3 list-none p-0 m-0 pt-2">
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-3">
                          <span
                            className={`w-1.5 h-1.5 rounded-full mt-2.5 shrink-0 ${
                              dark ? "bg-[#60A5FA]" : "bg-[#0A3395]"
                            }`}
                            aria-hidden="true"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}

            {showOfficeCard && (
              <div className="p-6 md:p-8 border border-[#D8E2F0] bg-[#EDF3FC] space-y-3 text-sm text-[#1E335C]">
                <p className="ca-eyebrow text-[#0A3395] m-0">
                  {SITE_CONFIG.legalName} · Company No. {SITE_CONFIG.companyNumber}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 font-mono-tech text-xs">
                  <div>
                    <strong className="block text-[#071B47] mb-1 font-sans text-sm">
                      {SITE_CONFIG.locations.uk.label}
                    </strong>
                    {SITE_CONFIG.locations.uk.address}, {SITE_CONFIG.locations.uk.cityStateZip}
                  </div>
                  <div>
                    <strong className="block text-[#071B47] mb-1 font-sans text-sm">
                      {SITE_CONFIG.locations.islamabad.label}
                    </strong>
                    {SITE_CONFIG.locations.islamabad.address},{" "}
                    {SITE_CONFIG.locations.islamabad.cityStateZip}
                  </div>
                </div>
                <div className="pt-3 border-t border-[#D8E2F0]/80 font-mono-tech text-xs flex flex-wrap gap-4">
                  <span>Email: {SITE_CONFIG.email}</span>
                  <span>UK Tel: {SITE_CONFIG.phoneDisplay}</span>
                  <span>PK Tel: {SITE_CONFIG.phonePkDisplay}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export function LiveLegalPolicyView({
  spec,
  eyebrow = "Legal & Privacy",
}: {
  spec: LivePageSpec;
  eyebrow?: string;
}) {
  const sections: LiveEditorialSectionBlock[] =
    spec.sections.length > 0
      ? spec.sections
      : [
          {
            id: "overview",
            heading: "Overview",
            paragraphs: [
              spec.summary || spec.description,
              `${SITE_CONFIG.legalName} (Company No. ${SITE_CONFIG.companyNumber}) maintains strict UK GDPR, merchant data isolation, and encrypted storage standards across all ${SITE_CONFIG.domain} applications.`,
            ],
            bullets: [
              "Zero cross-merchant training or unauthorized sharing of store customer records",
              "Direct privacy inquiries handled at hello@algomindsltd.com",
            ],
          },
        ];

  return (
    <>
      <section className="bg-white text-[#071B47] pt-14 pb-12 md:pt-24 md:pb-16 border-b border-[#D8E2F0]/80">
        <div className="ca-inner">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <p className="ca-eyebrow text-[#0A3395] lg:col-span-4 lg:pt-2 m-0">
              {spec.eyebrow || eyebrow}
            </p>
            <div className="lg:col-span-8 space-y-6">
              <h1 className="ca-statement--display text-[clamp(2.25rem,4.8vw,4.5rem)] leading-[1.02] tracking-[-0.03em] text-[#071B47] m-0">
                {spec.h1}
              </h1>
              {spec.summary && (
                <p className="text-[1.125rem] leading-[1.5] text-[#2C426B] max-w-[56ch] m-0">
                  {spec.summary}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <LiveEditorialBodyBlock
        sections={sections}
        backHref="/policies/privacy-policy"
        backLabel="All Legal & Privacy Policies"
        showOfficeCard
      />

      <StrategyCallSection />
    </>
  );
}

export function LiveArticleView({
  spec,
  relatedArticles,
  tags,
  readTime = "6 min read",
}: {
  spec: LivePageSpec;
  relatedArticles: Array<{
    title: string;
    date: string;
    route: string;
    excerpt: string;
    tags: string[];
  }>;
  tags: string[];
  readTime?: string;
}) {
  const heroMedia = spec.heroImage || spec.galleryImages[0];
  const isDark = spec.darkHero;

  return (
    <>
      <article>
        <header
          className={
            isDark
              ? "bg-gradient-to-br from-[#071E54] via-[#09297A] to-[#0A3395] text-[#FFFFFF] py-14 md:py-24 border-b border-white/15"
              : "bg-white text-[#071B47] py-14 md:py-24 border-b border-[#D8E2F0]/80"
          }
        >
          <div className="ca-inner">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {heroMedia && (
                <div className="lg:col-span-6 min-w-0">
                  <div
                    className={`aspect-[16/9] rounded-xl overflow-hidden border ${
                      isDark ? "border-white/20 bg-[#071E54] shadow-2xl" : "border-[#D8E2F0] bg-[#EDF3FC]"
                    }`}
                  >
                    <img
                      src={heroMedia}
                      alt={`${spec.h1} Shopify editorial showcase`}
                      width={1200}
                      height={675}
                      className="w-full h-full object-cover block"
                    />
                  </div>
                </div>
              )}

              <div
                className={
                  heroMedia ? "lg:col-span-6 flex flex-col gap-5" : "lg:col-span-10 flex flex-col gap-5"
                }
              >
                <div
                  className={`flex flex-wrap items-center gap-3 text-xs font-mono-tech uppercase tracking-[0.06em] ${
                    isDark ? "text-[#BFDBFE]" : "text-[#0A3395]"
                  }`}
                >
                  <Link href="/blogs/shopify" className="hover:underline">
                    ← Scaling &amp; Shopify Blog
                  </Link>
                  {spec.date && (
                    <>
                      <span>·</span>
                      <span>{spec.date}</span>
                    </>
                  )}
                  <span>·</span>
                  <span>{readTime}</span>
                </div>

                <h1
                  className={`text-[clamp(2.25rem,3.9vw,3.5rem)] leading-[1.03] tracking-[-0.03em] m-0 ${
                    isDark ? "text-white" : "text-[#071B47]"
                  }`}
                >
                  {spec.h1}
                </h1>

                {(spec.summary || spec.description) && (
                  <p
                    className={`text-[1.125rem] leading-[1.45] tracking-[-0.015em] max-w-[50ch] m-0 ${
                      isDark ? "text-[#DBEAFE]" : "text-[#2C426B]"
                    }`}
                  >
                    {spec.summary || spec.description}
                  </p>
                )}

                {tags.length > 0 && (
                  <ul className="flex flex-wrap gap-2 m-0 p-0 list-none pt-1">
                    {tags.map((t) => (
                      <li
                        key={t}
                        className={`px-3.5 py-1 rounded-full border text-xs tracking-[-0.01em] ${
                          isDark
                            ? "border-white/25 bg-white/10 text-white"
                            : "border-[#C5D4EB] bg-[#EDF3FC] text-[#0A3395]"
                        }`}
                      >
                        {t}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        </header>

        <LiveEditorialBodyBlock
          sections={
            spec.sections.length > 0
              ? spec.sections
              : [
                  {
                    id: "summary",
                    heading: "Executive Takeaway",
                    paragraphs: [spec.summary || spec.description],
                    bullets: [],
                  },
                ]
          }
          backHref="/blogs/shopify"
          backLabel="All Articles"
        />
      </article>

      {relatedArticles.length > 0 && (
        <section className="bg-white text-[#071B47] py-16 md:py-20 border-t border-[#D8E2F0]">
          <div className="ca-inner">
            <div className="flex items-center justify-between gap-4 mb-10">
              <h2 className="ca-eyebrow text-[#0A3395] m-0">More from Algominds</h2>
              <Link href="/blogs/shopify" className="text-sm font-medium underline">
                View all articles ↗
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((art) => (
                <article
                  key={art.route}
                  className="border-t border-b border-[#D8E2F0] py-6 flex flex-col justify-between gap-8"
                >
                  <Link href={art.route} className="space-y-3 block">
                    <h3 className="text-[1.25rem] font-medium leading-[1.2] tracking-[-0.02em] text-[#071B47] m-0">
                      {art.title}
                    </h3>
                    <p className="text-sm text-[#405780] line-clamp-2 m-0">{art.excerpt}</p>
                  </Link>
                  <p className="text-xs text-[#5B7299] m-0">{art.date}</p>
                </article>
              ))}
            </div>
            <div className="mt-14 pt-10 border-t border-[#D8E2F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="ca-eyebrow text-[#0A3395] m-0">Related Services</p>
                <p className="text-sm text-[#33486E] m-0">
                  Apply this playbook with AlgoMinds engineering and conversion teams.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 text-sm font-medium text-[#071B47]">
                <Link href="/collections/services" className="underline underline-offset-4 hover:text-[#0A3395]">
                  Shopify Development Services
                </Link>
                <Link href="/products/shopify-migration" className="underline underline-offset-4 hover:text-[#0A3395]">
                  Shopify Migrations
                </Link>
                <Link href="/products/shopify-cro-agency" className="underline underline-offset-4 hover:text-[#0A3395]">
                  Shopify CRO Audits
                </Link>
                <Link href="/pages/ai" className="underline underline-offset-4 hover:text-[#0A3395]">
                  AI Agent Development
                </Link>
                <Link href="/pages/contact" className="underline underline-offset-4 hover:text-[#0A3395]">
                  Hire AlgoMinds
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      <StrategyCallSection />
    </>
  );
}

export function LiveCaseView({
  spec,
  deliverables,
  quote,
}: {
  spec: LivePageSpec;
  deliverables: string[];
  quote?: { text: string; author: string; role: string };
}) {
  const heroMedia = spec.heroImage || spec.galleryImages[0];
  const pills = spec.pills.length > 0 ? spec.pills : deliverables;

  return (
    <>
      {/* Dark `.ca-chero` Hero */}
      <section className="bg-[#071E54] text-[#FFFFFF] py-14 md:py-24">
        <div className="ca-inner">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-6">
              <p className="ca-eyebrow text-[#93C5FD] m-0">{spec.eyebrow || "Case Study"}</p>
              <h1 className="text-[clamp(2.25rem,3.6vw,3.25rem)] leading-[1.06] tracking-[-0.03em] text-white m-0">
                {spec.h1}
              </h1>

              <div className="aspect-[16/9] w-full overflow-hidden bg-white/5 rounded-sm border border-white/12">
                {spec.heroVideo ? (
                  <video
                    src={spec.heroVideo}
                    poster={heroMedia}
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover block"
                  />
                ) : heroMedia ? (
                  <img
                    src={heroMedia}
                    alt={`${spec.h1} featured ecommerce storefront`}
                    width={1200}
                    height={675}
                    className="w-full h-full object-cover block"
                  />
                ) : (
                  <video
                    src="/videos/portfolio-loop.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover block"
                  />
                )}
              </div>
            </div>

            <div className="lg:col-start-9 lg:col-span-4 flex flex-col justify-between gap-8 lg:min-h-full">
              <div className="space-y-6">
                <p className="text-[1.125rem] leading-[1.55] tracking-[-0.015em] text-[#EAF1FF] m-0">
                  {spec.summary || spec.description}
                </p>

                {pills.length > 0 && (
                  <ul className="flex flex-wrap gap-2 m-0 p-0 list-none">
                    {pills.slice(0, 7).map((p) => (
                      <li
                        key={p}
                        className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-white/25 text-xs tracking-[-0.01em] text-white/90"
                      >
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="flex flex-wrap gap-3">
                <PillButton href="#book-a-call" variant="light" size="sm">
                  Book a call
                </PillButton>
                <PillButton href="/blogs/work" variant="outline" size="sm">
                  All Projects
                </PillButton>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LiveEditorialBodyBlock
        sections={
          spec.sections.length > 0
            ? spec.sections
            : [
                {
                  id: "architecture",
                  heading: "Architecture & Results",
                  paragraphs: [spec.description],
                  bullets: pills,
                },
              ]
        }
        backHref="/blogs/work"
        backLabel="All Case Studies"
      />

      {quote && (
        <section className="bg-[#071E54] text-white py-16 md:py-20">
          <div className="ca-inner max-w-4xl">
            <blockquote className="text-[clamp(1.375rem,2.4vw,2rem)] leading-[1.3] tracking-[-0.025em] m-0">
              &ldquo;{quote.text}&rdquo;
            </blockquote>
            <p className="ca-eyebrow text-[#93C5FD] mt-6 m-0">
              — {quote.author} · {quote.role}
            </p>
          </div>
        </section>
      )}

      <LiveMoreProjectsSection />

      <StrategyCallSection />
    </>
  );
}

export function LiveVerticalHubView({
  eyebrow,
  title,
  lead,
  pills,
  collageImages,
  cards,
  sections,
  faqs,
  extraSlot,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  pills: string[];
  collageImages: string[];
  cards: LiveWorkGridCard[];
  sections: LiveEditorialSectionBlock[];
  faqs: FaqItem[];
  extraSlot?: React.ReactNode;
}) {
  const img1 = collageImages[0] || "/images/live/pages/zia-tile-card.jpg";
  const img2 = collageImages[1] || "/images/live/pages/bsd-haus-card.jpg";
  const img3 = collageImages[2] || "/images/live/pages/portola-paints-card.jpg";

  return (
    <>
      {/* Dark `.ca-hhero` */}
      <section className="bg-[#071E54] text-[#FFFFFF] py-14 md:py-24 overflow-hidden">
        <div className="ca-inner">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 flex flex-col items-start gap-6">
              <p className="ca-eyebrow text-[#93C5FD] m-0">{eyebrow}</p>
              <h1 className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.02] tracking-[-0.03em] text-white m-0">
                {title}
              </h1>
              <p className="text-[1.125rem] leading-[1.5] tracking-[-0.015em] text-[#E2ECFF] max-w-[56ch] m-0">
                {lead}
              </p>
              <ul className="flex flex-wrap gap-2 m-0 p-0 list-none">
                {pills.map((p) => (
                  <li
                    key={p}
                    className="inline-flex items-center px-3.5 py-1.5 rounded-full border border-white/25 text-xs tracking-[-0.01em] text-white/90"
                  >
                    {p}
                  </li>
                ))}
              </ul>
              <div className="pt-1">
                <PillButton href="#book-a-call" variant="light" size="sm">
                  Book a call
                </PillButton>
              </div>
            </div>

            {/* 3-Card Staggered Visual Collage Stage */}
            <div className="lg:col-span-5 relative aspect-[5/4] w-full max-w-[540px] mx-auto">
              <div className="absolute left-0 top-0 w-[62%] aspect-[4/5] rounded-xl overflow-hidden shadow-2xl border border-white/15">
                <img src={img1} alt={`${title} vertical storefront preview 1`} width={600} height={750} className="w-full h-full object-cover" />
              </div>
              <div className="absolute right-0 top-[20%] w-[52%] aspect-[4/5] rounded-xl overflow-hidden shadow-2xl border border-white/15 z-10">
                <img src={img2} alt={`${title} vertical storefront preview 2`} width={500} height={625} className="w-full h-full object-cover" />
              </div>
              <div className="absolute left-[14%] bottom-0 w-[50%] aspect-[5/4] rounded-xl overflow-hidden shadow-2xl border border-white/15 z-20">
                <img src={img3} alt={`${title} vertical storefront preview 3`} width={500} height={400} className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {cards.length > 0 && (
        <LiveWorkStaggeredGrid eyebrow="Featured vertical builds" cards={cards} />
      )}

      {extraSlot}

      {sections.length > 0 && (
        <LiveEditorialBodyBlock
          sections={sections}
          backHref="/blogs/work"
          backLabel="All Industries"
        />
      )}

      {faqs.length > 0 && (
        <LiveLeftFaqSection
          id="faq"
          eyebrow="FAQ"
          statement="Frequently asked questions"
          ctaLabel="Book a call"
          ctaHref="#book-a-call"
          items={faqs}
        />
      )}

      <LiveServicesMatrixSection eyebrow="Our Services" />

      <StrategyCallSection />
    </>
  );
}

export function LiveStudioAndMarketView({
  eyebrow,
  title,
  description,
  sections,
  cards,
  faqs,
}: {
  eyebrow: string;
  title: string;
  description: string;
  sections: LiveEditorialSectionBlock[];
  cards: LiveWorkGridCard[];
  faqs: FaqItem[];
}) {
  const storyItems = [
    {
      num: "01",
      text: "Most high-growth commerce teams stall not from weak ad creative, but from fragmented theme templates, missing ERP syncs, and checkout friction between mobile landing pages and cart.",
      image: "/images/live/all/IMG_5342.jpg",
    },
    {
      num: "02",
      text: "Algominds Ltd pairs UK Registered Office accountability (Sevenoaks, TN13 2PZ · Co. No. 10384104) with senior engineering pods in Islamabad (Emirates Tower, F-7 Markaz) working directly in your Slack.",
      image: "/images/live/pages/zia-tile-card.jpg",
    },
    {
      num: "03",
      text: "From custom tile & paint calculators and NetSuite ERP queues to zero-SEO-loss migrations and CRO velocity sprints, we ship production code weekly without agency handoff drag.",
      image: "/images/live/pages/portola-paints-card.jpg",
    },
  ];

  return (
    <>
      <LiveMarqueeHero
        eyebrow={eyebrow}
        title={title}
        description={description}
        ctaLabel="Book a call"
      />

      {sections.length > 0 && (
        <LiveEditorialBodyBlock sections={sections} backHref="/pages/contact" backLabel="Contact Algominds" />
      )}

      {/* `.ca-story` Hairline Numbered Story Rows */}
      <section className="bg-[#071E54] text-[#FFFFFF] py-16 md:py-24">
        <div className="ca-inner">
          <h2 className="ca-eyebrow text-[#93C5FD] mb-8">Why Algominds</h2>
          <ul className="m-0 p-0 list-none border-b border-white/20">
            {storyItems.map((row) => (
              <li
                key={row.num}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 py-10 border-t border-white/20 items-center"
              >
                <div className="flex flex-col justify-between gap-6">
                  <span className="text-[clamp(1.75rem,2.5vw,2.25rem)] leading-none tracking-[-0.03em] text-white/25 m-0">
                    {row.num}
                  </span>
                  <p className="text-[clamp(1.25rem,2vw,1.75rem)] leading-[1.3] tracking-[-0.025em] text-[#F0F6FF] m-0 lg:indent-8">
                    {row.text}
                  </p>
                </div>
                <div className="aspect-[684/500] overflow-hidden bg-white/5 rounded-sm">
                  <img
                    src={row.image}
                    alt={`${row.num} — AlgoMinds Shopify Plus engineering capability showcase`}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <LiveWorkStaggeredGrid eyebrow="Featured Shopify Plus work" cards={cards} />

      <LiveServicesMatrixSection eyebrow="Our Services" />

      {faqs.length > 0 && (
        <LiveLeftFaqSection
          id="faq"
          eyebrow="FAQ"
          statement="Frequently asked questions"
          ctaLabel="Book a call"
          ctaHref="#book-a-call"
          items={faqs}
        />
      )}

      <StrategyCallSection />
    </>
  );
}
