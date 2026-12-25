import React from "react";
import Link from "next/link";
import { PillButton } from "@/components/ui/PillButton";

export default function NotFound() {
  return (
    <section className="bg-white text-[#071B47] py-24 md:py-32">
      <div className="ca-inner max-w-2xl space-y-6">
        <p className="ca-eyebrow text-[#0A3395]">HTTP 404 · Route Not Found</p>
        <h1 className="ca-heading-1">That storefront page moved.</h1>
        <p className="ca-lead text-[#2C426B]">
          Jump straight back to Algominds&apos;s flagship services, pricing, or 21 client case
          studies.
        </p>
        <div className="flex flex-wrap gap-3 pt-2">
          <PillButton href="/" variant="vermilion" size="sm">
            Return Home
          </PillButton>
          <Link
            href="/pages/pricing"
            className="inline-flex items-center min-h-[44px] px-5 rounded-full border border-[#C5D4EB] text-sm font-medium hover:border-[#0A3395]"
          >
            Pricing
          </Link>
          <Link
            href="/blogs/work"
            className="inline-flex items-center min-h-[44px] px-5 rounded-full border border-[#C5D4EB] text-sm font-medium hover:border-[#0A3395]"
          >
            Work Directory
          </Link>
        </div>
      </div>
    </section>
  );
}
