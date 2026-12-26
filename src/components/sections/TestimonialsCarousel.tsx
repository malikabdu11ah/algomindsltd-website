"use client";

import React, { useState } from "react";
import { LIVE_REVIEWS_FULL, type LiveReviewCard } from "@/content/live-media";

const HOME_TWO_TESTIMONIALS = LIVE_REVIEWS_FULL.filter(
  (r) => r.id === "bodybio" || r.id === "bsd-haus"
);

export function TestimonialsCarousel({
  eyebrow = "What our clients say",
  slides = HOME_TWO_TESTIMONIALS,
}: {
  eyebrow?: string;
  slides?: LiveReviewCard[];
}) {
  const [index, setIndex] = useState(0);
  const current = slides[index] ?? slides[0];

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <section className="bg-gradient-to-br from-[#071E54] via-[#092878] to-[#0A3395] text-white py-14 md:py-20">
      <div className="ca-inner grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-6 md:gap-10 items-start">
        <p className="ca-eyebrow text-[#93C5FD] md:pt-1.5 m-0">{eyebrow}</p>

        <div className="min-w-0">
          <article className="flex flex-col gap-10">
            <blockquote className="text-[1.625rem] sm:text-[2.25rem] md:text-[3rem] leading-[1.25] tracking-[-0.03em] text-[#BFDBFE] md:indent-[8vw] m-0">
              {current.leadPrefix}
              {current.highlights.map((part, idx) =>
                part.bold ? (
                  <strong key={idx} className="font-normal text-white">
                    {part.text}
                  </strong>
                ) : (
                  <React.Fragment key={idx}>{part.text}</React.Fragment>
                )
              )}
            </blockquote>

            <div className="flex flex-wrap items-center justify-between gap-4 md:gap-6">
              {current.years ? (
                <span className="inline-flex items-center gap-1.5 text-[1.25rem] leading-[1.1] tracking-[-0.02em] whitespace-nowrap">
                  <span className="inline-flex items-center justify-center px-1 min-w-[30px] bg-white text-[#071E54] uppercase">
                    {current.years}
                  </span>{" "}
                  years partnered
                </span>
              ) : (
                <span />
              )}

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={current.logo}
                alt={`${current.client} brand logo`}
                width={current.logoWidth}
                height={current.logoHeight}
                className="w-auto h-auto max-h-[clamp(48px,6vw,72px)] max-w-[clamp(120px,18vw,200px)] object-contain"
              />
            </div>
          </article>

          {/* Hairline Controls Footer with Dots + Arrows */}
          <div className="mt-10 pt-4 border-t border-white/20 flex items-center justify-between">
            <div className="flex items-center flex-wrap" role="tablist" aria-label="Testimonials navigation">
              {slides.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === index}
                  aria-label={`Show testimonial from ${item.client}`}
                  onClick={() => setIndex(idx)}
                  className="relative w-9 h-11 p-0 border-0 bg-transparent cursor-pointer flex items-center justify-center"
                >
                  <span
                    className={`w-[10px] h-[10px] rounded-full transition-colors ${
                      idx === index ? "bg-white" : "bg-white/30 hover:bg-white/60"
                    }`}
                  />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous testimonial"
                className="w-11 h-11 grid place-items-center p-2 rounded-full text-white hover:opacity-70 transition-opacity cursor-pointer"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M18.3666 12.0003H5.63871M12.0027 5.63633L5.63871 12.0003L12.0027 18.3643"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next testimonial"
                className="w-11 h-11 grid place-items-center p-2 rounded-full text-white hover:opacity-70 transition-opacity cursor-pointer"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M5.63677 11.9997H18.3647M12.0007 18.3637L18.3647 11.9997L12.0007 5.63574"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
