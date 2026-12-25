"use client";

import React from "react";
import Link from "next/link";
import { useSite } from "@/components/providers/SiteProviders";

export function CookieBanner() {
  const { bannerOpen, acceptAllCookies, declineCookies, consent } = useSite();

  if (!bannerOpen) return null;

  return (
    <aside
      aria-label="Privacy and cookie preferences"
      className="fixed bottom-4 right-4 left-4 md:left-auto md:max-w-md z-40 rounded-2xl bg-[#071E54] text-[#FFFFFF] border border-white/20 shadow-2xl p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <p className="ca-eyebrow text-[#93C5FD]">Privacy &amp; Cookies</p>
        {consent.gpcDetected && (
          <span className="px-2 py-0.5 rounded-full bg-[#7DE8C7] text-[#071B47] font-mono-tech text-[10px] font-semibold uppercase">
            GPC Honored
          </span>
        )}
      </div>
      <h2 className="text-[1.125rem] font-medium text-white mt-1.5">We use cookies.</h2>
      <p className="text-sm text-[#E2ECFF] mt-1.5 leading-relaxed">
        Cookies help us understand how the site is used and measure our marketing. Decline and only
        the essentials run.
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={declineCookies}
          className="min-h-[44px] px-4 rounded-full border border-white/30 text-sm text-white hover:border-white cursor-pointer"
        >
          Decline non-essential
        </button>
        <button
          type="button"
          onClick={acceptAllCookies}
          className="min-h-[44px] px-5 rounded-full bg-white text-[#071E54] font-semibold text-sm hover:bg-[#DBEAFE] cursor-pointer"
        >
          Accept cookies
        </button>
        <Link
          href="/policies/privacy-policy"
          className="text-xs text-white/65 hover:text-white underline ml-auto"
        >
          Privacy policy
        </Link>
      </div>
    </aside>
  );
}
