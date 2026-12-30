"use client";

import React from "react";
import Link from "next/link";
import { HERO_COLLAGE_CARDS } from "@/content/site";
import { StoreUrlReviewer } from "@/components/interactive/StoreUrlReviewer";
import { AlgoMindsSquadOrb } from "@/components/sections/AlgoMindsSquadOrb";
import { Reveal } from "@/components/ui/Reveal";

const HEADLINE_LINES = ["Shopify Agency London.", "Your growth partner."];

export function HomeHero() {
  return (
    <>
      {/* Live `.ca-brands-section` Hero (`#EBF2FF -> #FFFFFF`) */}
      <section className="bg-gradient-to-b from-[#EBF2FF] via-[#F7FAFF] to-white text-[#071B47] pt-10 pb-8 md:pt-20 md:pb-10">
        <div className="flex flex-col gap-10 md:gap-16">
          {/* Live `.ca-hero__top.ca-hero__top--entry` */}
          <div className="ca-inner grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_448px] gap-8 md:gap-x-10 md:gap-y-9 items-end">
            <div className="min-w-0">
              <h1 className="ca-heading-1 text-[#071B47]" aria-label={HEADLINE_LINES.join(" ")}>
                {HEADLINE_LINES.map((line, i) => (
                  <span key={line} aria-hidden="true" className="ca-line-mask">
                    <span className="ca-line" style={{ animationDelay: `${i * 80}ms` }}>
                      {line}
                    </span>
                  </span>
                ))}
              </h1>
            </div>

            <div className="flex flex-col gap-6 w-full md:w-[448px]">
              <p className="text-[1rem] leading-[1.5] tracking-[-0.02em] text-[#1E335C]">
                AlgoMinds is a UK software and Shopify agency building custom Shopify Plus
                storefronts, CRO programs, and AI-enabled commerce systems for ambitious brands.
              </p>
            </div>

            <div className="md:col-span-2 w-full">
              <StoreUrlReviewer />
            </div>
          </div>

          {/* Live `.ca-brands` Continuous Square-Corner Varied-Aspect Marquee */}
          <div className="ca-brands" aria-label="Featured Shopify Plus client launches">
            <div className="ca-brands__wrapper">
              {[0, 1].map((loopIdx) => (
                <div key={loopIdx} aria-hidden={loopIdx === 1 || undefined} className="ca-brands__row">
                  {HERO_COLLAGE_CARDS.map((card) => {
                    const cardInner = (
                      <div className="ca-brand-card__media">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={card.image}
                          alt={loopIdx === 1 ? "" : `${card.client} Shopify agency showcase — ${card.tag}`}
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
                        {cardInner}
                      </Link>
                    ) : (
                      <div key={`${loopIdx}-${card.client}`} className="ca-brand-card">
                        {cardInner}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Live `.ca-feature-section` 2-Up Feature Highlights (`#EDF3FC`) */}
      <section className="bg-[#EDF3FC] text-[#071B47] py-12 md:py-[72px] border-y border-[#D8E2F0]">
        <div className="ca-inner">
          <Reveal className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-4 md:gap-10 items-start mb-10 md:mb-16">
            <p className="ca-eyebrow text-[#0A3395] md:pt-2">
              Shopify Agency &amp; Custom Software Engineering
            </p>
            <h2 className="ca-heading-2 text-[#071B47] md:indent-[8vw]">
              Built for high-converting stores and measurable revenue scale. Every design, sprint,
              and migration is engineered to turn traffic into customers.
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Card 1: Builds & Migrations */}
            <Reveal>
              <Link
                href="/products/shopify-websites"
                className="group flex flex-col gap-6 text-inherit no-underline"
              >
                <div className="relative block aspect-[11/10] bg-[#071E54] overflow-hidden">
                  <video
                    src="/videos/portfolio-loop.mp4"
                    poster="/images/live/work/portfolio-loop-poster.jpg"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                    aria-hidden="true"
                    tabIndex={-1}
                    className="w-full h-full object-cover"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute right-3 bottom-3 md:right-8 md:bottom-8 w-10 h-10 md:w-[72px] md:h-[72px] rounded-full bg-[#EDF3FC] text-[#071B47] flex items-center justify-center md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100 transition-opacity duration-300"
                  >
                    <span className="w-[42%] h-[42%] ca-btn-arrow-mask" />
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  <p className="ca-eyebrow text-[#0A3395]">Builds &amp; Migrations</p>
                  <h3 className="ca-heading-3 text-[#071B47]">
                    Shopify Website Design &amp; Development
                  </h3>
                  <p className="text-[1rem] leading-[1.5] text-[#1E335C]">
                    Whether you need a fast, strategic Shopify launch or a fully custom tailored
                    shopping experience.
                  </p>
                </div>
              </Link>
            </Reveal>

            {/* Card 2: Fractional Shopify Website Teams */}
            <Reveal delay={0.08}>
              <Link
                href="/products/shopify-fractional-teams"
                className="group flex flex-col gap-6 text-inherit no-underline"
              >
                <div className="relative block aspect-[11/10] bg-[#071E54] overflow-hidden">
                  <AlgoMindsSquadOrb />
                  <span
                    aria-hidden="true"
                    className="absolute right-3 bottom-3 md:right-8 md:bottom-8 w-10 h-10 md:w-[72px] md:h-[72px] rounded-full bg-[#EDF3FC] text-[#071B47] flex items-center justify-center md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100 transition-opacity duration-300"
                  >
                    <span className="w-[42%] h-[42%] ca-btn-arrow-mask" />
                  </span>
                </div>
                <div className="flex flex-col gap-3">
                  <p className="ca-eyebrow text-[#0A3395]">Grow Your Team With Top Talent Fast</p>
                  <h3 className="ca-heading-3 text-[#071B47]">Fractional Shopify Website Teams</h3>
                  <p className="text-[1rem] leading-[1.5] text-[#1E335C]">
                    Our dedicated senior team provides strategy, design, and development to own
                    your Shopify store end-to-end.
                  </p>
                </div>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
