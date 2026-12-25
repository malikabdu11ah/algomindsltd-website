"use client";

import React, { useState } from "react";
import { PillButton } from "@/components/ui/PillButton";

const MIGRATION_PLATFORMS = [
  {
    id: "woocommerce",
    label: "WooCommerce",
    headline: "Escape plugin sprawl and MySQL slowdowns without sacrificing WordPress equity.",
    bullets: [
      "Complete mapping of products, variations, custom ACF fields & customer accounts",
      "Strict 1:1 301 redirect map preserving organic rankings (proven on 600+ SKU Nature's Answer)",
      "Modern OS 2.0 theme architecture with native Shopify Checkout speed",
    ],
  },
  {
    id: "bigcommerce",
    label: "BigCommerce",
    headline: "Upgrade multi-option rules & rigid Stencil templates into flexible Horizon modular blocks.",
    bullets: [
      "Automated customer password-reset messaging & historical order import",
      "Clean replacement of legacy modifier rules using Shopify Options & Functions",
      "Zero downtime DNS cutover with staging ERP reconciliation",
    ],
  },
  {
    id: "magento",
    label: "Magento / Adobe Commerce",
    headline: "Eliminate emergency security patches & hosting overhead with Shopify Plus velocity.",
    bullets: [
      "Consolidate B2B customer groups into native Shopify Plus Companies & Catalogs",
      "Sync NetSuite, Dynamics 365 F&O, or SAP inventory queues via Trigger.dev middleware",
      "Reclaim engineering time lost maintaining servers and ship CRO weekly instead",
    ],
  },
  {
    id: "squarespace",
    label: "Squarespace",
    headline: "Graduate from rigid brochure templates into scalable subscriptions, apps, and B2B.",
    bullets: [
      "Preserve editorial look-and-feel without layout compromise",
      "Cleanly import product catalogs, blog posts, and 301 redirect paths",
      "Unlock Shopify Plus wholesale, Klaviyo segmentation, and A/B test velocity",
    ],
  },
] as const;

export function ServiceInteractiveExtras({ slug }: { slug: string }) {
  const [platformTab, setPlatformTab] = useState<(typeof MIGRATION_PLATFORMS)[number]["id"]>(
    "woocommerce"
  );
  const [croUrl, setCroUrl] = useState("");
  const [croEmail, setCroEmail] = useState("");
  const [croSubmitted, setCroSubmitted] = useState(false);

  if (slug === "shopify-migration") {
    const activePlatform =
      MIGRATION_PLATFORMS.find((p) => p.id === platformTab) ?? MIGRATION_PLATFORMS[0];
    return (
      <section className="bg-[#EDF3FC] text-[#071B47] py-16 md:py-20 border-t border-[#D8E2F0]/80">
        <div className="ca-inner space-y-8">
          <div className="max-w-3xl">
            <p className="ca-eyebrow text-[#0A3395]">Platform Playbooks</p>
            <h2 className="ca-heading-2 mt-2">Choose your current platform</h2>
          </div>

          <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Migration platforms">
            {MIGRATION_PLATFORMS.map((p) => (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={p.id === platformTab}
                onClick={() => setPlatformTab(p.id)}
                className={`min-h-[44px] px-5 rounded-full border font-medium text-sm cursor-pointer transition-colors ${
                  p.id === platformTab
                    ? "bg-[#071E54] text-white border-[#071E54]"
                    : "bg-white text-[#071B47] border-[#C5D4EB] hover:border-[#0A3395]"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="p-7 md:p-10 rounded-3xl bg-white border border-[#D8E2F0] space-y-5">
            <h3 className="ca-heading-3 text-[#071B47]">{activePlatform.headline}</h3>
            <ul className="space-y-3 text-base text-[#1E335C]">
              {activePlatform.bullets.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="font-mono-tech text-[#0A3395] font-bold">✓</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    );
  }

  if (slug === "shopify-cro-agency") {
    return (
      <section className="bg-[#071E54] text-white py-16 md:py-20">
        <div className="ca-inner grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <p className="ca-eyebrow text-[#93C5FD]">Complimentary Diagnostic Offer</p>
            <h2 className="ca-heading-2 text-white">Request your Free First A/B Test Blueprint</h2>
            <p className="text-[#EAF1FF] leading-relaxed">
              We audit your highest-traffic landing and product flow, identify checkout or buy-box
              friction, and hand you a ready-to-run wireframe specification with expected CVR &amp;
              AOV impact—no obligation.
            </p>
          </div>
          <div className="lg:col-span-6">
            {croSubmitted ? (
              <div
                role="status"
                className="p-6 rounded-2xl bg-[#0C276B] border border-[#7DE8C7]/50 space-y-3"
              >
                <p className="font-mono-tech text-xs uppercase text-[#7DE8C7]">
                  Blueprint Request Confirmed
                </p>
                <p className="text-lg font-medium text-white">
                  We are auditing {croUrl} for {croEmail}.
                </p>
                <p className="text-sm text-[#E2ECFF]">
                  A senior CRO lead will send your mocked first A/B test spec within 48 business
                  hours.
                </p>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (croUrl && croEmail) setCroSubmitted(true);
                }}
                className="p-6 md:p-8 rounded-3xl bg-[#0C276B] border border-white/15 space-y-4"
              >
                <div>
                  <label htmlFor="cro-store-url" className="block text-sm text-[#F0F6FF] mb-1.5">
                    Store URL *
                  </label>
                  <input
                    id="cro-store-url"
                    type="text"
                    required
                    value={croUrl}
                    onChange={(e) => setCroUrl(e.target.value)}
                    placeholder="https://yourstore.com"
                    className="w-full min-h-[44px] px-4 rounded-xl bg-[#04143D]/55 border border-white/25 text-white text-sm outline-none focus:border-[#3B82F6]"
                  />
                </div>
                <div>
                  <label htmlFor="cro-work-email" className="block text-sm text-[#F0F6FF] mb-1.5">
                    Work Email *
                  </label>
                  <input
                    id="cro-work-email"
                    type="email"
                    required
                    value={croEmail}
                    onChange={(e) => setCroEmail(e.target.value)}
                    placeholder="you@yourbrand.com"
                    className="w-full min-h-[44px] px-4 rounded-xl bg-[#04143D]/55 border border-white/25 text-white text-sm outline-none focus:border-[#3B82F6]"
                  />
                </div>
                <PillButton type="submit" variant="vermilion" className="w-full">
                  Get Free First A/B Test Blueprint
                </PillButton>
              </form>
            )}
          </div>
        </div>
      </section>
    );
  }

  return null;
}
