"use client";

import React, { useState } from "react";
import { HOMEPAGE_FAQ_GROUPS, HOMEPAGE_FAQS } from "@/content/site";
import { buildFaqJsonLd } from "@/lib/seo";

export function HomeFaqSection() {
  const [activeGroupIdx, setActiveGroupIdx] = useState(0);
  const [openQuestionIdx, setOpenQuestionIdx] = useState<number | null>(0);
  const activeGroup = HOMEPAGE_FAQ_GROUPS[activeGroupIdx];

  const handleSelectGroup = (idx: number) => {
    setActiveGroupIdx(idx);
    setOpenQuestionIdx(0);
  };

  return (
    <section id="home-faq" className="bg-white text-[#071B47] py-12 md:py-[72px]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildFaqJsonLd(HOMEPAGE_FAQS)),
        }}
      />

      <div className="ca-inner">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1fr)_auto] items-start gap-6 md:gap-10 mb-10 md:mb-[72px]">
          <h2 className="ca-heading-2 max-w-[920px] md:indent-[8vw] m-0">
            Get answers to common questions about Algominds Shopify Plus development, migration,
            and CRO services
          </h2>
          <p className="ca-eyebrow text-[#0A3395] md:justify-self-end md:pt-2 md:text-right order-first md:order-none">
            Frequently asked questions
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,448px)_minmax(0,802px)] gap-8 md:gap-x-[140px] md:gap-y-10 items-start">
          {/* Category Switcher Tabs */}
          <div
            role="tablist"
            aria-label="FAQ categories"
            className="flex md:flex-col items-stretch gap-2 md:gap-6 overflow-x-auto md:overflow-visible pb-2 md:pb-0"
          >
            {HOMEPAGE_FAQ_GROUPS.map((group, idx) => {
              const isActive = idx === activeGroupIdx;
              return (
                <button
                  key={group.label}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectGroup(idx)}
                  className={`shrink-0 md:shrink text-left cursor-pointer transition-all rounded-full md:rounded-none min-h-[44px] px-4 py-2.5 md:px-0 md:py-0 md:pb-6 border md:border-0 md:border-b text-[1rem] md:text-[1.125rem] tracking-[-0.02em] ${
                    isActive
                      ? "bg-[#0A3395] text-white border-[#0A3395] md:bg-transparent md:text-[#0A3395] md:font-semibold md:border-[#0A3395] md:pl-6"
                      : "bg-transparent text-[#516891] border-[#D8E2F0] hover:text-[#071B47]"
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>

          {/* Active Category Panel */}
          <div role="tabpanel" aria-label={activeGroup.label}>
            {activeGroup.items.map((item, qIdx) => {
              const isOpen = openQuestionIdx === qIdx;
              return (
                <div key={item.question} className="border-b border-[#D8E2F0]">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenQuestionIdx(isOpen ? null : qIdx)}
                    className="w-full min-h-[52px] flex items-center justify-between gap-6 py-4 cursor-pointer text-left text-[1rem] uppercase tracking-[0.02em] text-[#071B47] hover:opacity-75 transition-opacity"
                  >
                    <span className="min-w-0">{item.question}</span>
                    <span
                      aria-hidden="true"
                      className="relative shrink-0 w-5 h-5 flex items-center justify-center"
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
                    <div className="pb-6 max-w-[802px] text-[1.25rem] md:text-[1.625rem] leading-[1.4] tracking-[-0.02em] text-[#1E335C] whitespace-pre-line">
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
