"use client";

import React, { useEffect, useRef, useState } from "react";
import { PillButton } from "@/components/ui/PillButton";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

interface LiveWorkRow {
  slug: string;
  name: string;
  route: string;
  years?: string;
  defaultImage: string;
  defaultAlt: string;
  revealType: "video" | "scroll-image";
  revealMedia: string;
  revealPoster?: string;
  services: string[];
}

const LIVE_FEATURED_WORK: LiveWorkRow[] = [
  {
    slug: "zia-tile",
    name: "Zia Tile",
    route: "/blogs/work/zia-tile",
    years: "+6",
    defaultImage: "/images/live/marquee/zia-tile-bg.jpg",
    defaultAlt: "Zia Tile architectural tile photography and Shopify Plus storefront showcase",
    revealType: "video",
    revealMedia: "/videos/zia-tile-reveal.mp4",
    revealPoster: "/images/live/work/zia-tile-reveal-poster.jpg",
    services: [
      "Website design & development",
      "Checkout-critical software",
      "Arrival estimates",
      "LTL freight",
      "Warehouse pickup",
      "Trade program",
      "ADA & privacy compliance",
      "Attribution setup",
    ],
  },
  {
    slug: "cousins-maine-lobster",
    name: "Cousins Maine Lobster",
    route: "/blogs/work/cousins-maine-lobster",
    years: "+6",
    defaultImage: "/images/live/marquee/cml-bg.jpg",
    defaultAlt: "Cousins Maine Lobster nationwide food franchise Shopify Plus showcase",
    revealType: "video",
    revealMedia: "/videos/cml-reveal.mp4",
    revealPoster: "/images/live/work/cml-reveal-poster.jpg",
    services: [
      "Website design & development",
      "Franchise portal build & management",
      "Ordering & compliance systems",
      "Training systems",
      "Franchise events tooling",
      "DTC store build",
    ],
  },
  {
    slug: "natures-answer",
    name: "Nature's Answer",
    route: "/blogs/work/natures-answer-woocommerce-migration-to-shopify-plus-website",
    defaultImage: "/images/live/marquee/natures-answer-bg.jpg",
    defaultAlt: "Nature's Answer botanical supplements Shopify Plus storefront showcase",
    revealType: "video",
    revealMedia: "/videos/natures-answer-reveal.mp4",
    revealPoster: "/images/live/work/natures-answer-reveal-poster.jpg",
    services: [
      "Shopify migration",
      "Website design & development",
      "Shopify B2B wholesale app",
      "B2B onboarding system",
      "Large catalog migration",
      "AI quiz",
      "Product recommendations",
      "Site speed optimization",
    ],
  },
  {
    slug: "kinto",
    name: "Kinto",
    route: "/blogs/work/kinto",
    defaultImage: "/images/live/marquee/kinto-bg.jpg",
    defaultAlt: "Kinto Japanese drinkware and minimalist tableware Shopify showcase",
    revealType: "scroll-image",
    revealMedia: "/images/live/work/kinto-site-capture.jpg",
    services: [
      "Shopify theme design",
      "Shopify theme development",
      "Application development",
      "Brand identity",
    ],
  },
  {
    slug: "heavenly-heat-saunas",
    name: "Heavenly Heat Saunas",
    route: "/blogs/work/heavenly-heat-saunas",
    defaultImage: "/images/live/marquee/heavenly-heat-bg.jpg",
    defaultAlt: "Heavenly Heat Saunas outdoor sauna beside a pool, the brand's own photography",
    revealType: "video",
    revealMedia: "/videos/heavenly-heat-reveal.mp4",
    revealPoster: "/images/live/work/heavenly-heat-reveal-poster.jpg",
    services: [
      "Website design & development",
      "Custom Shopify theme",
      "Sauna configurator",
      "Store migration",
    ],
  },
];

export function FeaturedWorkSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const rowRefs = useRef<Array<HTMLDivElement | null>>([]);
  const videoRefs = useRef<Array<HTMLVideoElement | null>>([]);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number((entry.target as HTMLElement).dataset.index);
            if (!Number.isNaN(idx)) setActiveIndex(idx);
          }
        }
      },
      { rootMargin: "-40% 0px -40% 0px" }
    );
    rowRefs.current.forEach((row) => row && observer.observe(row));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    videoRefs.current.forEach((vid, i) => {
      if (!vid) return;
      if (i === activeIndex && !reduced) {
        vid.play().catch(() => {});
      } else {
        vid.pause();
      }
    });
  }, [activeIndex, reduced]);

  return (
    <section
      aria-labelledby="featured-work-eyebrow"
      className="bg-white text-[#071B47] py-12 md:py-[72px]"
    >
      <div className="ca-inner">
        <p id="featured-work-eyebrow" className="ca-eyebrow text-[#0A3395] mb-6">
          100+ completed projects
        </p>

        <div className="border-b border-[#D8E2F0]">
          {LIVE_FEATURED_WORK.map((row, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={row.slug}
                data-index={idx}
                ref={(el) => {
                  rowRefs.current[idx] = el;
                }}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`grid grid-cols-1 md:grid-cols-2 md:grid-rows-[auto_1fr] gap-5 md:gap-x-10 md:gap-y-6 py-10 border-t border-[#D8E2F0] ${
                  isActive ? "ca-work-row-active" : ""
                }`}
              >
                {/* Row Header: Brand Name + optional "+6 years partnered" */}
                <div className="md:col-start-1 md:row-start-1 flex flex-col items-start gap-4">
                  <h3 className="ca-heading-1 text-[#071B47]">{row.name}</h3>
                  {row.years && (
                    <p className="inline-flex items-center gap-1.5 text-[1.25rem] leading-[1.15] tracking-[-0.02em] m-0 whitespace-nowrap">
                      <span className="px-[3px] min-w-[30px] text-center bg-[#0A3395] text-white font-medium">
                        {row.years}
                      </span>{" "}
                      years partnered
                    </p>
                  )}
                </div>

                {/* Right 8:7 Media Layer + Active Reveal Overlay */}
                <div className="md:col-start-2 md:row-span-2 md:row-start-1 relative aspect-[8/7] overflow-hidden bg-[#EDF3FC]">
                  <div className="absolute inset-0 z-[1]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={row.defaultImage}
                      alt={row.defaultAlt}
                      width={800}
                      height={700}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover block"
                    />
                  </div>

                  <div
                    className={`absolute inset-0 z-[2] grid place-items-center transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive ? "opacity-100 scale-100" : "opacity-0 scale-[1.06]"
                    }`}
                  >
                    {row.revealType === "video" ? (
                      <div className="w-[clamp(280px,80%,640px)] h-[80%] overflow-hidden shadow-2xl">
                        <video
                          ref={(el) => {
                            videoRefs.current[idx] = el;
                          }}
                          src={row.revealMedia}
                          poster={row.revealPoster}
                          muted
                          loop
                          playsInline
                          preload="metadata"
                          aria-hidden="true"
                          tabIndex={-1}
                          className="w-full h-full object-contain block pointer-events-none"
                        />
                      </div>
                    ) : (
                      <div className="w-[clamp(200px,54%,420px)] h-[80%] overflow-hidden shadow-2xl">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={row.revealMedia}
                          alt={`${row.name} desktop Shopify storefront design`}
                          width={600}
                          height={750}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover ca-work-scroll-img block"
                        />
                      </div>
                    )}
                  </div>
                </div>

                {/* Bottom Left Services Pills + Learn More Button */}
                <div className="md:col-start-1 md:row-start-2 md:self-end flex flex-col gap-4">
                  <p className="text-[1rem] leading-[1.4] text-[#475E88] m-0">
                    Services included:
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    {row.services.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-[14px] py-3 border border-[#D8E2F0] rounded-full text-[1rem] md:text-[1.125rem] leading-none tracking-[-0.02em]"
                      >
                        {tag}
                      </span>
                    ))}
                    <PillButton href={row.route} variant="dark" size="sm">
                      Learn More
                    </PillButton>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
