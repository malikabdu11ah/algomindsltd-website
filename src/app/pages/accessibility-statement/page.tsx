import React from "react";
import type { Metadata } from "next";
import { SITE_CONFIG } from "@/content/site";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Accessibility Statement | Algominds",
  description:
    "Algominds Ltd commitment to WCAG 2.1 Level AA web accessibility, native assistive controls, and dedicated accessibility support.",
  path: "/pages/accessibility-statement",
});

export default function AccessibilityStatementPage() {
  return (
    <section className="bg-white text-[#071B47] py-16 md:py-24">
      <div className="ca-inner max-w-3xl space-y-8">
        <div>
          <p className="ca-eyebrow text-[#0A3395]">WCAG 2.1 Level AA Commitment</p>
          <h1 className="ca-heading-1 mt-2">Accessibility Statement</h1>
        </div>

        <div className="space-y-5 text-[1.0625rem] text-[#1E335C] leading-relaxed">
          <p>
            Algominds Ltd (Company No. {SITE_CONFIG.companyNumber}) is committed to ensuring
            digital accessibility for people of all abilities. We continually apply relevant Web
            Content Accessibility Guidelines (WCAG) 2.1 Level AA across {SITE_CONFIG.domain} and
            every storefront we architect for our merchant partners.
          </p>
          <h2 className="ca-heading-3 text-[#071B47] pt-4">Accessibility Controls Built In</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Skip-to-main-content landmark jump link on every view</li>
            <li>Keyboard focus-visible rings (2px solid #1D4ED8) and Escape modal traps</li>
            <li>Strict contrast pairings exceeding 4.5:1 for normal text</li>
            <li>
              Bottom-left Accessibility Preferences Drawer offering text scaling (100% / 112% /
              125%), high-contrast toggle, reduced motion toggle, and link underlines
            </li>
          </ul>

          <h2 className="ca-heading-3 text-[#071B47] pt-4">Feedback &amp; Direct Support</h2>
          <p>
            If you encounter any accessibility barrier while using {SITE_CONFIG.domain}, please
            contact our team directly so we can assist you immediately:
          </p>
          <div className="p-5 rounded-2xl bg-[#EDF3FC] border border-[#D8E2F0] font-mono-tech text-sm space-y-1">
            <p>Email: {SITE_CONFIG.email}</p>
            <p>
              UK Tel: {SITE_CONFIG.phoneDisplay} · PK Tel: {SITE_CONFIG.phonePkDisplay}
            </p>
            <p>
              Registered Office (UK): {SITE_CONFIG.locations.uk.address},{" "}
              {SITE_CONFIG.locations.uk.cityStateZip}
            </p>
            <p>
              Islamabad Office: {SITE_CONFIG.locations.islamabad.address},{" "}
              {SITE_CONFIG.locations.islamabad.cityStateZip}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
