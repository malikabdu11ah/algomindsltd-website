"use client";

import React from "react";
import Link from "next/link";
import { SITE_CONFIG } from "@/content/site";
import { useSite } from "@/components/providers/SiteProviders";

export function SiteFooter() {
  const { openCookieSettings, consent, setA11yOpen } = useSite();

  return (
    <footer id="ca-footer" className="bg-gradient-to-b from-[#0A3395] to-[#061E5C] text-white py-16 md:py-20 border-t border-white/15">
      <div className="ca-inner flex flex-col gap-12 md:gap-[60px]">
        <div className="flex flex-col-reverse md:flex-row items-start justify-between gap-8 md:gap-10">
          {/* 4 Columns across Services, Information, Programs & Offices */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 md:gap-8 w-full max-w-[1040px] flex-1">
            <div>
              <h2 className="ca-eyebrow text-white mb-6">Services</h2>
              <ul className="flex flex-col gap-3 m-0 p-0 list-none text-[1rem]">
                <li>
                  <Link
                    href="/collections/services"
                    className="text-[#EAF1FF] hover:text-white transition-colors"
                  >
                    Shopify Development Services
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/shopify-cro-agency"
                    className="text-[#EAF1FF] hover:text-white transition-colors"
                  >
                    Shopify Conversion Rate Optimization
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/shopify-fractional-teams"
                    className="text-[#EAF1FF] hover:text-white transition-colors"
                  >
                    Fractional Shopify Website Teams
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/shopify-websites"
                    className="text-[#EAF1FF] hover:text-white transition-colors"
                  >
                    Shopify Websites
                  </Link>
                </li>
                <li>
                  <Link
                    href="/products/shopify-migration"
                    className="text-[#EAF1FF] hover:text-white transition-colors"
                  >
                    Migrate to Shopify
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pages/ai"
                    className="text-[#EAF1FF] hover:text-white transition-colors"
                  >
                    AI Agent Development UK
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="ca-eyebrow text-white mb-6">Information</h2>
              <ul className="flex flex-col gap-3 m-0 p-0 list-none text-[1rem]">
                <li>
                  <Link
                    href="/pages/pricing"
                    className="text-[#EAF1FF] hover:text-white transition-colors"
                  >
                    Shopify Agency Pricing UK
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pages/contact"
                    className="text-[#EAF1FF] hover:text-white transition-colors"
                  >
                    Hire Shopify Agency
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blogs/work"
                    className="text-[#EAF1FF] hover:text-white transition-colors"
                  >
                    Shopify Case Studies
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pages/best-shopify-apps"
                    className="text-[#EAF1FF] hover:text-white transition-colors"
                  >
                    Best Shopify Apps
                  </Link>
                </li>
                <li>
                  <Link
                    href="/collections/all"
                    className="text-[#EAF1FF] hover:text-white transition-colors"
                  >
                    Full Services &amp; Apps Catalog
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blogs/shopify-application-development"
                    className="text-[#EAF1FF] hover:text-white transition-colors"
                  >
                    Custom Shopify App Studies
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pages/reviews"
                    className="text-[#EAF1FF] hover:text-white transition-colors"
                  >
                    Client Reviews
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blogs/shopify"
                    className="text-[#EAF1FF] hover:text-white transition-colors"
                  >
                    Shopify Growth Blog
                  </Link>
                </li>
                <li>
                  <Link
                    href="/blogs/careers"
                    className="text-[#EAF1FF] hover:text-white transition-colors"
                  >
                    Careers
                  </Link>
                </li>
                <li>
                  <Link
                    href="/pages/accessibility-statement"
                    className="text-[#EAF1FF] hover:text-white transition-colors"
                  >
                    Accessibility Help
                  </Link>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.portals.clientPortal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#EAF1FF] hover:text-white transition-colors"
                  >
                    Client Portal
                  </a>
                </li>
                <li>
                  <a
                    href={SITE_CONFIG.portals.paymentPortal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#EAF1FF] hover:text-white transition-colors"
                  >
                    Payment Portal
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="ca-eyebrow text-white mb-6">Programs</h2>
              <ul className="flex flex-col gap-3 m-0 p-0 list-none text-[1rem]">
                <li>
                  <Link
                    href="/partners"
                    className="text-[#EAF1FF] hover:text-white transition-colors"
                  >
                    Partner Program
                  </Link>
                </li>
                <li>
                  <Link
                    href="/partners/reseller"
                    className="text-[#EAF1FF] hover:text-white transition-colors"
                  >
                    Reseller Partner
                  </Link>
                </li>
                <li>
                  <Link
                    href="/partners/white-label"
                    className="text-[#EAF1FF] hover:text-white transition-colors"
                  >
                    White-Label Delivery
                  </Link>
                </li>
                <li>
                  <Link
                    href="/partners/referral"
                    className="text-[#EAF1FF] hover:text-white transition-colors"
                  >
                    Referral Partner
                  </Link>
                </li>
                <li>
                  <Link
                    href="/partners/shopify-affiliate"
                    className="text-[#EAF1FF] hover:text-white transition-colors"
                  >
                    Shopify App Affiliate
                  </Link>
                </li>
                <li>
                  <Link
                    href="/campus-ambassador"
                    className="text-[#EAF1FF] hover:text-white transition-colors"
                  >
                    Campus Ambassador
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="ca-eyebrow text-white mb-6">Offices &amp; Contact</h2>
              <ul className="flex flex-col gap-3 m-0 p-0 list-none text-[0.9375rem] text-[#EAF1FF]">
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-white hover:underline transition-colors"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${SITE_CONFIG.careersEmail}`}
                    className="text-[#EAF1FF] hover:text-white transition-colors"
                  >
                    {SITE_CONFIG.careersEmail}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${SITE_CONFIG.phone}`}
                    className="text-[#EAF1FF] hover:text-white transition-colors"
                  >
                    UK: {SITE_CONFIG.phoneDisplay}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${SITE_CONFIG.phonePk}`}
                    className="text-[#EAF1FF] hover:text-white transition-colors"
                  >
                    PK: {SITE_CONFIG.phonePkDisplay}
                  </a>
                </li>
                <li className="pt-1 text-xs leading-relaxed text-white/65">
                  <strong className="text-white/90 font-medium block">
                    Registered Office (UK)
                  </strong>
                  {SITE_CONFIG.locations.uk.address}, {SITE_CONFIG.locations.uk.cityStateZip}
                </li>
                <li className="text-xs leading-relaxed text-white/65">
                  <strong className="text-white/90 font-medium block">Islamabad Office</strong>
                  <a
                    href={SITE_CONFIG.locations.islamabad.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white underline-offset-2 hover:underline"
                  >
                    {SITE_CONFIG.locations.islamabad.address},{" "}
                    {SITE_CONFIG.locations.islamabad.cityStateZip}
                  </a>
                </li>
                <li className="pt-1">
                  <Link
                    href="/blogs/markets"
                    className="text-[#EAF1FF] hover:text-white text-sm transition-colors"
                  >
                    Global Markets ↗
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Official Algominds Brand Seal + Partner Badge */}
          <div className="shrink-0 flex items-center gap-3">
            <Link href="/" aria-label="Algominds Home" className="shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/brand/algominds-official-logo.png"
                alt="AlgoMinds blue square logo mark"
                width={48}
                height={48}
                className="h-12 w-12 rounded-xl object-cover border border-white/30 shadow-lg block"
              />
            </Link>
            <a
              href={SITE_CONFIG.portals.partnerDirectory}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Shopify Premier Partner Directory (opens in a new tab)"
              className="inline-block"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/brand/shopify-premier-partner.svg"
                alt="Shopify Premier Partner"
                width={108}
                height={48}
                className="h-12 w-auto block"
              />
            </a>
          </div>
        </div>

        {/* Full-Width Unboxed Crisp White Wordmark directly on Royal Blue Canvas (Conspire-scale) */}
        <div className="w-full pt-2 pb-1">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/brand/algominds-conspire-white.svg"
            alt="AlgoMinds white footer wordmark"
            width={568}
            height={78}
            className="w-full max-w-[1220px] h-auto block mx-auto"
          />
        </div>

        {/* Bottom Legal Row */}
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-[#DBEAFE]/85">
          <span>
            © 2026 {SITE_CONFIG.legalName}
          </span>
          <Link href="/policies/privacy-policy" className="text-[#93C5FD] hover:text-white">
            Privacy policy
          </Link>
          <button
            type="button"
            onClick={openCookieSettings}
            className="text-[#93C5FD] hover:text-white cursor-pointer"
          >
            Do not sell or share my personal information{consent.gpcDetected ? " (GPC active)" : ""}
          </button>
          <button
            type="button"
            onClick={() => setA11yOpen(true)}
            className="text-[#93C5FD] hover:text-white cursor-pointer"
          >
            Accessibility Preferences
          </button>
        </div>
      </div>
    </footer>
  );
}
