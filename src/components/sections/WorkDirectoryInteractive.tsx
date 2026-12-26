"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { CaseStudyItem, VerticalHubItem } from "@/content/types";
import { DeviceStage } from "@/components/ui/DeviceStage";

interface WorkDirectoryInteractiveProps {
  cases: CaseStudyItem[];
  verticals: VerticalHubItem[];
}

export function WorkDirectoryInteractive({ cases, verticals }: WorkDirectoryInteractiveProps) {
  const [selectedVertical, setSelectedVertical] = useState<string>("All");
  const [hoveredSlug, setHoveredSlug] = useState<string>(cases[0]?.slug ?? "");

  const categories = ["All", ...Array.from(new Set(cases.map((c) => c.vertical)))];
  const filteredCases =
    selectedVertical === "All"
      ? cases
      : cases.filter((c) => c.vertical === selectedVertical);

  const activePreview = cases.find((c) => c.slug === hoveredSlug) ?? filteredCases[0] ?? cases[0];

  return (
    <div className="space-y-16">
      {/* 5 Industry Vertical Hubs Strip */}
      <div>
        <p className="ca-eyebrow text-[#0A3395] mb-4">Industry Vertical Hubs</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {verticals.map((v) => (
            <Link
              key={v.slug}
              href={v.route}
              className="group p-5 rounded-2xl bg-[#EDF3FC] border border-[#D8E2F0] hover:border-[#0A3395] transition-colors flex flex-col justify-between gap-4"
            >
              <div>
                <p className="font-mono-tech text-[11px] uppercase text-[#0A3395]">{v.shortLabel}</p>
                <h2 className="text-base font-medium text-[#071B47] mt-1">{v.title}</h2>
              </div>
              <span className="font-mono-tech text-xs text-[#33486E] group-hover:text-[#071B47]">
                Explore Hub ↗
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Vertical Filter Tabs */}
      <div className="space-y-8">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter portfolio by industry">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={selectedVertical === cat}
              onClick={() => setSelectedVertical(cat)}
              className={`min-h-[42px] px-4 rounded-full border text-sm font-medium cursor-pointer transition-colors ${
                selectedVertical === cat
                  ? "bg-[#071E54] text-white border-[#071E54]"
                  : "bg-white text-[#071B47] border-[#C5D4EB] hover:border-[#0A3395]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Interactive Split: Keyword Hover Row Ledger + Pinned Preview Frame */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 divide-y divide-[#D8E2F0] border-t border-b border-[#D8E2F0]">
            {filteredCases.map((item) => {
              const isHovered = activePreview?.slug === item.slug;
              return (
                <Link
                  key={item.slug}
                  href={item.route}
                  onMouseEnter={() => setHoveredSlug(item.slug)}
                  onFocus={() => setHoveredSlug(item.slug)}
                  className="group py-5 flex items-center justify-between gap-4 hover:bg-[#EDF3FC] px-3 -mx-3 rounded-xl transition-colors"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    {/* Mobile thumbnail fallback */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={`${item.client} case study thumbnail`}
                      loading="eager"
                      decoding="sync"
                      className="w-16 h-12 rounded-lg object-cover border border-[#D8E2F0] lg:hidden shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`text-xl md:text-2xl font-medium tracking-[-0.02em] ${
                            isHovered ? "text-[#0A3395]" : "text-[#071B47]"
                          }`}
                        >
                          {item.client}
                        </span>
                        {item.tenureBadge && (
                          <span className="px-2 py-0.5 rounded bg-[#071E54] text-white font-mono-tech text-[11px]">
                            {item.tenureBadge}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-[#405780] truncate mt-0.5">{item.headline}</p>
                    </div>
                  </div>
                  <div className="shrink-0 flex items-center gap-3">
                    <span className="hidden sm:inline font-mono-tech text-xs text-[#516891]">
                      {item.vertical}
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-lg transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      ↗
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Sticky Hover Image Reveal Preview (Desktop/Laptop) */}
          {activePreview && (
            <aside className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
              <div className="rounded-3xl border border-[#D8E2F0] bg-white overflow-hidden shadow-xl">
                {activePreview.desktopImage &&
                activePreview.mobileImage &&
                !activePreview.hoverImage ? (
                  <DeviceStage
                    client={activePreview.client}
                    liveUrlLabel={activePreview.liveUrlLabel}
                    desktopImage={activePreview.desktopImage}
                    mobileImage={activePreview.mobileImage}
                    tint={activePreview.tint ?? "#1F4F48"}
                    eager
                    className="aspect-[16/11] w-full"
                  />
                ) : (
                  <div className="aspect-[16/11] bg-[#0C276B] overflow-hidden relative group">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={activePreview.image}
                      alt={`${activePreview.client} full storefront view`}
                      className="w-full h-full object-cover transition-opacity duration-300"
                    />
                    {activePreview.hoverImage && (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={activePreview.hoverImage}
                        alt={`${activePreview.client} in-room installation preview`}
                        className="w-full h-full object-cover absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />
                    )}
                  </div>
                )}
                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <p className="ca-eyebrow text-[#0A3395]">{activePreview.vertical}</p>
                    <span className="font-mono-tech text-xs text-[#516891]">
                      {activePreview.liveUrlLabel}
                    </span>
                  </div>
                  <h3 className="ca-heading-3 text-[#071B47]">{activePreview.client}</h3>
                  <p className="text-sm text-[#2C426B] leading-relaxed">{activePreview.summary}</p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {activePreview.deliverables.slice(0, 4).map((d) => (
                      <span
                        key={d}
                        className="px-2.5 py-1 rounded-full bg-[#EDF3FC] text-[11px] font-mono-tech text-[#1E335C]"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          )}
        </div>
      </div>
    </div>
  );
}
