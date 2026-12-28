import React from "react";
import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildPageMetadata } from "@/lib/seo";
import { getSeoForRoute } from "@/lib/seo-meta";
import {
  CAMPUS_CHAPTER_CITIES,
  CAMPUS_FAQS,
  CAMPUS_JOURNEY_STEPS,
  CAMPUS_MENTORS,
  CAMPUS_OUTCOMES,
  CAMPUS_RESPONSIBILITIES,
  CAMPUS_SCALE_CARDS,
} from "@/content/partners";
import { PillButton } from "@/components/ui/PillButton";
import {
  CampusChapterMapGraphic,
  CampusHeroVisual,
} from "@/components/sections/PartnerVisuals";
import { PartnerFaqAccordionBand } from "@/components/sections/PartnerTrackSections";
import { CampusAmbassadorForm } from "@/components/interactive/CampusAmbassadorForm";

export const metadata: Metadata = buildPageMetadata({
  ...getSeoForRoute("/campus-ambassador"),
  path: "/campus-ambassador",
});

function ResponsibilityIcon({ kind }: { kind: string }) {
  if (kind === "hackathons") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M8 9L4 12L8 15M16 9L20 12L16 15M13.5 7L10.5 17"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (kind === "tours") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M3 21H21M5 21V7L13 3V21M19 21V11L13 7"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (kind === "community") {
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M17 21V19C17 16.7909 15.2091 15 13 15H5C2.79086 15 1 16.7909 1 19V21M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11ZM23 21V19C22.9986 17.1771 21.765 15.5857 20 15.13M16 3.13C17.7699 3.58317 19.0078 5.17799 19.0078 7.005C19.0078 8.83201 17.7699 10.4268 16 10.88"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function CampusAmbassadorPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Campus Ambassador Program", path: "/campus-ambassador" },
            ])
          ),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildFaqJsonLd(CAMPUS_FAQS)),
        }}
      />

      {/* 1. Conspire Executive Dark Hero */}
      <section className="bg-[#071E54] text-white pt-10 pb-14 md:pt-16 md:pb-20 border-b border-white/15">
        <div className="ca-inner space-y-12 md:space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-6">
              <p className="ca-eyebrow text-[#93C5FD] m-0">AlgoMinds Campus Network</p>
              <h1 className="ca-heading-1 text-white m-0">
                Campus Ambassador Program. Built for Future Builders.
              </h1>
            </div>

            <div className="lg:col-span-5 flex flex-col items-start gap-6">
              <p className="text-[1.0625rem] leading-[1.5] text-[#E2ECFF] m-0">
                A student network connecting universities across Pakistan and UK partner hubs
                directly with AlgoMinds engineers and UI/UX leads—closing the gap between campus
                theory and production shipping.
              </p>
              <div className="flex flex-wrap gap-3">
                <PillButton href="#apply" variant="light" size="sm">
                  Become an Ambassador
                </PillButton>
                <PillButton href="#chapters" variant="outline" size="sm">
                  See where we operate
                </PillButton>
              </div>
            </div>
          </div>

          <CampusHeroVisual />
        </div>
      </section>

      {/* 2. The Program (Conspire Asymmetric Split + Sharp Photo) */}
      <section className="bg-white text-[#071B47] py-14 md:py-24 border-b border-[#D8E2F0]">
        <div className="ca-inner space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <p className="ca-eyebrow text-[#06349A] lg:col-span-4 lg:pt-2 m-0">The program</p>
            <h2 className="lg:col-span-8 text-[2rem] md:text-[3rem] leading-[1.1] tracking-[-0.03em] md:indent-[1.78em] text-[#071B47] m-0">
              Why we built the AlgoMinds Campus Network
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5 border-t border-[#C5D4EB] pt-6">
              <p className="text-[1.0625rem] leading-relaxed text-[#1E335C] m-0">
                We launched the AlgoMinds Campus Ambassador Program to bridge what students study in
                university labs with how real Shopify Plus, React, AI, and design systems ship for
                global commerce brands. Ambassadors host technical workshops, open direct studio
                sessions, and give classmates access to senior engineering mentorship regardless of
                who they know.
              </p>
              <p className="text-[1.0625rem] leading-relaxed text-[#1E335C] m-0">
                Anchored by our engineering studio in Sector F-7 Markaz, Islamabad and our UK hub in
                Sevenoaks, England, each ambassador cohort turns campus interest into real shipped
                code and portfolio work.
              </p>
            </div>

            <div className="lg:col-span-6 aspect-[16/10] overflow-hidden border border-[#C5D4EB] bg-[#EDF3FC]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/live/all/Screenshot_2026-01-06_at_3.09.50_PM.png"
                alt="AlgoMinds campus and design engineering studio showcase environment"
                className="w-full h-full object-cover block"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Program Scope (Dark Conspire Hairline 5-Column Strip) */}
      <section className="bg-[#071E54] text-white py-14 md:py-24">
        <div className="ca-inner space-y-12 md:space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <p className="ca-eyebrow text-[#93C5FD] lg:col-span-4 lg:pt-2 m-0">Program scope</p>
            <div className="lg:col-span-8 space-y-3">
              <h2 className="text-[2rem] md:text-[3rem] leading-[1.1] tracking-[-0.03em] md:indent-[1.78em] text-white m-0">
                AlgoMinds Campus, by structure
              </h2>
              <p className="text-[1.0625rem] text-[#DBEAFE] max-w-[56ch] m-0">
                Built around focused semester milestones that fit alongside university coursework.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-b border-white/20 divide-y lg:divide-y-0 lg:divide-x divide-white/20">
            {CAMPUS_SCALE_CARDS.map((card) => (
              <div
                key={card.label}
                className="py-8 lg:px-6 first:lg:pl-0 last:lg:pr-0 space-y-3"
              >
                <p className="text-[2.25rem] md:text-[2.75rem] leading-none tracking-[-0.03em] font-normal text-white tabular-nums m-0">
                  {card.value}
                </p>
                <p className="text-xs font-mono-tech uppercase tracking-[0.04em] leading-relaxed text-[#93C5FD] m-0">
                  {card.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Nationwide Reach / Chapters (Map Left + Conspire Hairline University Directory Right) */}
      <section
        id="chapters"
        className="bg-[#EDF3FC] text-[#071B47] py-14 md:py-24 border-b border-[#D8E2F0]"
      >
        <div className="ca-inner space-y-12 md:space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <p className="ca-eyebrow text-[#06349A] lg:col-span-4 lg:pt-2 m-0">Campus reach</p>
            <div className="lg:col-span-8 space-y-3">
              <h2 className="text-[2rem] md:text-[3rem] leading-[1.1] tracking-[-0.03em] md:indent-[1.78em] text-[#071B47] m-0">
                University chapters we welcome
              </h2>
              <p className="text-[1.0625rem] text-[#1E335C] m-0">
                Open across computer science, engineering, and design campuses in Pakistan and UK
                partner student societies.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <CampusChapterMapGraphic />
            </div>

            <div className="lg:col-span-7 border-t border-b border-[#C5D4EB] divide-y divide-[#C5D4EB] bg-white px-6 md:px-8">
              {CAMPUS_CHAPTER_CITIES.map((chapter) =>
                chapter.accordion ? (
                  <details key={chapter.city} className="py-5 group">
                    <summary className="list-none flex flex-wrap items-center justify-between gap-3 cursor-pointer">
                      <div>
                        <span className="text-[1.25rem] font-normal tracking-[-0.02em] text-[#071B47]">
                          {chapter.city}
                        </span>
                        <span className="ml-3 text-xs font-mono-tech uppercase text-[#06349A]">
                          {chapter.region}
                        </span>
                      </div>
                      <span className="text-sm text-[#475E88]">
                        {chapter.universities.slice(0, 3).join(", ")} +{" "}
                        {chapter.universities.length - 3} more ▾
                      </span>
                    </summary>
                    <div className="pt-4 flex flex-wrap gap-2">
                      {chapter.universities.map((uni) => (
                        <span
                          key={uni}
                          className="px-3 py-1 rounded-full bg-[#EDF3FC] border border-[#C5D4EB] text-xs text-[#071B47]"
                        >
                          {uni}
                        </span>
                      ))}
                    </div>
                  </details>
                ) : (
                  <div
                    key={chapter.city}
                    className="py-5 flex flex-wrap items-center justify-between gap-3"
                  >
                    <div>
                      <span className="text-[1.125rem] font-normal tracking-[-0.02em] text-[#071B47]">
                        {chapter.city}
                      </span>
                      <span className="ml-3 text-xs font-mono-tech uppercase text-[#475E88]">
                        {chapter.region}
                      </span>
                    </div>
                    <span className="text-sm text-[#1E335C] text-right">
                      {chapter.universities.join(", ")}
                    </span>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 5. The Journey (Conspire 4-Column Hairline Divider Grid) */}
      <section className="bg-white text-[#071B47] py-14 md:py-24 border-b border-[#D8E2F0]">
        <div className="ca-inner space-y-12 md:space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <p className="ca-eyebrow text-[#06349A] lg:col-span-4 lg:pt-2 m-0">The journey</p>
            <h2 className="lg:col-span-8 text-[2rem] md:text-[3rem] leading-[1.1] tracking-[-0.03em] md:indent-[1.78em] text-[#071B47] m-0">
              From campus application to studio mentorship
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-b border-[#C5D4EB] divide-y lg:divide-y-0 lg:divide-x divide-[#C5D4EB]">
            {CAMPUS_JOURNEY_STEPS.map((step) => (
              <div
                key={step.tag}
                className="py-8 lg:px-7 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between gap-8"
              >
                <span className="inline-block w-fit px-3 py-1 bg-[#06349A] text-white font-mono-tech text-xs font-medium uppercase">
                  {step.tag}
                </span>
                <div className="space-y-2">
                  <h3 className="text-[1.375rem] font-normal tracking-[-0.025em] text-[#071B47] m-0">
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

      {/* 6. Campus Spotlight (Conspire Feature Split) */}
      <section className="bg-[#EDF3FC] text-[#071B47] py-14 md:py-24 border-b border-[#D8E2F0]">
        <div className="ca-inner grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="ca-eyebrow text-[#06349A] m-0">Inside the studio</p>
            <h2 className="ca-heading-2 text-[#071B47] m-0">AlgoMinds, in practice</h2>
            <p className="text-[1.0625rem] leading-relaxed text-[#1E335C] m-0">
              Instead of abstract slide decks, student ambassadors inspect live Shopify Plus builds,
              conversion experiments, and custom TypeScript &amp; Liquid engineering patterns
              shipped by our squads.
            </p>
            <div className="pt-1">
              <PillButton href="#apply" variant="dark" size="sm">
                Apply for upcoming cohort
              </PillButton>
            </div>
          </div>

          <div className="lg:col-span-7 aspect-[16/10] overflow-hidden border border-[#C5D4EB] bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/live/all/ca-apps-brand-hero-window.jpg"
              alt="AlgoMinds campus workshop and product engineering session workspace"
              className="w-full h-full object-cover block"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* 7. What an Ambassador Actually Does (Hairline Grid with #06349A Square Badges) */}
      <section className="bg-white text-[#071B47] py-14 md:py-24 border-b border-[#D8E2F0]">
        <div className="ca-inner space-y-12 md:space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <p className="ca-eyebrow text-[#06349A] lg:col-span-4 lg:pt-2 m-0">The role</p>
            <div className="lg:col-span-8 space-y-3">
              <h2 className="text-[2rem] md:text-[3rem] leading-[1.1] tracking-[-0.03em] md:indent-[1.78em] text-[#071B47] m-0">
                What an AlgoMinds Ambassador actually does
              </h2>
              <p className="text-[1.0625rem] text-[#1E335C] m-0">
                No vague leadership language. This is what the role involves week to week.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-b border-[#C5D4EB] divide-y lg:divide-y-0 lg:divide-x divide-[#C5D4EB]">
            {CAMPUS_RESPONSIBILITIES.map((card) => (
              <div key={card.key} className="py-8 lg:px-6 first:lg:pl-0 last:lg:pr-0 space-y-5">
                <span className="inline-flex items-center justify-center w-11 h-11 bg-[#06349A] text-white">
                  <ResponsibilityIcon kind={card.key} />
                </span>
                <div className="space-y-2">
                  <h3 className="text-[1.375rem] font-normal tracking-[-0.025em] text-[#071B47] m-0">
                    {card.title}
                  </h3>
                  <p className="text-[0.95rem] leading-relaxed text-[#1E335C] m-0">
                    {card.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Team & Mentors Desks (Conspire Hairline 4-Column) */}
      <section className="bg-[#EDF3FC] text-[#071B47] py-14 md:py-24 border-b border-[#D8E2F0]">
        <div className="ca-inner space-y-12 md:space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <p className="ca-eyebrow text-[#06349A] lg:col-span-4 lg:pt-2 m-0">
              The people behind it
            </p>
            <div className="lg:col-span-8 space-y-3">
              <h2 className="text-[2rem] md:text-[3rem] leading-[1.1] tracking-[-0.03em] md:indent-[1.78em] text-[#071B47] m-0">
                Studio leadership &amp; mentorship
              </h2>
              <p className="text-[1.0625rem] text-[#1E335C] m-0">
                Every chapter connects directly with senior AlgoMinds practitioners—never an
                automated inbox.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-b border-[#C5D4EB] divide-y lg:divide-y-0 lg:divide-x divide-[#C5D4EB]">
            {CAMPUS_MENTORS.map((mentor) => (
              <div
                key={mentor.name}
                className="py-8 lg:px-6 first:lg:pl-0 last:lg:pr-0 flex flex-col justify-between gap-6"
              >
                <div className="space-y-2.5">
                  <span className="inline-block px-2.5 py-1 bg-[#06349A] text-white font-mono-tech text-[0.6875rem] uppercase">
                    {mentor.desk}
                  </span>
                  <h3 className="text-[1.375rem] font-normal tracking-[-0.025em] text-[#071B47] m-0">
                    {mentor.name}
                  </h3>
                  <p className="text-sm font-medium text-[#06349A] m-0">{mentor.role}</p>
                </div>
                <p className="text-sm leading-relaxed text-[#1E335C] m-0">{mentor.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Ambassador Outcomes (Conspire Top-Ruled Editorial Columns) */}
      <section className="bg-white text-[#071B47] py-14 md:py-24 border-b border-[#D8E2F0]">
        <div className="ca-inner space-y-12 md:space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <p className="ca-eyebrow text-[#06349A] lg:col-span-4 lg:pt-2 m-0">Student outcomes</p>
            <h2 className="lg:col-span-8 text-[2rem] md:text-[3rem] leading-[1.1] tracking-[-0.03em] md:indent-[1.78em] text-[#071B47] m-0">
              What ambassadors take forward
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-[#C5D4EB] divide-y md:divide-y-0 md:divide-x divide-[#C5D4EB]">
            {CAMPUS_OUTCOMES.map((item) => (
              <div
                key={item.title}
                className="py-8 md:px-8 first:md:pl-0 last:md:pr-0 space-y-3"
              >
                {item.eyebrow && (
                  <p className="ca-eyebrow text-xs text-[#06349A] m-0">{item.eyebrow}</p>
                )}
                <h3 className="text-[1.5rem] font-normal tracking-[-0.025em] text-[#071B47] m-0">
                  {item.title}
                </h3>
                <p className="text-[0.95rem] leading-relaxed text-[#1E335C] m-0">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Campus FAQ Accordions */}
      <PartnerFaqAccordionBand
        heading="Questions students ask"
        items={CAMPUS_FAQS}
        surface="muted"
      />

      {/* 11. Campus Ambassador 9-Field Application Form */}
      <CampusAmbassadorForm />
    </>
  );
}
