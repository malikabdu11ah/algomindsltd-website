import React from "react";

function AlgoMindsSealBadge({ label }: { label: string }) {
  return (
    <div className="inline-flex items-center gap-3 px-3.5 py-2 rounded-full bg-[#06349A] border border-white/25 shadow-lg">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/brand/algominds-official-wordmark.png"
        alt="AlgoMinds white lowercase italic wordmark"
        width={112}
        height={24}
        className="h-4 w-auto object-contain block"
      />
      <span className="h-3.5 w-[1px] bg-white/30" aria-hidden="true" />
      <span className="text-[0.6875rem] font-mono-tech uppercase tracking-[0.06em] text-[#DBEAFE]">
        {label}
      </span>
    </div>
  );
}

export function PartnerOverviewHeroVisual() {
  return (
    <div className="relative rounded-2xl border border-white/15 bg-gradient-to-br from-[#06349A]/85 via-[#071E54] to-[#041238] p-6 md:p-8 shadow-2xl overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -right-20 -top-20 w-72 h-72 rounded-full bg-[#2563EB]/25 blur-3xl pointer-events-none"
      />
      <div className="relative flex flex-wrap items-center justify-between gap-3 mb-6">
        <AlgoMindsSealBadge label="Global Partner Ecosystem" />
        <span className="text-xs font-mono-tech text-[#93C5FD]">UK + Islamabad</span>
      </div>

      {/* Photo-first store showcase frame paired with 4 live tracks */}
      <div className="relative grid grid-cols-12 gap-4 items-stretch">
        <div className="col-span-12 sm:col-span-7 rounded-xl overflow-hidden border border-white/15 bg-[#041238] aspect-[16/11]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/live/all/Screenshot_2026-01-06_at_3.09.50_PM.png"
            alt="AlgoMinds enterprise commerce design and architecture studio showcase"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="col-span-12 sm:col-span-5 flex flex-col justify-between gap-3">
          {[
            { tag: "01 · SELL", name: "Reseller Partner", metric: "Territory margin" },
            { tag: "02 · DELIVER", name: "White-Label Pods", metric: "Your NDA & repos" },
            { tag: "03 · REFER", name: "Referral Partner", metric: "Closed-deal share" },
            { tag: "04 · APPS", name: "Shopify Affiliate", metric: "Recurring SaaS" },
          ].map((track) => (
            <div
              key={track.tag}
              className="rounded-xl border border-white/15 bg-white/[0.06] px-4 py-3 flex items-center justify-between gap-2"
            >
              <div>
                <p className="text-[0.65rem] font-mono-tech uppercase tracking-[0.08em] text-[#93C5FD] m-0">
                  {track.tag}
                </p>
                <p className="text-sm font-medium text-white m-0 mt-0.5">{track.name}</p>
              </div>
              <span className="text-[0.6875rem] font-mono-tech text-[#DBEAFE] whitespace-nowrap">
                {track.metric}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function PartnerTrackHeroVisual({
  track,
}: {
  track: "reseller" | "white-label" | "referral" | "shopify-affiliate";
}) {
  if (track === "reseller") {
    return (
      <div className="relative rounded-2xl border border-white/15 bg-gradient-to-br from-[#06349A]/85 via-[#071E54] to-[#041238] p-6 md:p-8 shadow-2xl overflow-hidden space-y-5">
        <div className="flex items-center justify-between gap-3">
          <AlgoMindsSealBadge label="Reseller Agreement" />
          <span className="px-2.5 py-1 rounded-full bg-white/10 text-xs font-mono-tech text-[#DBEAFE]">
            12-Mo Registration
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
          <div className="rounded-xl overflow-hidden border border-white/15 aspect-[16/11]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/live/all/ca-apps-brand-hero-window.jpg"
              alt="AlgoMinds commercial partner workspace showcase"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="space-y-3">
            {[
              { step: "Your Market", val: "Hold Client Contract" },
              { step: "Deal Lock", val: "12-Month Protection" },
              { step: "AlgoMinds Delivery", val: "Pre-Sales + Full Build" },
            ].map((row) => (
              <div
                key={row.step}
                className="rounded-xl border border-white/15 bg-white/[0.07] px-4 py-3"
              >
                <p className="text-[0.65rem] font-mono-tech uppercase text-[#93C5FD] m-0">
                  {row.step}
                </p>
                <p className="text-sm font-medium text-white m-0 mt-0.5">{row.val}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (track === "white-label") {
    return (
      <div className="relative rounded-2xl border border-white/15 bg-gradient-to-br from-[#06349A]/85 via-[#071E54] to-[#041238] p-6 md:p-8 shadow-2xl overflow-hidden space-y-5">
        <div className="flex items-center justify-between gap-3">
          <AlgoMindsSealBadge label="White-Label Studio Pod" />
          <span className="px-2.5 py-1 rounded-full bg-white/10 text-xs font-mono-tech text-[#DBEAFE]">
            100% Invisible
          </span>
        </div>
        <div className="grid grid-cols-12 gap-4 items-center">
          <div className="col-span-12 sm:col-span-7 rounded-xl overflow-hidden border border-white/15 aspect-[16/10]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/live/all/ZIA-Homepage-Full_6f8cf8a3-03ff-449c-a1de-c2955bdf4a55.jpg"
              alt="Shopify Plus custom theme delivered cleanly under agency white-label NDA"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <div className="col-span-12 sm:col-span-5 space-y-2.5">
            {["Your Mutual NDA", "Your Slack & GitHub", "Zero Brand Marks", "Exit-Clean Handover"].map(
              (item) => (
                <div
                  key={item}
                  className="rounded-lg border border-white/15 bg-white/[0.06] px-3.5 py-2.5 flex items-center gap-2.5 text-sm text-white"
                >
                  <span className="text-[#93C5FD]" aria-hidden="true">
                    ✓
                  </span>
                  <span>{item}</span>
                </div>
              )
            )}
          </div>
        </div>
      </div>
    );
  }

  if (track === "referral") {
    return (
      <div className="relative rounded-2xl border border-white/15 bg-gradient-to-br from-[#06349A]/85 via-[#071E54] to-[#041238] p-6 md:p-8 shadow-2xl overflow-hidden space-y-5">
        <div className="flex items-center justify-between gap-3">
          <AlgoMindsSealBadge label="Referral Partner Track" />
          <span className="px-2.5 py-1 rounded-full bg-white/10 text-xs font-mono-tech text-[#DBEAFE]">
            Zero Quotas
          </span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[
            { num: "01", label: "Introduce Brand", sub: "Warm email or Slack" },
            { num: "02", label: "12-Mo Lock", sub: "Protected attribution" },
            { num: "03", label: "Earn Fee", sub: "Closed + expansion" },
          ].map((node) => (
            <div
              key={node.num}
              className="rounded-xl border border-white/15 bg-white/[0.07] p-4 flex flex-col justify-between min-h-[126px]"
            >
              <span className="font-mono-tech text-xs text-[#93C5FD]">{node.num}</span>
              <div>
                <p className="text-base font-medium text-white m-0">{node.label}</p>
                <p className="text-xs text-[#DBEAFE]/80 m-0 mt-1">{node.sub}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="rounded-xl border border-white/15 bg-[#041238]/70 p-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#E2ECFF]">
          <span>No certification exam · No exclusivity · No selling obligation</span>
          <span className="font-mono-tech text-[#93C5FD]">USD / GBP / PKR Payouts</span>
        </div>
      </div>
    );
  }

  // shopify-affiliate
  return (
    <div className="relative rounded-2xl border border-white/15 bg-gradient-to-br from-[#06349A]/85 via-[#071E54] to-[#041238] p-6 md:p-8 shadow-2xl overflow-hidden space-y-5">
      <div className="flex items-center justify-between gap-3">
        <AlgoMindsSealBadge label="Shopify App Affiliate" />
        <span className="px-2.5 py-1 rounded-full bg-white/10 text-xs font-mono-tech text-[#DBEAFE]">
          Recurring Share
        </span>
      </div>
      <div className="grid grid-cols-12 gap-4 items-center">
        <div className="col-span-12 sm:col-span-7 rounded-xl overflow-hidden border border-white/15 aspect-[16/10] bg-white">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/partners/b2b-onboarding-preview.png"
            alt="AlgoMinds B2B Onboarding & Wholesale Shopify app interface showcase"
            className="w-full h-full object-cover object-top"
          />
        </div>
        <div className="col-span-12 sm:col-span-5 grid grid-cols-1 gap-2.5">
          {[
            { name: "B2B Onboarding", price: "$29–$79/mo" },
            { name: "Wishlist Planner", price: "$29–$99/mo" },
            { name: "Draft Invoices", price: "$29–$79/mo" },
            { name: "Bonde Bundles", price: "Growth Engine" },
          ].map((app) => (
            <div
              key={app.name}
              className="rounded-lg border border-white/15 bg-white/[0.06] px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs text-white"
            >
              <span className="font-medium">{app.name}</span>
              <span className="font-mono-tech text-[#93C5FD]">{app.price}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CampusHeroVisual() {
  return (
    <div className="relative rounded-2xl border border-white/15 bg-gradient-to-br from-[#06349A]/90 via-[#071E54] to-[#041238] p-6 md:p-8 shadow-2xl overflow-hidden space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <AlgoMindsSealBadge label="Campus Ambassador Network" />
        <span className="px-2.5 py-1 rounded-full bg-white/10 text-xs font-mono-tech text-[#DBEAFE]">
          PK + UK Universities
        </span>
      </div>

      <div className="grid grid-cols-12 gap-4 items-stretch">
        <div className="col-span-12 sm:col-span-7 rounded-xl overflow-hidden border border-white/15 aspect-[16/11] bg-[#041238]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/live/all/portfolio-loop-poster.jpg"
            alt="Student developer and UI/UX storefront engineering showcase built with AlgoMinds"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="col-span-12 sm:col-span-5 flex flex-col justify-between gap-3">
          {[
            { label: "TRACK 01", title: "Shopify & React", sub: "Hands-on engineering labs" },
            { label: "TRACK 02", title: "Product & UI/UX", sub: "Live Figma critiques" },
            { label: "TRACK 03", title: "Campus Chapters", sub: "Hackathons & tech talks" },
            { label: "OUTCOME", title: "Hiring Pipeline", sub: "Studio internship track" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5"
            >
              <p className="text-[0.625rem] font-mono-tech uppercase tracking-[0.08em] text-[#93C5FD] m-0">
                {item.label}
              </p>
              <p className="text-sm font-medium text-white m-0">{item.title}</p>
              <p className="text-xs text-[#DBEAFE]/75 m-0">{item.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CampusChapterMapGraphic() {
  const hubs = [
    { city: "Islamabad HQ", x: 185, y: 118, tag: "Emirates Tower · F-7 Markaz" },
    { city: "Lahore", x: 215, y: 168, tag: "Punjab University Chapter Hub" },
    { city: "Peshawar", x: 132, y: 108, tag: "KPK Campus Network" },
    { city: "Faisalabad", x: 182, y: 192, tag: "Central Punjab Chapter" },
    { city: "Multan", x: 158, y: 238, tag: "South Punjab Chapter" },
    { city: "Quetta", x: 78, y: 255, tag: "Balochistan Outreach" },
    { city: "Karachi", x: 110, y: 356, tag: "Sindh Chapter Hub" },
    { city: "UK Outreach", x: 352, y: 92, tag: "London & Sevenoaks Student Links" },
  ];

  return (
    <div className="rounded-2xl bg-[#071E54] text-white p-6 md:p-8 border border-[#0A3395]/20 shadow-lg space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <AlgoMindsSealBadge label="Active Chapter Grid" />
        <span className="text-xs font-mono-tech text-[#93C5FD]">11 Regions Mapped</span>
      </div>

      <div className="rounded-xl bg-[#041238] border border-white/10 p-4">
        <svg
          viewBox="0 0 430 410"
          className="w-full h-auto"
          role="img"
          aria-label="AlgoMinds university campus network across Pakistan cities and UK outreach hubs"
        >
          <defs>
            <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#041238" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Subtle stylized regional mesh */}
          <rect x="0" y="0" width="430" height="410" rx="14" fill="#041238" />
          <circle cx="185" cy="118" r="110" fill="url(#hubGlow)" />

          {/* Clean silhouette outline of Pakistan + bridge line to UK studio */}
          <path
            d="M145 48 L212 42 L238 82 L222 135 L246 178 L218 238 L168 292 L152 364 L96 374 L58 310 L42 246 L94 212 L106 146 L112 94 Z"
            fill="#0A3395"
            fillOpacity="0.28"
            stroke="#3B82F6"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />

          {/* Connection lines from Islamabad HQ */}
          {hubs
            .filter((h) => h.city !== "Islamabad HQ")
            .map((h) => (
              <line
                key={h.city}
                x1="185"
                y1="118"
                x2={h.x}
                y2={h.y}
                stroke="#60A5FA"
                strokeOpacity="0.4"
                strokeDasharray={h.city === "UK Outreach" ? "4 4" : undefined}
                strokeWidth="1.25"
              />
            ))}

          {hubs.map((h) => {
            const isHq = h.city === "Islamabad HQ" || h.city === "UK Outreach";
            return (
              <g key={h.city}>
                <circle
                  cx={h.x}
                  cy={h.y}
                  r={isHq ? 12 : 7}
                  fill="#06349A"
                  fillOpacity="0.45"
                />
                <circle
                  cx={h.x}
                  cy={h.y}
                  r={isHq ? 5 : 3.5}
                  fill={isHq ? "#FFFFFF" : "#93C5FD"}
                />
                <text
                  x={h.x + (h.x > 300 ? -8 : 10)}
                  y={h.y + 4}
                  textAnchor={h.x > 300 ? "end" : "start"}
                  fill="#FFFFFF"
                  fontSize={isHq ? "11.5" : "10.5"}
                  fontWeight={isHq ? "700" : "500"}
                  fontFamily="system-ui, sans-serif"
                >
                  {h.city}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <p className="text-xs text-[#DBEAFE]/80 m-0 leading-relaxed">
        Coordinated directly from AlgoMinds Islamabad (2nd &amp; 3rd Floor, Emirates Tower, F-7
        Markaz) alongside UK leadership in Sevenoaks, England.
      </p>
    </div>
  );
}
