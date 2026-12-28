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
    <section className="bg-gradient-to-b from-[#071E54] via-[#071E54] to-[#06349A] text-white pt-10 pb-14 md:pt-16 md:pb-20 border-b border-white/15">
      <div className="ca-inner space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <nav aria-label="Breadcrumb" className="text-xs font-mono-tech text-[#DBEAFE]/80">
              <ol className="flex flex-wrap items-center gap-2 m-0 p-0 list-none">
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
                <li className="text-white font-medium">{breadcrumbLabel}</li>
              </ol>
            </nav>

            <p className="ca-eyebrow text-[#93C5FD] m-0">{eyebrow}</p>
            <h1 className="text-[clamp(2.5rem,5vw,4.35rem)] leading-[1.02] tracking-[-0.03em] font-normal text-white m-0">
              {title}
            </h1>
            <p className="text-[1.125rem] leading-[1.55] text-[#E2ECFF] max-w-[54ch] m-0">
              {description}
            </p>

            {bullets && bullets.length > 0 && (
              <ul className="space-y-2.5 m-0 p-0 list-none text-[1rem] text-[#DBEAFE]">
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

            <div className="flex flex-wrap gap-3 pt-2">
              <PillButton href={primaryCtaHref} variant="light" size="sm">
                {primaryCtaLabel}
              </PillButton>
              <PillButton href="/partners" variant="outline" size="sm">
                Compare all four models
              </PillButton>
            </div>
          </div>

          <div className="lg:col-span-6">
            <PartnerTrackHeroVisual track={track} />
          </div>
        </div>

        {/* Hairline 3-column verifiable metrics strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/20">
          {PARTNER_SUBPAGE_METRICS.map((stat) => (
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
  const cardBg = surface === "muted" ? "bg-white" : "bg-[#EDF3FC]/65";

  return (
    <section className={`${bg} text-[#071B47] py-16 md:py-24 border-b border-[#D8E2F0]/80`}>
      <div className="ca-inner space-y-10 md:space-y-12">
        <div className="max-w-[780px] space-y-3">
          <p className="ca-eyebrow text-[#06349A] m-0">{eyebrow}</p>
          <h2 className="ca-heading-2 text-[#071B47] m-0">{title}</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map((step) => (
            <div
              key={step.num}
              className={`${cardBg} rounded-2xl border border-[#D8E2F0] p-6 md:p-7 flex flex-col justify-between gap-6`}
            >
              <span className="font-mono-tech text-sm font-semibold text-[#06349A] tabular-nums">
                {step.num}
              </span>
              <div className="space-y-2">
                <h3 className="text-[1.375rem] font-medium tracking-[-0.02em] text-[#071B47] m-0">
                  {step.title}
                </h3>
                <p className="text-[0.95rem] leading-relaxed text-[#1E335C] m-0">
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
    <section className="bg-[#EDF3FC] text-[#071B47] py-16 md:py-24 border-b border-[#D8E2F0]/80">
      <div className="ca-inner space-y-10">
        <div className="max-w-[760px] space-y-3">
          <p className="ca-eyebrow text-[#06349A] m-0">Who this fits</p>
          <h2 className="ca-heading-2 text-[#071B47] m-0">{title}</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-[#D8E2F0] p-7 md:p-9 space-y-5">
            <h3 className="text-[1.375rem] font-medium text-[#071B47] m-0">This fits if you</h3>
            <ul className="space-y-3.5 m-0 p-0 list-none">
              {fitItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-[1rem] text-[#1E335C]">
                  <span
                    className="mt-0.5 inline-flex items-center justify-center w-5 h-5 rounded-full bg-[#06349A] text-white text-xs shrink-0"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl border border-[#D8E2F0] p-7 md:p-9 space-y-5">
            <h3 className="text-[1.375rem] font-medium text-[#071B47] m-0">
              Look at another model if you
            </h3>
            <ul className="divide-y divide-[#D8E2F0] border-t border-b border-[#D8E2F0] m-0 p-0 list-none">
              {alternativeItems.map((alt) => (
                <li key={alt.href} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span className="text-[0.95rem] text-[#1E335C]">{alt.label}</span>
                  <Link
                    href={alt.href}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#06349A] hover:underline shrink-0"
                  >
                    <span>{alt.cta}</span>
                    <span aria-hidden="true">→</span>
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
    <section className={`${bg} text-[#071B47] py-16 md:py-24 border-b border-[#D8E2F0]/80`}>
      <div className="ca-inner grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-4 space-y-3">
          <p className="ca-eyebrow text-[#06349A] m-0">FAQ</p>
          <h2 className="ca-heading-2 text-[#071B47] m-0">{heading}</h2>
        </div>

        <div className="lg:col-span-8">
          <div className="divide-y divide-[#D8E2F0] border-t border-b border-[#D8E2F0]">
            {visibleItems.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={faq.question} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="w-full min-h-[56px] py-4 flex items-center justify-between gap-6 text-left cursor-pointer group"
                  >
                    <span className="text-[1.125rem] font-medium tracking-[-0.01em] text-[#071B47] group-hover:text-[#06349A] transition-colors">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="shrink-0 w-7 h-7 rounded-full border border-[#C5D4EB] flex items-center justify-center text-sm text-[#06349A]"
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="pb-5 pr-10 text-[1rem] leading-relaxed text-[#1E335C]">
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
              className="mt-5 inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full border border-[#06349A] text-sm font-medium text-[#06349A] hover:bg-[#06349A] hover:text-white transition-colors cursor-pointer"
            >
              <span>Show more</span>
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
  const cardBg = surface === "muted" ? "bg-white" : "bg-[#EDF3FC]/65";

  return (
    <section className={`${bg} text-[#071B47] py-16 md:py-20`}>
      <div className="ca-inner space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="ca-eyebrow text-[#06349A] mb-2">Other tracks</p>
            <h2 className="ca-heading-2 text-[#071B47] m-0">Not the right fit?</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {siblings.map((model) => (
            <Link
              key={model.slug}
              href={model.route}
              className={`${cardBg} group rounded-2xl border border-[#D8E2F0] hover:border-[#06349A] p-6 flex flex-col justify-between gap-4 transition-colors`}
            >
              <div className="space-y-2">
                <p className="ca-eyebrow text-[#06349A] text-xs m-0">{model.eyebrow}</p>
                <h3 className="text-[1.25rem] font-medium text-[#071B47] group-hover:text-[#06349A] m-0">
                  {model.title}
                </h3>
                <p className="text-sm text-[#1E335C] m-0">{model.summaryLine}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#06349A]">
                <span>Explore model</span>
                <span aria-hidden="true">↗</span>
              </span>
            </Link>
          ))}

          <Link
            href="/partners"
            className="rounded-2xl bg-[#071E54] text-white border border-[#071E54] hover:bg-[#06349A] p-6 flex flex-col justify-between gap-4 transition-colors"
          >
            <div className="space-y-2">
              <p className="ca-eyebrow text-[#93C5FD] text-xs m-0">Overview</p>
              <h3 className="text-[1.25rem] font-medium text-white m-0">Compare all four</h3>
              <p className="text-sm text-[#DBEAFE] m-0">Back to the AlgoMinds Partner Program hub.</p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-white">
              <span>View program overview</span>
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
  const cardBg = surface === "muted" ? "bg-white" : "bg-[#EDF3FC]/65";
  const gridCols =
    columns === 4
      ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
      : columns === 3
      ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
      : "grid-cols-1 md:grid-cols-2";

  return (
    <section className={`${bg} text-[#071B47] py-16 md:py-24 border-b border-[#D8E2F0]/80`}>
      <div className="ca-inner space-y-10 md:space-y-12">
        <div className="max-w-[820px] space-y-3">
          <p className="ca-eyebrow text-[#06349A] m-0">{eyebrow}</p>
          <h2 className="ca-heading-2 text-[#071B47] m-0">{title}</h2>
          {subtitle && (
            <p className="text-[1.0625rem] leading-relaxed text-[#1E335C] max-w-[60ch] m-0">
              {subtitle}
            </p>
          )}
        </div>

        <div className={`grid ${gridCols} gap-5`}>
          {items.map((item) => (
            <div
              key={item.title}
              className={`${cardBg} rounded-2xl border border-[#D8E2F0] p-6 md:p-7 space-y-2.5`}
            >
              {item.eyebrow && (
                <p className="ca-eyebrow text-xs text-[#06349A] m-0">{item.eyebrow}</p>
              )}
              <h3 className="text-[1.25rem] font-medium tracking-[-0.02em] text-[#071B47] m-0">
                {item.title}
              </h3>
              <p className="text-[0.95rem] leading-relaxed text-[#1E335C] m-0">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {footerNote && (
          <p className="text-sm text-[#475E88] max-w-[78ch] m-0 leading-relaxed">{footerNote}</p>
        )}
      </div>
    </section>
  );
}
