"use client";

import React, { useState } from "react";
import type { FaqItem } from "@/content/types";
import { buildFaqJsonLd } from "@/lib/seo";

interface FaqAccordionProps {
  items: FaqItem[];
  heading?: string;
  eyebrow?: string;
  includeSchema?: boolean;
  dark?: boolean;
  id?: string;
}

export function FaqAccordion({
  items,
  heading = "Frequently asked questions",
  eyebrow = "Direct answers",
  includeSchema = true,
  dark = false,
  id,
}: FaqAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const borderClass = dark ? "border-white/15" : "border-[#D8E2F0]";
  const mutedText = dark ? "text-white/65" : "text-[#475E88]";
  const bodyText = dark ? "text-[#F0F6FF]" : "text-[#1E335C]";

  return (
    <section
      id={id}
      className={`py-16 md:py-24 ${dark ? "bg-[#071E54] text-[#FFFFFF]" : "bg-white text-[#071B47]"}`}
    >
      {includeSchema && items.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(buildFaqJsonLd(items)),
          }}
        />
      )}
      <div className="ca-inner">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <p className={`ca-eyebrow ${mutedText}`}>{eyebrow}</p>
            <h2 className="ca-heading-2 mt-3">{heading}</h2>
          </div>

          <div className="lg:col-span-8">
            <div className={`border-t ${borderClass}`}>
              {items.map((item, idx) => {
                const isOpen = openIndex === idx;
                const panelId = `faq-panel-${id ?? "list"}-${idx}`;
                const buttonId = `faq-btn-${id ?? "list"}-${idx}`;

                return (
                  <div key={item.question} className={`border-b ${borderClass}`}>
                    <h3 className="m-0">
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenIndex(isOpen ? null : idx)}
                        className="w-full min-h-[56px] py-6 md:py-7 flex items-center justify-between gap-6 text-left text-[1.125rem] md:text-[1.5rem] leading-snug tracking-[-0.02em] font-normal cursor-pointer transition-opacity hover:opacity-75"
                      >
                        <span>{item.question}</span>
                        <span
                          aria-hidden="true"
                          className="relative w-5 h-5 shrink-0 flex items-center justify-center"
                        >
                          <span className="w-4 h-[1.5px] bg-current block" />
                          <span
                            className={`absolute w-[1.5px] h-4 bg-current transition-transform duration-200 ${
                              isOpen ? "rotate-90 scale-y-0" : "rotate-0 scale-y-100"
                            }`}
                          />
                        </span>
                      </button>
                    </h3>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className={`grid transition-[grid-template-rows] duration-200 ease-out ${
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className={`pb-7 max-w-[78ch] text-[1.0625rem] leading-relaxed ${bodyText}`}>
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
