"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { HeroMarqueeCard } from "@/content/site";
import { HERO_COLLAGE_CARDS } from "@/content/site";
import {
  LIVE_MORE_PROJECTS,
  type LivePartnerClientRow,
  type LiveWorkGridCard,
} from "@/content/live-media";
import type { FaqItem } from "@/content/types";
import { PillButton } from "@/components/ui/PillButton";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

export const LIVE_SERVICES_LIST = [
  {
    index: "01",
    title: "Shopify Growth & Support Teams",
    description:
      "Hire your super employee. Our senior team of Shopify specialists brings together design, development, CRO, and strategy under one roof. Reliable support, rapid fixes, and a dedicated partner for minor updates to major overhauls.",
    href: "/products/shopify-fractional-teams",
  },
  {
    index: "02",
    title: "Shopify eCommerce Websites",
    description:
      "We design and develop Shopify websites engineered for growth. By focusing on customer trust and intuitive user journeys, we turn visitors into buyers. Our builds ensure your brand doesn’t just blend in, but stands out with a unique, professional shopping experience.",
    href: "/products/shopify-websites",
  },
  {
    index: "03",
    title: "Shopify Migrations",
    description:
      "Move to Shopify from WooCommerce, BigCommerce, Magento or Squarespace without losing the SEO you have earned. We map every product, customer, order and URL, rebuild the front end on a modern theme, and launch with redirects, analytics and training in place.",
    href: "/products/shopify-migration",
  },
  {
    index: "04",
    title: "Shopify Applications",
    description:
      "Powering hundreds of millions of dollars in annual revenue. From complex custom applications to public applications used by hundreds of stores - we've done it all. We know how to build applications that scale.",
    href: "/products/custom-shopify-applications",
  },
  {
    index: "05",
    title: "Shopify Conversion Rate Optimization",
    description:
      "Our CRO process is all about data-driven testing, beautiful design, user psychology and fine-tuning every element between a click and a sale. We identify leaks, run structured experiments and turn browsers into buyers - consistently and effective.",
    href: "/products/shopify-cro-agency",
  },
] as const;

export function LiveMarqueeHero({
  eyebrow,
  title,
  description,
  ctaLabel = "Schedule a Call",
  ctaHref = "#book-a-call",
  cards = HERO_COLLAGE_CARDS,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
  cards?: HeroMarqueeCard[];
}) {
  return (
    <section className="bg-gradient-to-b from-[#EBF2FF] via-[#F7FAFF] to-white text-[#071B47] pt-10 pb-8 md:pt-20 md:pb-10">
      <div className="flex flex-col gap-10 md:gap-16">
        <div className="ca-inner flex flex-col md:flex-row md:items-end justify-between gap-8 md:gap-10">
          <div className="flex flex-col items-start gap-6 max-w-[802px]">
            {eyebrow && <p className="ca-eyebrow text-[#0A3395] m-0">{eyebrow}</p>}
            <h1 className="ca-heading-1 text-[#071B47] m-0">{title}</h1>
          </div>

          <div className="flex flex-col items-start gap-6 w-full md:w-[448px] shrink-0">
            <p className="text-[1rem] leading-[1.5] tracking-[-0.02em] text-[#1E335C] m-0">
              {description}
            </p>
            <PillButton href={ctaHref} variant="dark" size="sm">
              {ctaLabel}
            </PillButton>
          </div>
        </div>

        <div className="ca-brands" aria-label="Featured Shopify client launches">
          <div className="ca-brands__wrapper">
            {[0, 1].map((loopIdx) => (
              <div
                key={loopIdx}
                aria-hidden={loopIdx === 1 || undefined}
                className="ca-brands__row"
              >
                {cards.map((card) => {
                  const inner = (
                    <div className="ca-brand-card__media">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={card.image}
                        alt={loopIdx === 1 ? "" : `${card.client} Shopify storefront showcase — ${card.tag}`}
                        aria-hidden={loopIdx === 1 ? "true" : undefined}
                        width={640}
                        height={480}
                        loading={loopIdx === 1 ? "lazy" : "eager"}
                        decoding={loopIdx === 1 ? "async" : "sync"}
                        className="ca-brand-card__bg"
                      />
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={card.logo}
                        alt={loopIdx === 1 ? "" : `${card.client} ecommerce partner logo`}
                        aria-hidden={loopIdx === 1 ? "true" : undefined}
                        width={180}
                        height={60}
                        loading={loopIdx === 1 ? "lazy" : "eager"}
                        decoding={loopIdx === 1 ? "async" : "sync"}
                        className="ca-brand-card__logo"
                      />
                    </div>
                  );
                  return card.href ? (
                    <Link
                      key={`${loopIdx}-${card.client}`}
                      href={card.href}
                      aria-label={card.client}
                      tabIndex={loopIdx === 1 ? -1 : undefined}
                      className="ca-brand-card"
                    >
                      {inner}
                    </Link>
                  ) : (
                    <div key={`${loopIdx}-${card.client}`} className="ca-brand-card">
                      {inner}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function LivePageIntro({
  eyebrow,
  title,
  statement,
  subtitle,
  ctaLabel,
  ctaHref,
  dark = false,
  display = false,
  withRule = false,
  isH1 = false,
}: {
  eyebrow: string;
  title?: string;
  statement?: React.ReactNode;
  subtitle?: string;
  ctaLabel?: string;
  ctaHref?: string;
  dark?: boolean;
  display?: boolean;
  withRule?: boolean;
  isH1?: boolean;
}) {
  const HeadingTag = isH1 ? "h1" : "h2";
  const fgMuted = dark ? "text-[#93C5FD]" : "text-[#475E88]";
  const bodyMuted = dark ? "text-[#EAF1FF]" : "text-[#1E335C]";

  return (
    <section
      className={`${dark ? "bg-[#071E54] text-white" : "bg-white text-[#071B47]"} py-12 md:py-[72px]`}
    >
      <div className="ca-inner">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 lg:pt-1.5">
            <p className={`ca-eyebrow ${fgMuted} m-0`}>{eyebrow}</p>
          </div>

          <div className="lg:col-span-8 flex flex-col items-start gap-6">
            {statement ? (
              <HeadingTag
                className={`w-full m-0 tracking-[-0.03em] font-normal ${
                  display
                    ? "ca-heading-1"
                    : "text-[2rem] md:text-[3rem] leading-[1.1] md:indent-[1.78em]"
                } ${dark ? "text-[#BFDBFE]" : "text-[#5B7299]"}`}
              >
                {statement}
              </HeadingTag>
            ) : (
              title && (
                <HeadingTag
                  className={
                    display
                      ? "ca-heading-1 m-0"
                      : "text-[2rem] md:text-[3rem] leading-[1.1] tracking-[-0.03em] md:indent-[1.78em] m-0"
                  }
                >
                  {title}
                </HeadingTag>
              )
            )}

            {subtitle && (
              <p className={`text-[1.125rem] md:text-[1.25rem] leading-[1.45] max-w-[54ch] m-0 ${bodyMuted}`}>
                {subtitle}
              </p>
            )}

            {ctaLabel && ctaHref && (
              <PillButton
                href={ctaHref}
                variant={dark ? "light" : "dark"}
                size="sm"
              >
                {ctaLabel}
              </PillButton>
            )}
          </div>
        </div>

        {withRule && (
          <div
            className={`mt-14 md:mt-20 border-b ${
              dark ? "border-white/20" : "border-[#C5D4EB]"
            }`}
          />
        )}
      </div>
    </section>
  );
}

export function LiveWorkStaggeredGrid({
  eyebrow = "Top projects",
  cards,
  dark = false,
  ctaText = "Learn More",
  stagger = true,
}: {
  eyebrow?: string;
  cards: LiveWorkGridCard[];
  dark?: boolean;
  ctaText?: string;
  stagger?: boolean;
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      if (idx === hoveredIdx && !reduced) {
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [hoveredIdx, reduced]);

  const hairline = dark ? "border-white/20" : "border-[#C5D4EB]";

  return (
    <section
      className={`${dark ? "bg-[#071E54] text-white" : "bg-white text-[#071B47]"} py-12 md:py-[72px]`}
    >
      <div className="ca-inner">
        <h2 className={`ca-eyebrow m-0 mb-10 pb-6 border-b ${hairline} ${dark ? "text-[#93C5FD]" : "text-[#475E88]"}`}>
          {eyebrow}
        </h2>

        <div
          className={`grid grid-cols-1 md:grid-cols-2 gap-10 ${
            stagger ? "md:items-start" : ""
          }`}
        >
          {cards.map((card, idx) => (
            <div
              key={card.slug}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className={`ca-wcard flex flex-col min-w-0 ${
                hoveredIdx === idx ? "is-active" : ""
              } ${stagger ? (idx % 2 === 1 ? "md:mt-20" : "md:mb-20") : ""}`}
            >
              <Link
                href={card.route}
                aria-label={card.name}
                className="relative block aspect-[676/600] overflow-hidden bg-[#EBF1FA]"
              >
                <div className="absolute inset-0 ca-wcard-backdrop">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.backdropImage}
                    alt={`${card.name} backdrop preview`}
                    width={676}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover block"
                  />
                </div>

                <div className="absolute inset-0 grid place-items-center ca-wcard-reveal">
                  {card.revealType === "video" ? (
                    <div className="w-[80%] aspect-[16/10] overflow-hidden bg-[#071E54] shadow-[0_16px_48px_rgba(0,0,0,0.35)]">
                      <video
                        ref={(el) => {
                          videoRefs.current[idx] = el;
                        }}
                        src={card.revealSrc}
                        poster={card.revealPoster}
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        aria-hidden="true"
                        tabIndex={-1}
                        className="w-full h-full object-cover block pointer-events-none"
                      />
                    </div>
                  ) : (
                    <div className="w-[55.6%] h-[75%] overflow-hidden bg-white shadow-[0_16px_48px_rgba(0,0,0,0.35)]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={card.revealSrc}
                        alt={`${card.name} live desktop storefront`}
                        width={600}
                        height={750}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover ca-work-scroll-img block"
                      />
                    </div>
                  )}
                </div>
              </Link>

              <div className="flex items-baseline justify-between flex-wrap gap-x-6 gap-y-2 mt-4">
                <h3 className="text-[1.75rem] md:text-[2.25rem] leading-[1.1] tracking-[-0.03em] m-0">
                  {card.name}
                </h3>
                {card.years && (
                  <p className="inline-flex items-center gap-1.5 text-[1rem] leading-[1.15] tracking-[-0.02em] m-0 whitespace-nowrap">
                    <span
                      className={`px-[3px] min-w-[26px] text-center ${
                        dark ? "bg-white text-[#071E54]" : "bg-[#0A3395] text-white"
                      }`}
                    >
                      {card.years}
                    </span>{" "}
                    years partnered
                  </p>
                )}
              </div>

              <div className="flex flex-col items-start gap-5 mt-6">
                <div>
                  <p className={`text-sm m-0 mb-3 ${dark ? "text-[#93C5FD]" : "text-[#475E88]"}`}>
                    Services included:
                  </p>
                  <ul className="flex flex-wrap gap-2 m-0 p-0 list-none">
                    {card.services.map((tag) => (
                      <li
                        key={tag}
                        className={`inline-flex items-center min-h-[40px] px-[14px] py-2 border rounded-full text-[1rem] leading-[1.2] tracking-[-0.02em] ${
                          dark ? "border-white/20" : "border-[#C5D4EB]"
                        }`}
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                <PillButton href={card.route} variant={dark ? "light" : "dark"} size="sm">
                  {ctaText}
                </PillButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LiveMoreProjectsSection({ dark = false }: { dark?: boolean }) {
  const [hovered, setHovered] = useState<{
    name: string;
    img: string;
    x: number;
    y: number;
  } | null>(null);

  return (
    <section
      className={`${dark ? "bg-[#071E54] text-white" : "bg-white text-[#071B47]"} py-12 md:py-[72px]`}
    >
      <div className="ca-inner">
        <p
          className={`ca-eyebrow m-0 pb-6 border-b ${
            dark ? "border-white/20 text-[#93C5FD]" : "border-[#C5D4EB] text-[#475E88]"
          }`}
        >
          More projects
        </p>

        <div
          className={`max-w-[1190px] mx-auto py-24 md:py-44 text-[1.75rem] md:text-[3rem] leading-[1.22] tracking-[-0.03em] text-center ${
            dark ? "text-[#93C5FD]" : "text-[#5B7299]"
          }`}
          onMouseLeave={() => setHovered(null)}
        >
          {LIVE_MORE_PROJECTS.map((item, idx) => (
            <React.Fragment key={item.name}>
              <Link
                href={item.route}
                onMouseMove={(e) =>
                  setHovered({
                    name: item.name,
                    img: item.previewImage,
                    x: e.clientX,
                    y: e.clientY,
                  })
                }
                onMouseEnter={(e) =>
                  setHovered({
                    name: item.name,
                    img: item.previewImage,
                    x: e.clientX,
                    y: e.clientY,
                  })
                }
                onMouseLeave={() => setHovered(null)}
                className={`no-underline transition-colors ${
                  hovered?.name === item.name
                    ? dark
                      ? "text-white"
                      : "text-[#071B47]"
                    : "text-inherit hover:text-current"
                }`}
              >
                {item.name}
              </Link>
              {idx < LIVE_MORE_PROJECTS.length - 1 && (
                <span aria-hidden="true"> / </span>
              )}
            </React.Fragment>
          ))}
        </div>

        {hovered && (
          <div
            aria-hidden="true"
            style={{
              left: hovered.x,
              top: hovered.y,
              transform: "translate(-50%, calc(-100% - 20px))",
            }}
            className="hidden md:block fixed z-30 w-[380px] aspect-[16/10] bg-[#071E54] shadow-[0_12px_32px_rgba(0,0,0,0.3)] pointer-events-none overflow-hidden"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={hovered.img}
              alt=""
              className="w-full h-full object-cover object-top"
            />
          </div>
        )}
      </div>
    </section>
  );
}

export function LivePartnerClientsSection({
  eyebrow = "Built to stick around",
  statement,
  ctaLabel,
  ctaHref,
  clients,
  dark = false,
  white = false,
  compactIntro = false,
}: {
  eyebrow?: string;
  statement: React.ReactNode;
  ctaLabel?: string;
  ctaHref?: string;
  clients: LivePartnerClientRow[];
  dark?: boolean;
  white?: boolean;
  compactIntro?: boolean;
}) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    videoRefs.current.forEach((vid, idx) => {
      if (!vid) return;
      if (idx === hoveredIdx && !reduced) {
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [hoveredIdx, reduced]);

  const hairline = dark ? "border-white/20" : "border-[#C5D4EB]";
  const bgClass = dark ? "bg-[#071E54] text-white" : white ? "bg-white text-[#071B47]" : "bg-[#EDF3FC] text-[#071B47]";

  return (
    <section
      className={`${bgClass} py-12 md:py-[72px]`}
    >
      <div className="ca-inner">
        <div
          className={`grid grid-cols-1 lg:grid-cols-12 gap-6 items-start ${
            compactIntro ? "mb-8" : "mb-12 md:mb-20"
          }`}
        >
          <h2 className={`ca-eyebrow lg:col-span-4 lg:pt-1.5 m-0 ${dark ? "text-[#93C5FD]" : "text-[#475E88]"}`}>
            {eyebrow}
          </h2>
          <div className="lg:col-span-8 flex flex-col items-start gap-6">
            <div
              className={`w-full text-[2rem] md:text-[3rem] leading-[1.1] tracking-[-0.03em] md:indent-[1.78em] ${
                dark ? "text-[#BFDBFE]" : "text-[#5B7299]"
              }`}
            >
              {statement}
            </div>
            {ctaLabel && ctaHref && (
              <PillButton href={ctaHref} variant={dark ? "light" : "dark"} size="sm">
                {ctaLabel}
              </PillButton>
            )}
          </div>
        </div>

        <div className={`border-b ${hairline}`}>
          {clients.map((client, idx) => (
            <div
              key={client.slug}
              onMouseEnter={() => setHoveredIdx(idx)}
              onMouseLeave={() => setHoveredIdx(null)}
              className={`grid grid-cols-1 md:grid-cols-12 gap-6 py-8 md:py-10 border-t ${hairline} ${
                hoveredIdx === idx ? "ca-work-row-active" : ""
              }`}
            >
              <div className="md:col-span-3 flex flex-col items-start gap-4">
                <h3 className="text-[1.75rem] md:text-[2.25rem] leading-[1.1] tracking-[-0.03em] m-0">
                  <Link href={client.route} className="text-inherit no-underline hover:underline">
                    {client.name}
                  </Link>
                </h3>
                {client.years && (
                  <p className="inline-flex items-center gap-1.5 text-[1.25rem] leading-[1.15] tracking-[-0.02em] m-0 whitespace-nowrap">
                    <span
                      className={`px-1 min-w-[30px] text-center ${
                        dark ? "bg-white text-[#071E54]" : "bg-[#0A3395] text-white"
                      }`}
                    >
                      {client.years}
                    </span>{" "}
                    years partnered
                  </p>
                )}
              </div>

              <div className="md:col-span-4 flex flex-col justify-between gap-8 order-3 md:order-2">
                <p className={`text-[1rem] leading-[1.5] m-0 ${dark ? "text-[#EAF1FF]" : "text-[#1E335C]"}`}>
                  {client.summary}
                </p>
                <div className="flex flex-wrap gap-2">
                  {client.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`inline-flex items-center min-h-[38px] px-3.5 py-1.5 border rounded-full text-sm leading-none ${
                        dark ? "border-white/20" : "border-[#C5D4EB]"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href={client.route}
                aria-label={client.name}
                className="md:col-span-5 md:pl-7 order-2 md:order-3 relative aspect-[8/7] overflow-hidden bg-[#EBF1FA] block ca-wcard"
              >
                <div className="absolute inset-0 ca-wcard-backdrop">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={client.backdropImage}
                    alt={`${client.name} partner showcase backdrop`}
                    width={800}
                    height={700}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover block"
                  />
                </div>
                <div className="absolute inset-0 grid place-items-center ca-wcard-reveal">
                  {client.revealType === "video" ? (
                    <div className="w-[80%] aspect-[16/10] overflow-hidden bg-[#071E54] shadow-2xl">
                      <video
                        ref={(el) => {
                          videoRefs.current[idx] = el;
                        }}
                        src={client.revealSrc}
                        poster={client.revealPoster}
                        muted
                        loop
                        playsInline
                        preload="metadata"
                        aria-hidden="true"
                        className="w-full h-full object-cover block pointer-events-none"
                      />
                    </div>
                  ) : (
                    <div className="w-[56%] h-[78%] overflow-hidden bg-white shadow-2xl">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={client.revealSrc}
                        alt={`${client.name} product detail page preview`}
                        width={600}
                        height={720}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover ca-work-scroll-img block"
                      />
                    </div>
                  )}
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const SPECTRUM_HEIGHTS = [
  14, 18, 24, 30, 38, 46, 54, 64, 72, 80, 88, 94, 98, 100, 97, 92, 86, 78, 70, 62, 54, 46, 38, 32,
  26, 20, 16, 13,
];

export function LiveBuildSpectrumSection({
  statement,
  ctaHref = "#book-a-call",
}: {
  statement?: React.ReactNode;
  ctaHref?: string;
}) {
  return (
    <section className="bg-gradient-to-br from-[#071E54] via-[#092878] to-[#0A3395] text-white py-14 md:py-20 overflow-hidden">
      <div className="ca-inner">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-16 md:mb-[120px]">
          <p className="ca-eyebrow text-[#93C5FD] lg:col-span-4 lg:pt-1.5 m-0">
            Pricing, scoped line by line
          </p>
          <div className="lg:col-span-8 flex flex-col items-start gap-6">
            <div className="text-[2rem] md:text-[3rem] leading-[1.1] tracking-[-0.03em] text-[#BFDBFE] md:indent-[1.78em] w-full">
              {statement ?? (
                <>
                  Every Algominds Build is scoped{" "}
                  <strong className="font-normal text-white">
                    line by line: page templates, migration, app development, integrations.
                  </strong>{" "}
                  The starting point covers{" "}
                  <strong className="font-normal text-white">
                    the full six-phase process, and scope moves it up the range.
                  </strong>
                </>
              )}
            </div>
            <PillButton href={ctaHref} variant="light" size="sm">
              Schedule a Call
            </PillButton>
          </div>
        </div>

        {/* 3 Scope Stat Pillars */}
        <div className="grid grid-cols-12 gap-3 md:gap-6 items-end m-0">
          <div className="col-span-3 flex flex-col gap-2">
            <p className="text-[1.375rem] md:text-[2.25rem] leading-[1.1] tracking-[-0.03em] m-0 tabular-nums">
              $15k
            </p>
            <p className="ca-eyebrow text-[#EAF1FF] text-[0.6875rem] md:text-base m-0">
              Starting point
            </p>
          </div>

          <div className="col-span-5 md:col-span-6 md:pl-5 flex flex-col gap-2">
            <p className="text-[1.75rem] md:text-[3rem] leading-[1.1] tracking-[-0.03em] m-0 tabular-nums">
              $25-45k
            </p>
            <p className="ca-eyebrow text-[#EAF1FF] text-[0.6875rem] md:text-base m-0">
              Where most builds land
            </p>
          </div>

          <div className="col-span-4 md:col-span-3 flex flex-col items-end text-right gap-2">
            <p className="text-[1.375rem] md:text-[2.25rem] leading-[1.1] tracking-[-0.03em] m-0 tabular-nums">
              $100k+
            </p>
            <p className="ca-eyebrow text-[#EAF1FF] text-[0.6875rem] md:text-base m-0">
              Full scope
            </p>
          </div>
        </div>

        {/* Live Glowing Royal Blue & Ice Spectrum Graph */}
        <div className="relative h-[clamp(260px,35vw,440px)] mt-6 overflow-clip">
          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-end blur-[18px] md:blur-[28px] opacity-95 ca-bprice-glow"
          >
            {SPECTRUM_HEIGHTS.map((h, i) => (
              <span
                key={`g-${i}`}
                style={{
                  height: `${h}%`,
                  background:
                    "linear-gradient(to top, rgba(96,165,250,0.95), rgba(37,99,235,0.78) 48%, rgba(10,51,149,0))",
                }}
                className="flex-1"
              />
            ))}
          </div>

          <div
            aria-hidden="true"
            className="absolute inset-0 flex items-end blur-[3px] mix-blend-screen"
          >
            {SPECTRUM_HEIGHTS.map((h, i) => (
              <span
                key={`l-${i}`}
                style={{
                  height: `${h}%`,
                  animationDelay: `${i * -125}ms`,
                  background:
                    "linear-gradient(to top, rgba(147,197,253,0.65), rgba(59,130,246,0.28) 55%, rgba(10,51,149,0))",
                }}
                className="flex-1 mx-[1px] ca-bprice-bar"
              />
            ))}
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#071E54] via-[#071E54]/85 to-transparent"
          />

          <div className="relative z-[2] h-full flex items-end pb-14">
            <div className="w-full flex justify-between gap-6 border-b border-white/35 pb-4">
              <span className="ca-eyebrow text-[#EAF1FF]">Timeline: 6 weeks</span>
              <span className="ca-eyebrow text-[#EAF1FF]">12 weeks</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LiveFitSection({
  eyebrow = "Is this right for you?",
  heading,
  ctaLabel,
  ctaHref,
  fitIf,
  notAFitIf,
  dark = false,
}: {
  eyebrow?: string;
  heading: string;
  ctaLabel?: string;
  ctaHref?: string;
  fitIf: string[];
  notAFitIf: string[];
  dark?: boolean;
}) {
  const hairline = dark ? "border-white/20" : "border-[#C5D4EB]";

  return (
    <section
      className={`${dark ? "bg-[#071E54] text-white" : "bg-[#EDF3FC] text-[#071B47]"} py-12 md:py-[72px]`}
    >
      <div className="ca-inner">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-12 md:mb-20">
          <p className={`ca-eyebrow lg:col-span-4 lg:pt-1.5 m-0 ${dark ? "text-[#93C5FD]" : "text-[#475E88]"}`}>
            {eyebrow}
          </p>
          <div className="lg:col-span-8 flex flex-col items-start gap-6">
            <h2 className="text-[2rem] md:text-[3rem] leading-[1.1] tracking-[-0.03em] md:indent-[1.78em] m-0">
              {heading}
            </h2>
            {ctaLabel && ctaHref && (
              <PillButton href={ctaHref} variant={dark ? "light" : "dark"} size="sm">
                {ctaLabel}
              </PillButton>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-x-10 md:gap-y-14">
          <div>
            <h3 className="text-[1.625rem] md:text-[2.25rem] leading-[1.1] tracking-[-0.03em] m-0 pb-6">
              A Fit If
            </h3>
            <ul className={`m-0 p-0 list-none border-t ${hairline}`}>
              {fitIf.map((item) => (
                <li
                  key={item}
                  className={`flex items-center gap-4 py-5 md:py-8 border-b ${hairline} text-[1.0625rem] md:text-[1.25rem] leading-[1.2] tracking-[-0.02em] uppercase`}
                >
                  <span
                    aria-hidden="true"
                    className={`w-6 h-6 shrink-0 grid place-items-center text-xs font-bold ${
                      dark ? "bg-white text-[#071E54]" : "bg-[#0A3395] text-white"
                    }`}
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
              Not a Fit If
            </h3>
            <ul className={`m-0 p-0 list-none border-t ${hairline}`}>
              {notAFitIf.map((item) => (
                <li
                  key={item}
                  className={`flex items-center gap-4 py-5 md:py-8 border-b ${hairline} text-[1.0625rem] md:text-[1.25rem] leading-[1.2] tracking-[-0.02em] uppercase ${
                    dark ? "text-[#93C5FD]" : "text-[#475E88]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`w-6 h-6 shrink-0 grid place-items-center text-xs border ${hairline}`}
                  >
                    ×
                  </span>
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

export function LiveLeftFaqSection({
  id,
  eyebrow,
  statement,
  ctaLabel,
  ctaHref,
  items,
  largeAnswers = false,
  dark = false,
}: {
  id: string;
  eyebrow?: string;
  statement: string;
  ctaLabel?: string;
  ctaHref?: string;
  items: FaqItem[];
  largeAnswers?: boolean;
  dark?: boolean;
}) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const hairline = dark ? "border-white/20" : "border-[#C5D4EB]";

  return (
    <section
      id={id}
      className={`${dark ? "bg-[#071E54] text-white" : "bg-white text-[#071B47]"} py-12 md:py-[72px]`}
    >
      <div className="ca-inner grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-4 flex flex-col items-start gap-6">
          {eyebrow && (
            <p className={`ca-eyebrow m-0 ${dark ? "text-[#93C5FD]" : "text-[#475E88]"}`}>
              {eyebrow}
            </p>
          )}
          <h2 className="text-[1.875rem] md:text-[2.5rem] leading-[1.1] tracking-[-0.03em] m-0">
            {statement}
          </h2>
          {ctaLabel && ctaHref && (
            <PillButton href={ctaHref} variant={dark ? "light" : "dark"} size="sm">
              {ctaLabel}
            </PillButton>
          )}
        </div>

        <div className="lg:col-span-8">
          <div className={`border-t ${hairline}`}>
            {items.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.question} className={`border-b ${hairline}`}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    className={`w-full min-h-[56px] flex items-center justify-between gap-6 py-6 md:py-8 text-left uppercase text-[1.0625rem] md:text-[1.25rem] leading-[1.2] tracking-[-0.02em] cursor-pointer transition-opacity hover:opacity-75 ${
                      dark ? "text-[#E2ECFF]" : "text-[#2C426B]"
                    }`}
                  >
                    <span>{item.question}</span>
                    <span aria-hidden="true" className="relative w-5 h-5 shrink-0 flex items-center justify-center">
                      <span className="w-4 h-[1.5px] bg-current block" />
                      <span
                        className={`absolute w-[1.5px] h-4 bg-current transition-transform duration-200 ${
                          isOpen ? "rotate-90 opacity-0" : "rotate-0 opacity-100"
                        }`}
                      />
                    </span>
                  </button>
                  {isOpen && (
                    <div
                      className={`pb-8 max-w-[802px] ${
                        largeAnswers
                          ? "text-[1.375rem] md:text-[2rem] leading-[1.3] tracking-[-0.03em]"
                          : "text-[1.125rem] leading-[1.4] tracking-[-0.02em]"
                      } ${dark ? "text-[#F0F6FF]" : "text-[#172B54]"}`}
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function LiveServicesMatrixSection({
  eyebrow = "Our Services",
}: {
  eyebrow?: string;
}) {
  return (
    <section className="bg-white text-[#071B47] py-12 md:py-[72px]">
      <div className="ca-inner">
        <p className="ca-eyebrow text-[#0A3395] mb-6">{eyebrow}</p>
        <div className="border-b border-[#D8E2F0]">
          {LIVE_SERVICES_LIST.map((svc) => (
            <div
              key={svc.index}
              className="grid grid-cols-[auto_1fr] md:grid-cols-[56px_minmax(0,1fr)_minmax(0,1fr)] gap-4 md:gap-x-10 md:gap-y-6 items-start py-8 border-t border-[#D8E2F0]"
            >
              <div className="text-[2.25rem] leading-none text-[#0A3395]/75" aria-hidden="true">
                {svc.index}
              </div>
              <h2 className="ca-heading-3 text-[#071B47] m-0">{svc.title}</h2>
              <div className="col-span-2 md:col-span-1 flex flex-col items-start gap-6">
                <p className="text-[1rem] leading-[1.5] text-[#1E335C] m-0">{svc.description}</p>
                <PillButton href={svc.href} variant="outline" size="sm">
                  Learn More
                </PillButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
