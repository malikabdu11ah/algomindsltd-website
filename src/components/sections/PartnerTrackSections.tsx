"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { FaqItem } from "@/content/types";
import type { ProcessStepItem, SimpleCardItem, PartnerTrackSlug } from "@/content/partners";
import { PARTNER_MODELS, PARTNER_SUBPAGE_METRICS } from "@/content/partners";
import { PillButton } from "@/components/ui/PillButton";
import { PartnerTrackHeroVisual } from "@/components/sections/PartnerVisuals";

export function PartnerTrackHero({
  track,
  breadcrumbLabel,
  eyebrow,
  title,
  description,
  bullets,
  primaryCtaLabel,
  primaryCtaHref = "#apply",
}: {
  track: PartnerTrackSlug;
  breadcrumbLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets?: string[];
  primaryCtaLabel: string;
  primaryCtaHref?: string;
}) {
  return (
    <section className="bg-[#071E54] text-white pt-10 pb-14 md:pt-16 md:pb-20 border-b border-white/15">
      <div className="ca-inner space-y-12 md:space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          <div className="lg:col-span-7 space-y-6">
            <nav aria-label="Breadcrumb" className="text-xs font-mono-tech text-[#DBEAFE]/80">
              <ol className="flex flex-wrap items-center gap-2 m-0 p-0 list-none uppercase">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/partners" className="hover:text-white transition-colors">
                    Partner Program
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-white">{breadcrumbLabel}</li>
              </ol>
            </nav>

            <p className="ca-eyebrow text-[#93C5FD] m-0">{eyebrow}</p>
            <h1 className="ca-heading-1 text-white m-0">{title}</h1>
          </div>

          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <p className="text-[1.0625rem] leading-[1.5] text-[#E2ECFF] m-0">{description}</p>
            {bullets && bullets.length > 0 && (
              <ul className="space-y-2 m-0 p-0 list-none text-sm text-[#DBEAFE]">
                {bullets.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="text-[#93C5FD] font-semibold" aria-hidden="true">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
            <div className="flex flex-wrap gap-3">
              <PillButton href={primaryCtaHref} variant="light" size="sm">
                {primaryCtaLabel}
              </PillButton>
              <PillButton href="/partners" variant="outline" size="sm">
                Compare all four models
              </PillButton>
            </div>
          </div>
        </div>

        <PartnerTrackHeroVisual track={track} />

        {/* Conspire hairline 3-column metrics strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-b border-white/20 divide-y sm:divide-y-0 sm:divide-x divide-white/20">
          {PARTNER_SUBPAGE_METRICS.map((stat) => (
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
  );
}

export function PartnerProcessBand({
  eyebrow = "How it works",
  title,
  steps,
  surface = "white",
}: {
  eyebrow?: string;
  title: string;
  steps: ProcessStepItem[];
  surface?: "white" | "muted";
}) {
  const bg = surface === "muted" ? "bg-[#EDF3FC]" : "bg-white";

  return (
    <section className={`${bg} text-[#071B47] py-14 md:py-24`}>
      <div className="ca-inner space-y-12 md:space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <p className="ca-eyebrow text-[#06349A] lg:col-span-4 lg:pt-2 m-0">{eyebrow}</p>
          <h2 className="lg:col-span-8 text-[2rem] md:text-[3rem] leading-[1.1] tracking-[-0.03em] md:indent-[1.78em] text-[#071B47] m-0">
            {title}
          </h2>
        </div>

        {/* Conspire hairline 4-column editorial strip */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-b border-[#C5D4EB] divide-y lg:divide-y-0 lg:divide-x divide-[#C5D4EB]">
          {steps.map((step) => (
            <div
              key={step.num}
              className="py-8 lg:px-7 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between gap-10"
            >
              <span className="font-mono-tech text-3xl leading-none font-normal text-[#06349A] tabular-nums">
                {step.num}
              </span>
              <div className="space-y-2.5">
                <h3 className="text-[1.5rem] font-normal tracking-[-0.03em] text-[#071B47] m-0">
                  {step.title}
                </h3>
                <p className="text-[0.95rem] leading-[1.55] text-[#1E335C] m-0">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PartnerFitBand({
  title,
  fitItems,
  alternativeItems,
}: {
  title: string;
  fitItems: string[];
  alternativeItems: Array<{ label: string; cta: string; href: string }>;
}) {
  return (
    <section className="bg-[#EDF3FC] text-[#071B47] py-14 md:py-24">
      <div className="ca-inner">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-12 md:mb-20">
          <p className="ca-eyebrow text-[#06349A] lg:col-span-4 lg:pt-1.5 m-0">Who this fits</p>
          <div className="lg:col-span-8 flex flex-col items-start gap-6">
            <h2 className="text-[2rem] md:text-[3rem] leading-[1.1] tracking-[-0.03em] md:indent-[1.78em] m-0">
              {title}
            </h2>
            <PillButton href="#apply" variant="dark" size="sm">
              Apply now
            </PillButton>
          </div>
        </div>

        {/* Exact Conspire `.ca-fit` hairline rows */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-x-10">
          <div>
            <h3 className="text-[1.625rem] md:text-[2.25rem] leading-[1.1] tracking-[-0.03em] m-0 pb-6">
              This fits if you
            </h3>
            <ul className="m-0 p-0 list-none border-t border-[#C5D4EB]">
              {fitItems.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-4 py-6 border-b border-[#C5D4EB] text-[1.0625rem] leading-[1.3] tracking-[-0.015em] text-[#071B47]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 w-6 h-6 shrink-0 grid place-items-center text-xs font-bold bg-[#06349A] text-white"
                  >
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[1.625rem] md:text-[2.25rem] leading-[1.1] tracking-[-0.03em] m-0 pb-6">
              Look at another model if you
            </h3>
            <ul className="m-0 p-0 list-none border-t border-[#C5D4EB]">
              {alternativeItems.map((alt) => (
                <li
                  key={alt.href}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 py-6 border-b border-[#C5D4EB]"
                >
                  <span className="text-[1rem] text-[#1E335C]">{alt.label}</span>
                  <Link
                    href={alt.href}
                    className="inline-flex items-center gap-1.5 text-sm font-medium uppercase tracking-[0.02em] text-[#06349A] hover:underline shrink-0"
                  >
                    <span>{alt.cta}</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PartnerFaqAccordionBand({
  heading,
  items,
  initialVisibleCount,
  surface = "white",
}: {
  heading: string;
  items: FaqItem[];
  initialVisibleCount?: number;
  surface?: "white" | "muted";
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [showAll, setShowAll] = useState(
    !initialVisibleCount || initialVisibleCount >= items.length
  );

  const visibleItems = showAll ? items : items.slice(0, initialVisibleCount);
  const bg = surface === "muted" ? "bg-[#EDF3FC]" : "bg-white";

  return (
    <section className={`${bg} text-[#071B47] py-14 md:py-24`}>
      <div className="ca-inner grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-4 flex flex-col items-start gap-6">
          <p className="ca-eyebrow text-[#06349A] m-0">FAQ</p>
          <h2 className="text-[1.875rem] md:text-[2.5rem] leading-[1.1] tracking-[-0.03em] m-0">
            {heading}
          </h2>
          <PillButton href="#apply" variant="dark" size="sm">
            Apply now
          </PillButton>
        </div>

        {/* Conspire uppercase hairline accordions */}
        <div className="lg:col-span-8">
          <div className="border-t border-[#C5D4EB]">
            {visibleItems.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question} className="border-b border-[#C5D4EB]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full min-h-[56px] flex items-center justify-between gap-6 py-6 md:py-7 text-left uppercase text-[1rem] md:text-[1.1875rem] leading-[1.2] tracking-[-0.02em] text-[#071B47] cursor-pointer hover:opacity-75 transition-opacity"
                  >
                    <span>{faq.question}</span>
                    <span
                      aria-hidden="true"
                      className="relative w-5 h-5 shrink-0 flex items-center justify-center"
                    >
                      <span className="w-4 h-[1.5px] bg-current block" />
                      <span
                        className={`absolute w-[1.5px] h-4 bg-current transition-transform duration-200 ${
                          isOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
                        }`}
                      />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-7 max-w-[78ch] text-[1.125rem] leading-[1.45] tracking-[-0.02em] text-[#1E335C]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!showAll && items.length > visibleItems.length && (
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="mt-6 inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full border border-[#06349A] text-sm font-medium text-[#06349A] hover:bg-[#06349A] hover:text-white transition-colors cursor-pointer"
            >
              <span>Show more questions</span>
              <span aria-hidden="true">+</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

export function PartnerCrossNavBand({
  excludeSlug,
  surface = "muted",
}: {
  excludeSlug: PartnerTrackSlug;
  surface?: "white" | "muted";
}) {
  const siblings = PARTNER_MODELS.filter((m) => m.slug !== excludeSlug);
  const bg = surface === "muted" ? "bg-[#EDF3FC]" : "bg-white";

  return (
    <section className={`${bg} text-[#071B47] py-14 md:py-20 border-t border-[#C5D4EB]`}>
      <div className="ca-inner space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <p className="ca-eyebrow text-[#06349A] lg:col-span-4 lg:pt-1.5 m-0">Other tracks</p>
          <h2 className="lg:col-span-8 text-[2rem] md:text-[3rem] leading-[1.1] tracking-[-0.03em] md:indent-[1.78em] text-[#071B47] m-0">
            Not the right fit?
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-[#C5D4EB] divide-y lg:divide-y-0 lg:divide-x divide-[#C5D4EB]">
          {siblings.map((model) => (
            <Link
              key={model.slug}
              href={model.route}
              className="group py-7 lg:px-6 first:lg:pl-0 flex flex-col justify-between gap-6 hover:bg-white/60 transition-colors"
            >
              <div className="space-y-2">
                <p className="ca-eyebrow text-xs text-[#06349A] m-0">{model.eyebrow}</p>
                <h3 className="text-[1.375rem] font-normal tracking-[-0.025em] text-[#071B47] group-hover:text-[#06349A] m-0">
                  {model.title}
                </h3>
                <p className="text-sm text-[#1E335C] m-0">{model.summaryLine}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 font-accent text-sm uppercase font-medium text-[#06349A]">
                <span>Explore track</span>
                <span aria-hidden="true">↗</span>
              </span>
            </Link>
          ))}

          <Link
            href="/partners"
            className="bg-[#06349A] hover:bg-[#071E54] text-white p-7 flex flex-col justify-between gap-6 transition-colors"
          >
            <div className="space-y-2">
              <p className="ca-eyebrow text-[#DBEAFE] text-xs m-0">Overview</p>
              <h3 className="text-[1.375rem] font-normal tracking-[-0.025em] text-white m-0">
                Compare all four
              </h3>
              <p className="text-sm text-[#DBEAFE] m-0">
                Back to the AlgoMinds Partner Program overview.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 font-accent text-sm uppercase font-medium text-white">
              <span>View program</span>
              <span aria-hidden="true">↗</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function PartnerSimpleCardGridSection({
  eyebrow,
  title,
  subtitle,
  items,
  columns = 3,
  surface = "muted",
  footerNote,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  items: SimpleCardItem[];
  columns?: 2 | 3 | 4;
  surface?: "white" | "muted";
  footerNote?: string;
}) {
  const bg = surface === "muted" ? "bg-[#EDF3FC]" : "bg-white";
  const gridCols =
    columns === 4
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      : columns === 3
      ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
      : "grid-cols-1 md:grid-cols-2";

  return (
    <section className={`${bg} text-[#071B47] py-14 md:py-24 border-t border-[#D8E2F0]`}>
      <div className="ca-inner space-y-12 md:space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <p className="ca-eyebrow text-[#06349A] lg:col-span-4 lg:pt-2 m-0">{eyebrow}</p>
          <div className="lg:col-span-8 space-y-4">
            <h2 className="text-[2rem] md:text-[3rem] leading-[1.1] tracking-[-0.03em] md:indent-[1.78em] text-[#071B47] m-0">
              {title}
            </h2>
            {subtitle && (
              <p className="text-[1.0625rem] leading-relaxed text-[#1E335C] max-w-[58ch] m-0">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Conspire editorial top-ruled grid with sharp hairlines */}
        <div className={`grid ${gridCols} gap-x-8 gap-y-10`}>
          {items.map((item, idx) => (
            <article
              key={item.title}
              className="border-t border-[#06349A]/35 pt-6 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="ca-eyebrow text-xs text-[#06349A]">
                    {item.eyebrow || `0${idx + 1}`.slice(-2)}
                  </span>
                </div>
                <h3 className="text-[1.5rem] font-normal tracking-[-0.025em] text-[#071B47] m-0">
                  {item.title}
                </h3>
                <p className="text-[0.95rem] leading-[1.55] text-[#1E335C] m-0">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {footerNote && (
          <p className="text-sm text-[#475E88] max-w-[78ch] m-0 leading-relaxed border-t border-[#C5D4EB] pt-6">
            {footerNote}
          </p>
        )}
      </div>
    </section>
  );
}
