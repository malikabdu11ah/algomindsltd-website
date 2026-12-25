"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { getSearchIndex, SERVICES } from "@/content";
import { useSite } from "@/components/providers/SiteProviders";

const ALL_DOCS = getSearchIndex();

export function SearchOverlay() {
  const { searchOpen, setSearchOpen, recentlyViewed } = useSite();
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [searchOpen, setSearchOpen]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      // Default top view highlights Algominds's core priced services & flagship pages
      return SERVICES.map((s) => ({
        id: `svc-${s.slug}`,
        kind: "Service" as const,
        title: s.title,
        subtitle: s.pricingSummary,
        href: s.route,
        priceLabel: s.catalogPriceLabel,
      }));
    }
    const tokens = q.split(/\s+/).filter(Boolean);
    return ALL_DOCS.filter((doc) => {
      const haystack = `${doc.title} ${doc.subtitle} ${doc.kind} ${doc.keywords}`.toLowerCase();
      return tokens.every((tok) => haystack.includes(tok));
    }).slice(0, 12);
  }, [query]);

  if (!searchOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-12 md:pt-20 bg-[#04143D]/70 backdrop-blur-xs"
      onClick={() => setSearchOpen(false)}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Predictive site search"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-3xl rounded-2xl bg-white text-[#071B47] border border-[#D8E2F0] shadow-2xl overflow-hidden"
      >
        <div className="flex items-center gap-3 px-4 md:px-6 py-4 border-b border-[#D8E2F0]">
          <svg
            width="18"
            height="18"
            viewBox="0 0 20 20"
            fill="none"
            aria-hidden="true"
            className="text-[#475E88] shrink-0"
          >
            <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.75" />
            <path
              d="M13.5 13.5L17.5 17.5"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </svg>
          <label htmlFor="predictive-search-input" className="sr-only">
            Search services, case studies, apps, pricing, or articles
          </label>
          <input
            id="predictive-search-input"
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search services (e.g. Migration, Fractional), Zia Tile, or Pricing..."
            className="flex-1 text-[1rem] md:text-[1.125rem] bg-transparent outline-none placeholder:text-[#0A3395]/75 min-h-[44px]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="px-3 py-1.5 rounded-full text-xs font-mono-tech uppercase bg-[#EDF3FC] hover:bg-[#0A3395] hover:text-white transition-colors cursor-pointer min-h-[36px]"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            aria-label="Close search overlay"
            className="w-10 h-10 flex items-center justify-center rounded-full border border-[#D8E2F0] text-sm cursor-pointer hover:bg-[#EDF3FC]"
          >
            ESC
          </button>
        </div>

        <div className="max-h-[68vh] overflow-y-auto p-4 md:p-6 space-y-6">
          {recentlyViewed.length > 0 && !query.trim() && (
            <div>
              <p className="ca-eyebrow text-[#0A3395] mb-2.5">Recently viewed</p>
              <div className="flex flex-wrap gap-2">
                {recentlyViewed.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSearchOpen(false)}
                    className="inline-flex items-center gap-2 min-h-[36px] px-3 py-1 rounded-full bg-[#EDF3FC] border border-[#D8E2F0] text-xs font-medium hover:border-[#0A3395] transition-colors"
                  >
                    <span className="font-mono-tech text-[10px] uppercase text-[#0A3395]">
                      {item.kind}
                    </span>
                    <span className="truncate max-w-[200px]">{item.title}</span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div>
            <p className="ca-eyebrow text-[#0A3395] mb-3">
              {query.trim()
                ? `${results.length} result${results.length === 1 ? "" : "s"} for "${query}"`
                : "Services & Transparent Pricing Catalog"}
            </p>

            {results.length === 0 ? (
              <div className="p-6 rounded-xl bg-[#EDF3FC] text-center">
                <p className="text-[1rem] text-[#2C426B]">
                  No direct match found. Try searching &ldquo;Migration&rdquo;, &ldquo;Tile&rdquo;,
                  &ldquo;Bonde&rdquo;, or talk with a senior strategist.
                </p>
                <div className="mt-4">
                  <Link
                    href="/pages/contact"
                    onClick={() => setSearchOpen(false)}
                    className="inline-flex items-center min-h-[44px] px-5 rounded-full bg-[#0A3395] text-white hover:bg-[#071E54] font-semibold text-sm transition-colors"
                  >
                    Go to Contact & Intake ↗
                  </Link>
                </div>
              </div>
            ) : (
              <ul className="divide-y divide-[#D8E2F0]/80 border-t border-b border-[#D8E2F0]/80">
                {results.map((doc) => (
                  <li key={doc.id}>
                    <Link
                      href={doc.href}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center justify-between gap-4 py-3.5 px-2 -mx-2 rounded-lg hover:bg-[#EDF3FC] transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded-full text-[11px] font-mono-tech uppercase bg-[#EDF3FC] text-[#33486E]">
                            {doc.kind}
                          </span>
                          <span className="font-medium text-[1rem] text-[#071B47] truncate">
                            {doc.title}
                          </span>
                        </div>
                        <p className="text-sm text-[#475E88] truncate mt-1">{doc.subtitle}</p>
                      </div>
                      <div className="shrink-0 flex items-center gap-3">
                        {doc.priceLabel && (
                          <span className="font-mono-tech text-sm font-medium text-[#071B47] tabular-nums">
                            {doc.priceLabel}
                          </span>
                        )}
                        <span aria-hidden="true" className="text-[#0A3395] font-medium">
                          ↗
                        </span>
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
