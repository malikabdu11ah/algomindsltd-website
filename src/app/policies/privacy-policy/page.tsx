import React from "react";
import type { Metadata } from "next";
import { SITE_CONFIG } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy | Algominds",
  description:
    "Algominds Ltd privacy policy covering UK GDPR, Data Protection, CCPA/CPRA, Global Privacy Control (GPC), and merchant Shopify application sub-processors (effective December 1, 2026).",
  path: "/policies/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-white text-[#071B47] py-16 md:py-24">
      <div className="ca-inner max-w-3xl space-y-8">
        <div>
          <p className="ca-eyebrow text-[#0A3395]">Effective Date: December 1, 2026</p>
          <h1 className="ca-heading-1 mt-2">Privacy Policy</h1>
        </div>

        <div className="space-y-5 text-[1.0625rem] text-[#1E335C] leading-relaxed">
          <p>
            Algominds Ltd (&ldquo;Algominds,&rdquo; &ldquo;we,&rdquo; or &ldquo;us&rdquo;, Company No.
            10384104) operates algomindsltd.com and our suite of Shopify Plus applications at
            apps.algomindsltd.com.
          </p>

          <h2 className="ca-heading-3 text-[#071B47] pt-3">
            1. Global Privacy Control (GPC) &amp; California Privacy Choices
          </h2>
          <p>
            Our storefront automatically inspects incoming browser Global Privacy Control (GPC)
            signals. When GPC is enabled, non-essential analytics and marketing cookies are disabled
            automatically with only essential storefront session cookies active.
          </p>

          <h2 className="ca-heading-3 text-[#071B47] pt-3">2. Inquiry &amp; Diagnostic Data</h2>
          <p>
            Project qualification details submitted via /pages/contact (store URL, platform, revenue
            band, ERP stack, and contact details) are used solely to prepare your senior strategy
            review and Google Meet call. We do not sell personal inquiry records.
          </p>

          <h2 className="ca-heading-3 text-[#071B47] pt-3">3. Public Shopify App Infrastructure</h2>
          <p>
            Our production Shopify applications process merchant-authorized store events across
            strictly audited sub-processors: Vercel and Cloudflare (hosting, edge networking &amp;
            encrypted document storage), Neon (Postgres), Upstash (cache), Trigger.dev (background
            queues), Resend (transactional email), Sentry (telemetry), Mixpanel (product analytics),
            Intercom (merchant support), and optional Klaviyo integrations configured by the
            merchant.
          </p>

          <h2 className="ca-heading-3 text-[#071B47] pt-3">4. Contact Privacy Office</h2>
          <div className="p-5 rounded-2xl bg-[#EDF3FC] border border-[#D8E2F0] font-mono-tech text-sm space-y-1">
            <p>
              {SITE_CONFIG.legalName} (Company No. {SITE_CONFIG.companyNumber})
            </p>
            <p>
              {SITE_CONFIG.locations.uk.label}: {SITE_CONFIG.locations.uk.address},{" "}
              {SITE_CONFIG.locations.uk.cityStateZip}
            </p>
            <p>
              {SITE_CONFIG.locations.islamabad.label}: {SITE_CONFIG.locations.islamabad.address},{" "}
              {SITE_CONFIG.locations.islamabad.cityStateZip}
            </p>
            <p>
              Email: {SITE_CONFIG.email} · Careers: {SITE_CONFIG.careersEmail}
            </p>
            <p>
              UK: {SITE_CONFIG.phoneDisplay} · PK: {SITE_CONFIG.phonePkDisplay}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
