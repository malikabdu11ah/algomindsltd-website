"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { normalizeStoreDomain } from "@/lib/contact-schema";
import { RollArrow } from "@/components/ui/PillButton";
import { CaOrb } from "@/components/interactive/CaOrb";

export function StoreUrlReviewer() {
  const router = useRouter();
  const [domain, setDomain] = useState("");
  const [focused, setFocused] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleDomainChange = (value: string) => {
    const bare = value.replace(/^\s*(https?:\/\/\s*)+/i, "");
    setDomain(bare);
    if (error) setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = normalizeStoreDomain(domain);
    if (!normalized) {
      setError("Enter a store domain (e.g. yourbrand.com) so our engineers can inspect it.");
      return;
    }
    setError(null);
    setSubmittedUrl(normalized);
    router.push(`/pages/contact?store=${encodeURIComponent(normalized)}`);
  };

  return (
    <div className="w-full max-w-[540px]">
      <form onSubmit={handleSubmit} noValidate aria-label="Store URL Reviewer">
        <div
          className={`flex items-center min-h-[56px] p-[5px] pl-0 rounded-full border-2 border-[#0A3395] bg-white text-[#071E54] transition-shadow ${
            focused
              ? "shadow-[0_0_0_4px_rgba(59,130,246,0.28)]"
              : "hover:shadow-[0_0_0_4px_rgba(10,51,149,0.12)]"
          }`}
        >
          <label
            htmlFor="store-url-reviewer-input"
            className="inline-flex items-center gap-[10px] pl-4 sm:pl-2 cursor-text shrink-0"
          >
            <span className="hidden sm:inline-flex items-center shrink-0" aria-hidden="true">
              <CaOrb active={focused || domain.length > 0} />
            </span>
            <span
              aria-hidden="true"
              className="hidden sm:inline text-[1.125rem] tracking-[-0.02em] text-[#33486E]/70 select-none"
            >
              https<span className="opacity-90">://</span>
            </span>
          </label>

          <input
            id="store-url-reviewer-input"
            aria-label="Your store address"
            type="text"
            inputMode="url"
            autoComplete="url"
            autoCapitalize="off"
            spellCheck={false}
            maxLength={300}
            value={domain}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onChange={(e) => handleDomainChange(e.target.value)}
            placeholder="yourbrand.com"
            aria-describedby={error ? "store-reviewer-error" : undefined}
            className="flex-1 min-w-0 min-h-[44px] h-[44px] pl-[2px] pr-2 sm:pr-3 bg-transparent text-[1rem] sm:text-[1.125rem] tracking-[-0.02em] text-[#071B47] placeholder:text-[#475E88]/70 outline-none"
          />

          <button
            type="submit"
            className="group inline-flex items-center justify-between gap-[10px] sm:gap-4 min-h-[44px] h-[44px] py-[5px] pl-[14px] pr-[5px] rounded-full bg-[#0A3395] text-white font-normal text-[1rem] sm:text-[1.125rem] leading-none tracking-[-0.02em] hover:bg-[#071E54] transition-colors cursor-pointer shrink-0 whitespace-nowrap"
          >
            <span className="relative overflow-hidden leading-[1.15]">
              <span className="ca-roll-label" data-label="Review my store">
                Review my store
              </span>
            </span>
            <RollArrow className="bg-white text-[#0A3395]" />
          </button>
        </div>

        {error && (
          <p id="store-reviewer-error" role="alert" className="mt-2 text-sm text-[#B3261E] font-medium">
            {error}
          </p>
        )}

        {submittedUrl && !error && (
          <p role="status" className="mt-2 text-sm text-[#1E335C]">
            Routing diagnostic review for <strong>{submittedUrl}</strong>…
          </p>
        )}
      </form>
    </div>
  );
}
