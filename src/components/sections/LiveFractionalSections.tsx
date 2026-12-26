"use client";

import React from "react";
import { PillButton } from "@/components/ui/PillButton";

const FRACTIONAL_CAPABILITIES = [
  {
    index: "01",
    title: "Strategy and roadmap",
    badge: "In every retainer",
    items: [
      "Senior strategy and a six-month roadmap",
      "One accountable lead",
      "In your Slack and on your standups",
      "Every open item in your client portal",
      "Monthly performance reporting",
    ],
  },
  {
    index: "02",
    title: "Design and development",
    badge: "In every retainer",
    items: [
      "UX and design",
      "Development and releases",
      "Landing pages and launches",
      "Merchandising and collection pages",
      "Third-party app setup and management",
    ],
  },
  {
    index: "03",
    title: "Testing and monitoring",
    badge: "In every retainer",
    items: [
      "AI-powered exploratory testing",
      "Release testing before every release",
      "Manual testing by real people",
      "Store health and uptime monitoring",
      "Theme and app updates",
    ],
  },
  {
    index: "04",
    title: "Conversion",
    items: [
      "A/B testing program",
      "Customer journey and funnel analysis",
      "Checkout and cart",
      "Personalization",
    ],
  },
  {
    index: "05",
    title: "Retention and subscriptions",
    items: [
      "Klaviyo email and SMS",
      "Flows and campaigns",
      "Loyalty programs",
      "Subscription optimization on Recharge or Bonde, our own app",
      "Stock-outs and the cancel flow",
    ],
  },
  {
    index: "06",
    title: "Search and AI discovery",
    items: [
      "Technical SEO",
      "Content structure and schema",
      "AI search visibility",
      "Product discoverability",
    ],
  },
  {
    index: "07",
    title: "Compliance and privacy",
    items: [
      "Accessibility audits and fixes",
      "Scheduled accessibility scans",
      "Privacy audits",
      "Consent and opt-out handling",
    ],
  },
  {
    index: "08",
    title: "Data and tracking",
    items: [
      "Analytics setup and validation",
      "Paid media pixels and conversion events",
      "Attribution with Elevar or Triple Whale",
      "Set up compliantly, monitored continuously",
    ],
  },
  {
    index: "09",
    title: "Custom software and integrations",
    items: [
      "Custom apps we build and maintain",
      "Security audits",
      "NetSuite and ERP integrations",
      "B2B, wholesale and trade programs",
      "More stores and markets",
    ],
  },
  {
    index: "10",
    title: "Paid media",
    badge: "Rolling out",
    items: [
      "Google and Meta campaigns",
      "Reconciled to Shopify revenue",
      "Landing pages from the same team",
    ],
  },
] as const;

export function FractionalCapabilitiesSection() {
  return (
    <section className="bg-white text-[#071B47] py-16 md:py-24 border-t border-[#D8E2F0]/80">
      <div className="ca-inner">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-14 md:mb-20 items-start">
          <div className="lg:col-span-4">
            <h2 className="ca-eyebrow text-[#0A3395] m-0">Grow with confidence</h2>
          </div>
          <div className="lg:col-span-8 space-y-6">
            <p className="ca-statement text-[#071B47] m-0 max-w-[24ch]">
              One team. Everything your flagship store needs.
            </p>
            <p className="text-[1.125rem] leading-[1.55] tracking-[-0.015em] text-[#2C426B] max-w-[56ch] m-0">
              You need senior talent to fill multiple roles. We do that with a single hire. Instead
              of creating more work, we bring solutions from day one. Hand us the parts you want off
              your plate.
            </p>
            <PillButton href="#book-a-call" variant="dark" size="sm">
              Book a call
            </PillButton>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 border-t border-[#D8E2F0] pt-12">
          {FRACTIONAL_CAPABILITIES.map((cap) => (
            <div key={cap.index} className="space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#D8E2F0]">
                <span className="font-mono-tech text-xs text-[#5B7299]">{cap.index}</span>
                {"badge" in cap && cap.badge && (
                  <span className="px-2.5 py-0.5 rounded-full bg-[#EBF1FA] text-[11px] font-medium text-[#2C426B]">
                    {cap.badge}
                  </span>
                )}
              </div>
              <h3 className="text-[1.375rem] leading-[1.2] tracking-[-0.025em] text-[#071B47] m-0">
                {cap.title}
              </h3>
              <ul className="space-y-2 text-[0.9375rem] leading-[1.45] text-[#2C426B] list-none p-0 m-0">
                {cap.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-[#04143D]/50 mt-2 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const FLOW_TEAMS = [
  "Customer service",
  "Paid media and PPC",
  "Fulfillment",
  "SEO",
  "Product",
  "B2B and trade",
  "Marketing",
];
const FLOW_DATA = [
  "Shopify",
  "Klaviyo",
  "Google Analytics",
  "Google Ads",
  "Meta",
  "TikTok",
  "Help desk",
];
const FLOW_OUTPUTS = [
  "Design",
  "Front-end development",
  "Back-end development",
  "SEO and AI search",
  "PPC",
  "Compliance",
  "QA",
];

export function FractionalArchitectureFlow() {
  return (
    <section className="bg-[#071E54] text-[#FFFFFF] py-16 md:py-24">
      <div className="ca-inner">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-14 md:mb-16">
          <div className="lg:col-span-4 flex flex-col items-start gap-6">
            <h2 className="ca-eyebrow text-[#93C5FD] m-0">
              Business intelligence &amp; implementation
            </h2>
            <PillButton href="#book-a-call" variant="light" size="sm">
              Book a call
            </PillButton>
          </div>
          <div className="lg:col-span-8 space-y-4">
            <p className="ca-statement text-white m-0 max-w-[26ch]">
              Everything in one place. Managed end to end.
            </p>
            <p className="text-[1.0625rem] leading-[1.55] text-[#E2ECFF] max-w-[54ch] m-0">
              Requests from every team and data from every platform come together in one place. We
              turn them into a strategy, then manage the implementation from start to finish:
              design, development, testing, launch, and the monitoring that keeps it working.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* Inputs */}
          <div className="lg:col-span-4 space-y-4">
            <div className="p-5 rounded-xl bg-white/[0.04] border border-white/15">
              <p className="ca-eyebrow text-[#93C5FD] mb-3">Your ecom manager &amp; teams</p>
              <div className="flex flex-wrap gap-2">
                {FLOW_TEAMS.map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs text-[#F0F6FF]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="p-5 rounded-xl bg-white/[0.04] border border-white/15">
              <p className="ca-eyebrow text-[#93C5FD] mb-3">Your data</p>
              <div className="flex flex-wrap gap-2">
                {FLOW_DATA.map((d) => (
                  <span
                    key={d}
                    className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs text-[#F0F6FF] font-mono-tech"
                  >
                    {d}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Center Algominds Engine */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center p-8 rounded-2xl border border-white/25 bg-[#0A3395] text-center space-y-3 shadow-[0_16px_44px_rgba(7,30,84,0.45)]">
            <img
              src="/images/brand/algominds-conspire-white.svg"
              alt="AlgoMinds white wordmark"
              width={568}
              height={78}
              className="h-7 w-auto object-contain"
            />
            <span className="px-3.5 py-1 rounded-full bg-white text-[#0A3395] text-xs font-mono-tech font-semibold uppercase tracking-[0.06em]">
              Strategy &amp; Roadmap
            </span>
            <p className="text-sm text-[#DBEAFE] m-0 max-w-[26ch]">
              Prioritized weekly in your Slack, tracked in your portal, deployed without overhead.
            </p>
          </div>

          {/* Outputs */}
          <div className="lg:col-span-4 p-6 rounded-xl bg-white/[0.06] border border-white/15 space-y-3">
            <p className="ca-eyebrow text-[#93C5FD] mb-3">Shipped end to end</p>
            <ul className="space-y-2.5 list-none p-0 m-0">
              {FLOW_OUTPUTS.map((out) => (
                <li
                  key={out}
                  className="flex items-center gap-3 px-3.5 py-2 rounded-lg bg-white/[0.06] border border-white/10 text-sm text-white/95"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#60A5FA]" aria-hidden="true" />
                  <span>{out}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

const MONTH_ONE_STEPS = [
  {
    code: "01",
    title: "Connect",
    desc: "Your store, analytics, email, ad accounts and help desk.",
  },
  {
    code: "02",
    title: "Audit",
    desc: "Every area above, ranked by what it is worth to you.",
  },
  {
    code: "03",
    title: "Ship",
    desc: "The first fixes go live, and the first test where conversion is in scope.",
  },
  {
    code: "04",
    title: "Decide",
    desc: "A six-month roadmap for what comes next. If it isn't right, seven days to walk away.",
  },
] as const;

export function FractionalMonthOneSection() {
  return (
    <section className="bg-white text-[#071B47] py-16 md:py-24 border-t border-[#D8E2F0]/80">
      <div className="ca-inner">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mb-14 md:mb-16">
          <div className="lg:col-span-4 space-y-3">
            <p className="ca-eyebrow text-[#0A3395] m-0">How we start</p>
            <h2 className="text-[clamp(2.25rem,3.6vw,3.25rem)] leading-[1.06] tracking-[-0.03em] text-[#071B47] m-0">
              Month One
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-5">
            <p className="ca-statement text-[#071B47] m-0 max-w-[26ch]">
              A month of real work before you commit.
            </p>
            <p className="text-[1.0625rem] leading-[1.55] text-[#2C426B] max-w-[56ch] m-0">
              The fastest way to know if we fit is to work together. In the first month we connect
              to your store and your tools, audit every area of the store, and ship the first
              fixes. You finish the month with real work shipped and a six-month roadmap. Then you
              have seven days to decide. If it isn&apos;t right, you owe that month and nothing
              more.
            </p>
            <PillButton href="#book-a-call" variant="dark" size="sm">
              Book a call
            </PillButton>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {MONTH_ONE_STEPS.map((s) => (
            <div
              key={s.code}
              className="p-7 rounded-lg bg-[#EDF3FC] flex flex-col justify-between gap-10 min-h-[210px]"
            >
              <span className="font-mono-tech text-xs text-[#0A3395]/75">{s.code}</span>
              <div className="space-y-2">
                <h3 className="text-2xl tracking-[-0.025em] text-[#071B47] m-0">{s.title}</h3>
                <p className="text-[0.9375rem] leading-[1.5] text-[#2C426B] m-0">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const QUESTION_ROWS = [
  [
    "We use NetSuite. Can you assist with the integration?",
    "Marketing wants to use AI for product copy and SEO briefs. Can you train the team so it still sounds like us?",
    "Paid media needs help setting up attribution. Can you get us going with Elevar or Triple Whale and implement these conversion events?",
    "Support is buried in order-status emails. Could an AI agent answer them from our order data?",
  ],
  [
    "Our Klaviyo flows haven't been touched since launch. What should we actually be sending?",
    "Are we showing up when someone asks ChatGPT for the best option in our category?",
    "The new collection drops in six weeks. We need landing pages to support the launch.",
    "The shipment's delayed. Customer service wants the delivery estimates customers see pushed back a week or two.",
  ],
  [
    "Your accessibility audit is due. We've already scheduled the scan.",
    "When a customer opts out, are our ad platforms actually honoring it?",
    "The ad agency's dashboard says 6x ROAS but Shopify revenue is flat. Which one is lying?",
    "We're losing people between the product page and checkout. Why?",
  ],
] as const;

export function FractionalQuestionsMarquee() {
  return (
    <section className="bg-[#071E54] text-[#FFFFFF] py-16 md:py-24 overflow-hidden">
      <div className="ca-inner mb-12 md:mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-4">
            <h2 className="ca-eyebrow text-[#93C5FD] m-0">The questions change</h2>
          </div>
          <div className="lg:col-span-8">
            <p className="ca-statement text-white m-0 max-w-[30ch]">
              Past eight figures, the problems stop being cosmetic. We built Algominds for eight and
              nine figure brands. One hire gets you one skillset. We replace the department.
            </p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {QUESTION_ROWS.map((row, rIdx) => (
          <div key={rIdx} className="overflow-hidden">
            <div
              className="ca-questions-track flex gap-4 w-max"
              style={{ animationDirection: rIdx === 1 ? "reverse" : "normal" }}
            >
              {[0, 1].map((dup) => (
                <div key={dup} className="flex gap-4">
                  {row.map((q) => (
                    <div
                      key={`${dup}-${q.slice(0, 20)}`}
                      className="ca-questions-card w-[320px] sm:w-[390px] p-5 rounded-xl bg-white/[0.04] border border-white/15 text-[0.9375rem] leading-[1.45] text-[#F0F6FF] shrink-0"
                    >
                      {q}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function FractionalCommunicationWall() {
  return (
    <section className="bg-white text-[#071B47] py-16 md:py-24 border-t border-[#D8E2F0]/80">
      <div className="ca-inner">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14 md:mb-20">
          <div className="lg:col-span-4">
            <h2 className="ca-eyebrow text-[#0A3395] m-0">Communication is everything</h2>
          </div>
          <div className="lg:col-span-8">
            <p className="ca-statement text-[#071B47] m-0 max-w-[26ch]">
              One Slack channel, one live queue, and direct answers from the senior engineer on your
              account.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* 01 Slack Connect */}
          <article className="flex flex-col justify-between gap-6">
            <div className="rounded-xl border border-[#D8E2F0] bg-[#EDF3FC] overflow-hidden flex-1">
              <div className="px-4 py-3 border-b border-[#D8E2F0]/80 bg-white flex items-center justify-between text-xs">
                <span className="font-mono-tech font-medium text-[#071B47]">
                  # yourcompany-algominds
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#EBF1FA] text-[#405780]">
                  Slack Connect
                </span>
              </div>
              <div className="p-4 space-y-4 text-[0.8125rem] leading-[1.45]">
                <div className="space-y-1">
                  <p className="font-medium text-[#071B47] m-0">
                    You · Your Team <span className="text-[#0A3395]/75 font-normal">9:42 AM</span>
                  </p>
                  <p className="text-[#1E335C] m-0">How is the accessibility audit going?</p>
                </div>
                <div className="p-3 rounded-lg bg-white border border-[#D8E2F0]/80 space-y-1">
                  <p className="font-medium text-[#071B47] m-0">
                    Algominds <span className="text-[#0A3395]/75 font-normal">9:44 AM</span>
                  </p>
                  <p className="text-[#1E335C] m-0">
                    Hey we&apos;ve moved through all the P1 issues. We&apos;re now working through
                    the P2 issues and should be good to schedule a rescan tomorrow.
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="font-medium text-[#071B47] m-0">
                    You · Your Team <span className="text-[#0A3395]/75 font-normal">9:46 AM</span>
                  </p>
                  <p className="text-[#1E335C] m-0">
                    Perfect. Also, heads up: the new collection is coming together for early next
                    month. Can we grab 30 minutes this week to walk through the launch plan?
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <p className="font-mono-tech text-xs text-[#0A3395]/75 m-0">01</p>
              <h3 className="text-xl tracking-[-0.02em] text-[#071B47] m-0">
                You report it, we handle it
              </h3>
              <p className="text-[0.9375rem] leading-[1.5] text-[#2C426B] m-0">
                Send it in Slack or email. It gets scored, assigned, built, QA&apos;d, and shipped.
                You do not chase it, you do not test it for us, and you do not explain the context
                again.
              </p>
            </div>
          </article>

          {/* 02 Client Portal */}
          <article className="flex flex-col justify-between gap-6">
            <div className="rounded-xl border border-[#D8E2F0] bg-[#EDF3FC] overflow-hidden flex-1">
              <div className="px-4 py-3 border-b border-[#D8E2F0]/80 bg-white flex items-center justify-between text-xs">
                <span className="font-mono-tech font-medium text-[#071B47]">Tasks</span>
                <span className="px-2 py-0.5 rounded-full bg-[#EBF1FA] text-[#405780]">
                  Client portal
                </span>
              </div>
              <div className="p-4 text-[0.75rem] space-y-2.5">
                {[
                  {
                    task: "Style and test your privacy choices",
                    prio: "Urgent",
                    status: "In Progress",
                  },
                  {
                    task: "Footer links don't match footer columns",
                    prio: "High",
                    status: "Needs Review",
                  },
                  { task: "Refund line item looks unstyled", prio: "Medium", status: "Open" },
                  {
                    task: "Mobile height control for Editorial Hero",
                    prio: "Low",
                    status: "Completed (Live)",
                  },
                  {
                    task: "Show temporarily unavailable badge on cards",
                    prio: "Medium",
                    status: "Completed (Live)",
                  },
                ].map((r) => (
                  <div
                    key={r.task}
                    className="flex items-center justify-between gap-2 p-2.5 rounded-lg bg-white border border-[#D8E2F0]"
                  >
                    <span className="text-[#172B54] truncate font-medium">{r.task}</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#EBF1FA] text-[#33486E] shrink-0 text-[10px]">
                      {r.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <p className="font-mono-tech text-xs text-[#0A3395]/75 m-0">02</p>
              <h3 className="text-xl tracking-[-0.02em] text-[#071B47] m-0">You can see the queue</h3>
              <p className="text-[0.9375rem] leading-[1.5] text-[#2C426B] m-0">
                Every open item, who has it, and where it stands, in a portal you log into. You
                should never learn that something was finished a month ago.
              </p>
            </div>
          </article>

          {/* 03 Direct Email Thread */}
          <article className="flex flex-col justify-between gap-6">
            <div className="rounded-xl border border-[#D8E2F0] bg-[#EDF3FC] overflow-hidden flex-1">
              <div className="px-4 py-3 border-b border-[#D8E2F0]/80 bg-white flex items-center justify-between text-xs">
                <span className="font-medium text-[#071B47] truncate">
                  Lead times on product pages
                </span>
                <span className="px-2 py-0.5 rounded-full bg-[#EBF1FA] text-[#405780] shrink-0">
                  Inbox
                </span>
              </div>
              <div className="p-4 space-y-4 text-[0.8125rem] leading-[1.45]">
                <div className="space-y-1">
                  <p className="font-medium text-[#071B47] m-0">
                    Dana (CS){" "}
                    <span className="text-[#0A3395]/75 font-normal">to Algominds, cc Alex</span>
                  </p>
                  <p className="text-[#1E335C] m-0">
                    Quick one from the CS side. NetSuite lead times changed on a few SKUs this
                    morning. How do those pull through to the product pages, and how fast do they
                    update?
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-white border border-[#D8E2F0]/80 space-y-1">
                  <p className="font-medium text-[#071B47] m-0">
                    Algominds <span className="text-[#0A3395]/75 font-normal">to Dana, Alex</span>
                  </p>
                  <p className="text-[#1E335C] m-0">
                    Lead times sync from NetSuite once an hour and the product pages read the
                    synced value, so this morning&apos;s change is already live. If you ever need
                    one through faster, reply here and we can push the sync on demand.
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <p className="font-mono-tech text-xs text-[#0A3395]/75 m-0">03</p>
              <h3 className="text-xl tracking-[-0.02em] text-[#071B47] m-0">
                You get answers, not tickets
              </h3>
              <p className="text-[0.9375rem] leading-[1.5] text-[#2C426B] m-0">
                When the question is architectural, someone senior enough to answer it is already on
                your account. That is the person you talk to, not a summary of what they said.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

export function FractionalPricingBand() {
  return (
    <section className="bg-[#071E54] text-[#FFFFFF] py-16 md:py-24">
      <div className="ca-inner">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          <div className="lg:col-span-5 space-y-5">
            <p className="ca-eyebrow text-[#93C5FD] m-0">Pricing · The best hire you&apos;ve made.</p>
            <h2 className="text-[clamp(2.5rem,4.5vw,4.25rem)] leading-[1.02] tracking-[-0.03em] text-white m-0">
              $6k to $20k a month
            </h2>
            <p className="text-[1.0625rem] leading-[1.55] text-[#E2ECFF] m-0">
              Tailored to your business needs. Replaces multiple specialists you don&apos;t have.
              Hand us as much as you need.
            </p>
            <p className="text-sm text-[#93C5FD] m-0">
              12-month commitment rates. Six-month terms available. Month One, a paid trial, is
              $6,000.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <PillButton href="/pages/pricing" variant="light" size="sm">
                See Full Pricing
              </PillButton>
              <PillButton href="#book-a-call" variant="outline" size="sm">
                Book a call
              </PillButton>
            </div>
          </div>

          <div className="lg:col-span-7 p-7 md:p-9 rounded-xl border border-white/15 bg-white/[0.04]">
            <p className="ca-eyebrow text-[#93C5FD] mb-6">What you can hand us</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {FRACTIONAL_CAPABILITIES.map((c) => (
                <div
                  key={c.index}
                  className="flex items-center gap-3 py-2.5 border-b border-white/10 text-[0.9375rem] text-white/90"
                >
                  <span className="font-mono-tech text-xs text-[#93C5FD]">{c.index}</span>
                  <span>{c.title}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
