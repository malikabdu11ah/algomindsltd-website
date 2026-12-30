import React from "react";

export function AlgoMindsSealBadge({ label }: { label: string }) {
  return (
    <div className="inline-flex items-center gap-3 px-4 py-2 bg-[#06349A] border border-white/25">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/brand/algominds-official-wordmark.png"
        alt={`AlgoMinds ${label} badge wordmark`}
        width={112}
        height={24}
        loading="lazy"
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
    <div className="border border-white/20 bg-[#04143D]">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-white/15 bg-[#06349A]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/brand/algominds-official-wordmark.png"
          alt="AlgoMinds Partner Ecosystem portal header mark"
          width={112}
          height={24}
          className="h-4 w-auto object-contain block"
        />
        <span className="text-xs font-mono-tech uppercase tracking-[0.06em] text-[#DBEAFE]">
          Global Partner Ecosystem · UK + Islamabad
        </span>
      </div>

      <div className="grid grid-cols-12">
        <div className="col-span-12 sm:col-span-7 aspect-[16/11] overflow-hidden border-b sm:border-b-0 sm:border-r border-white/15">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/live/all/Screenshot_2026-01-06_at_3.09.50_PM.png"
            alt="AlgoMinds white label Shopify partner program studio showcase"
            width={1120}
            height={770}
            className="w-full h-full object-cover block"
          />
        </div>
        <div className="col-span-12 sm:col-span-5 divide-y divide-white/15 flex flex-col justify-between">
          {[
            { tag: "01 · SELL", name: "Reseller Partner", metric: "Territory margin" },
            { tag: "02 · DELIVER", name: "White-Label Pods", metric: "Your NDA & repos" },
            { tag: "03 · REFER", name: "Referral Partner", metric: "Closed-deal share" },
            { tag: "04 · APPS", name: "Shopify Affiliate", metric: "Recurring SaaS" },
          ].map((track) => (
            <div
              key={track.tag}
              className="px-4 py-3.5 flex items-center justify-between gap-2 flex-1"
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
      <div className="border border-white/20 bg-[#04143D]">
        <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-white/15 bg-[#06349A]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/brand/algominds-official-wordmark.png"
            alt="AlgoMinds Reseller Partner track header wordmark"
            width={108}
            height={22}
            className="h-4 w-auto object-contain block"
          />
          <span className="text-xs font-mono-tech uppercase tracking-[0.06em] text-[#DBEAFE]">
            Reseller · 12-Mo Registration
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-12">
          <div className="sm:col-span-7 aspect-[16/11] overflow-hidden border-b sm:border-b-0 sm:border-r border-white/15">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/live/all/ca-apps-brand-hero-window.jpg"
              alt="AlgoMinds reseller partner program software delivery workspace"
              width={1120}
              height={770}
              className="w-full h-full object-cover block"
            />
          </div>
          <div className="sm:col-span-5 divide-y divide-white/15 flex flex-col">
            {[
              { step: "Your Market", val: "Hold Client Contract" },
              { step: "Deal Lock", val: "12-Month Protection" },
              { step: "AlgoMinds Delivery", val: "Pre-Sales + Full Build" },
            ].map((row) => (
              <div key={row.step} className="px-4 py-4 flex-1 flex flex-col justify-center">
                <p className="text-[0.65rem] font-mono-tech uppercase text-[#93C5FD] m-0">
                  {row.step}
                </p>
                <p className="text-sm font-medium text-white m-0 mt-1">{row.val}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (track === "white-label") {
    return (
      <div className="border border-white/20 bg-[#04143D]">
        <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-white/15 bg-[#06349A]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/brand/algominds-official-wordmark.png"
            alt="AlgoMinds White-Label Delivery track header wordmark"
            width={108}
            height={22}
            className="h-4 w-auto object-contain block"
          />
          <span className="text-xs font-mono-tech uppercase tracking-[0.06em] text-[#DBEAFE]">
            White-Label · 100% Invisible
          </span>
        </div>
        <div className="grid grid-cols-12">
          <div className="col-span-12 sm:col-span-7 aspect-[16/10] overflow-hidden border-b sm:border-b-0 sm:border-r border-white/15">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/live/all/ZIA-Homepage-Full_6f8cf8a3-03ff-449c-a1de-c2955bdf4a55.jpg"
              alt="White label Shopify development theme engineered cleanly under NDA"
              width={1120}
              height={700}
              className="w-full h-full object-cover object-top block"
            />
          </div>
          <div className="col-span-12 sm:col-span-5 divide-y divide-white/15 flex flex-col">
            {["Your Mutual NDA", "Your Slack & GitHub", "Zero Brand Marks", "Exit-Clean Handover"].map(
              (item) => (
                <div
                  key={item}
                  className="px-4 py-3 flex items-center gap-2.5 text-sm text-white flex-1"
                >
                  <span className="text-[#93C5FD] font-bold" aria-hidden="true">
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
      <div className="border border-white/20 bg-[#04143D]">
        <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-white/15 bg-[#06349A]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/brand/algominds-official-wordmark.png"
            alt="AlgoMinds Referral Partner track header wordmark"
            width={108}
            height={22}
            className="h-4 w-auto object-contain block"
          />
          <span className="text-xs font-mono-tech uppercase tracking-[0.06em] text-[#DBEAFE]">
            Referral Track · Zero Quotas
          </span>
        </div>
        <div className="grid grid-cols-3 divide-x divide-white/15">
          {[
            { num: "01", label: "Introduce Brand", sub: "Warm email or Slack" },
            { num: "02", label: "12-Mo Lock", sub: "Protected attribution" },
            { num: "03", label: "Earn Fee", sub: "Closed + expansion" },
          ].map((node) => (
            <div key={node.num} className="p-5 flex flex-col justify-between min-h-[168px]">
              <span className="font-mono-tech text-xs text-[#93C5FD]">{node.num}</span>
              <div>
                <p className="text-base font-medium text-white m-0">{node.label}</p>
                <p className="text-xs text-[#DBEAFE]/80 m-0 mt-1">{node.sub}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-white/15 px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#E2ECFF]">
          <span>No certification exam · No exclusivity · No selling obligation</span>
          <span className="font-mono-tech text-[#93C5FD]">USD / GBP / PKR Payouts</span>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-white/20 bg-[#04143D]">
      <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-white/15 bg-[#06349A]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/brand/algominds-official-wordmark.png"
          alt="AlgoMinds Shopify Affiliate header wordmark"
          width={108}
          height={22}
          className="h-4 w-auto object-contain block"
        />
        <span className="text-xs font-mono-tech uppercase tracking-[0.06em] text-[#DBEAFE]">
          Shopify App Affiliate · Recurring
        </span>
      </div>
      <div className="grid grid-cols-12">
        <div className="col-span-12 sm:col-span-7 aspect-[16/10] bg-white overflow-hidden border-b sm:border-b-0 sm:border-r border-white/15">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/partners/b2b-onboarding-preview.png"
            alt="Shopify affiliate partner recurring B2B app commission showcase"
            width={1120}
            height={700}
            className="w-full h-full object-cover object-top block"
          />
        </div>
        <div className="col-span-12 sm:col-span-5 divide-y divide-white/15 flex flex-col">
          {[
            { name: "B2B Onboarding", price: "$29–$79/mo" },
            { name: "Wishlist Planner", price: "$29–$99/mo" },
            { name: "Draft Invoices", price: "$29–$79/mo" },
            { name: "Bonde Bundles", price: "Growth Engine" },
          ].map((app) => (
            <div
              key={app.name}
              className="px-4 py-3 flex items-center justify-between gap-2 text-xs text-white flex-1"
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
    <div className="border border-white/20 bg-[#04143D]">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-white/15 bg-[#06349A]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/brand/algominds-official-wordmark.png"
          alt="AlgoMinds Campus Ambassador Pakistan header logo"
          width={112}
          height={24}
          className="h-4 w-auto object-contain block"
        />
        <span className="text-xs font-mono-tech uppercase tracking-[0.06em] text-[#DBEAFE]">
          Campus Network · PK &amp; UK Universities
        </span>
      </div>

      <div className="grid grid-cols-12">
        <div className="col-span-12 sm:col-span-7 aspect-[16/11] overflow-hidden border-b sm:border-b-0 sm:border-r border-white/15 bg-[#041238]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/live/work/portfolio-loop-poster.jpg"
            alt="Campus ambassador program Pakistan university workshop and developer showcase"
            width={1120}
            height={770}
            className="w-full h-full object-cover block"
          />
        </div>
        <div className="col-span-12 sm:col-span-5 divide-y divide-white/15 flex flex-col">
          {[
            { label: "TRACK 01", title: "Shopify & React", sub: "Engineering labs" },
            { label: "TRACK 02", title: "Product & UI/UX", sub: "Live Figma critiques" },
            { label: "TRACK 03", title: "Campus Chapters", sub: "Hackathons & talks" },
            { label: "OUTCOME", title: "Hiring Pipeline", sub: "Internship track" },
          ].map((item) => (
            <div key={item.label} className="px-4 py-3 flex-1 flex flex-col justify-center">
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
    { city: "Islamabad HQ", x: 185, y: 118 },
    { city: "Lahore", x: 215, y: 168 },
    { city: "Peshawar", x: 132, y: 108 },
    { city: "Faisalabad", x: 182, y: 192 },
    { city: "Multan", x: 158, y: 238 },
    { city: "Quetta", x: 78, y: 255 },
    { city: "Karachi", x: 110, y: 356 },
    { city: "UK Outreach", x: 352, y: 92 },
  ];

  return (
    <div className="bg-[#071E54] text-white border border-[#06349A]">
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-[#06349A] border-b border-white/15">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/brand/algominds-official-wordmark.png"
          alt="AlgoMinds Pakistan and UK campus map badge"
          width={108}
          height={22}
          loading="lazy"
          className="h-4 w-auto object-contain block"
        />
        <span className="text-xs font-mono-tech uppercase tracking-[0.06em] text-[#DBEAFE]">
          11 Regions Mapped
        </span>
      </div>

      <div className="p-5 bg-[#041238]">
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
          <rect x="0" y="0" width="430" height="410" fill="#041238" />
          <circle cx="185" cy="118" r="110" fill="url(#hubGlow)" />
          <path
            d="M145 48 L212 42 L238 82 L222 135 L246 178 L218 238 L168 292 L152 364 L96 374 L58 310 L42 246 L94 212 L106 146 L112 94 Z"
            fill="#0A3395"
            fillOpacity="0.28"
            stroke="#3B82F6"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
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
                <circle cx={h.x} cy={h.y} r={isHq ? 12 : 7} fill="#06349A" fillOpacity="0.45" />
                <circle cx={h.x} cy={h.y} r={isHq ? 5 : 3.5} fill={isHq ? "#FFFFFF" : "#93C5FD"} />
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

      <p className="px-5 py-4 border-t border-white/15 text-xs text-[#DBEAFE]/80 m-0 leading-relaxed">
        Coordinated directly from AlgoMinds Islamabad (2nd &amp; 3rd Floor, Emirates Tower, F-7
        Markaz) alongside UK leadership in Sevenoaks, England.
      </p>
    </div>
  );
}
