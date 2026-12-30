"use client";

import React, { useState } from "react";
import {
  AFFILIATE_APP_OPTIONS,
  AFFILIATE_AUDIENCE_OPTIONS,
  AFFILIATE_MERCHANT_RANGES,
  PARTNER_MODEL_OPTIONS,
} from "@/lib/contact-schema";
import { SITE_CONFIG } from "@/content/site";

type FormVariant = "overview" | "track" | "affiliate";
type PartnerModel = (typeof PARTNER_MODEL_OPTIONS)[number];

interface PartnerApplicationFormProps {
  variant: FormVariant;
  defaultModel?: PartnerModel;
  eyebrow?: string;
  heading: string;
  intro: React.ReactNode;
  formHeading?: string;
  notesLabel?: string;
  notesPlaceholder?: string;
  sectionId?: string;
}

const UNDERLINE_INPUT =
  "w-full min-h-[48px] pb-3 bg-transparent border-0 border-b border-white/25 focus:border-white text-[1.125rem] text-white placeholder:text-[#93C5FD]/80 outline-none rounded-none transition-colors";

const UNDERLINE_SELECT =
  "w-full min-h-[48px] pb-3 bg-[#071E54] border-0 border-b border-white/25 focus:border-white text-[1.125rem] text-white outline-none rounded-none cursor-pointer";

export function PartnerApplicationForm({
  variant,
  defaultModel = "Reseller",
  eyebrow = "Apply directly",
  heading,
  intro,
  formHeading = "Partner application",
  notesLabel = "Your clients and market (optional)",
  notesPlaceholder = "Who you sell to, and what you want to offer them",
  sectionId = "apply",
}: PartnerApplicationFormProps) {
  const [model, setModel] = useState<PartnerModel>(defaultModel);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [company, setCompany] = useState("");
  const [countryMarket, setCountryMarket] = useState("");
  const [websiteOrLinkedin, setWebsiteOrLinkedin] = useState("");
  const [interestedApps, setInterestedApps] = useState<string[]>([AFFILIATE_APP_OPTIONS[0]]);
  const [audienceType, setAudienceType] = useState<string>("");
  const [merchantsRange, setMerchantsRange] = useState<string>("");
  const [notes, setNotes] = useState("");
  const [consentProcess, setConsentProcess] = useState(variant !== "overview");
  const [consentComms, setConsentComms] = useState(false);
  const [botTrap, setBotTrap] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    delivery: "sent" | "stored";
    email: string;
    fullName: string;
    chosenModel: string;
  } | null>(null);

  const toggleApp = (appName: string) => {
    setInterestedApps((prev) =>
      prev.includes(appName) ? prev.filter((item) => item !== appName) : [...prev, appName]
    );
  };

  const isOverviewReady =
    variant !== "overview" ||
    (firstName.trim().length >= 2 &&
      lastName.trim().length >= 2 &&
      workEmail.includes("@") &&
      company.trim().length >= 2 &&
      countryMarket.trim().length >= 2 &&
      consentProcess);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (variant === "overview" && !consentProcess) {
      setErrorMsg("Please agree to data processing before submitting your partner application.");
      return;
    }

    setSubmitting(true);
    setErrorMsg(null);

    try {
      const payload = {
        kind: "partner",
        model: variant === "overview" ? model : defaultModel,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        workEmail: workEmail.trim(),
        company: company.trim(),
        countryMarket: variant === "affiliate" ? undefined : countryMarket.trim(),
        websiteOrLinkedin: variant === "affiliate" ? websiteOrLinkedin.trim() : undefined,
        interestedApps: variant === "affiliate" ? interestedApps : undefined,
        audienceType: variant === "affiliate" && audienceType ? audienceType : undefined,
        merchantsRange: variant === "affiliate" && merchantsRange ? merchantsRange : undefined,
        notes: notes.trim() || undefined,
        consentProcess,
        consentComms,
        companyWebsiteBotTrap: botTrap,
      };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as {
        ok: boolean;
        delivery?: "sent" | "stored";
        error?: string;
      };
      if (!res.ok || !json.ok) {
        setErrorMsg(json.error || "Unable to submit application right now. Please try again.");
        setSubmitting(false);
        return;
      }

      setSubmitted({
        delivery: json.delivery ?? "stored",
        email: workEmail.trim(),
        fullName: `${firstName.trim()} ${lastName.trim()}`,
        chosenModel: variant === "overview" ? model : defaultModel,
      });
    } catch {
      setErrorMsg(
        `Network error while sending application. You can email ${SITE_CONFIG.email} directly.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id={sectionId} className="bg-[#071E54] text-white py-14 md:py-24">
      <div className="ca-inner">
        {/* Conspire `.ca-contact__head` */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-12 md:mb-16">
          <h2 className="lg:col-span-8 text-[2rem] md:text-[3rem] leading-[1.1] tracking-[-0.03em] text-[#BFDBFE] max-w-[920px] m-0">
            <strong className="font-normal text-white">Apply to partner.</strong> {heading}
          </h2>
          <p className="ca-eyebrow lg:col-span-4 lg:pt-1.5 lg:text-right text-[#EAF1FF] order-first lg:order-none m-0">
            {eyebrow}
          </p>
        </div>

        {/* Conspire `.ca-contact__grid`: Left 7 cols form / Right 5 cols AlgoMinds photo showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 mb-10 border-b border-white/20">
              <p className="ca-eyebrow text-[#93C5FD] m-0">{formHeading}</p>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 text-white underline underline-offset-4 decoration-1 hover:decoration-2"
              >
                <span>{SITE_CONFIG.email}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            {submitted ? (
              <div
                role="status"
                className="p-8 border border-[#7DE8C7]/40 bg-[#0C276B] space-y-5"
              >
                <span className="inline-block px-3 py-1 bg-[#7DE8C7] text-[#071B47] font-mono-tech text-xs font-bold uppercase">
                  Application Received ·{" "}
                  {submitted.delivery === "sent" ? "Emailed to Partner Desk" : "Queued in Portal Log"}
                </span>
                <h3 className="ca-heading-2 text-white m-0">
                  Thanks, {submitted.fullName}.
                </h3>
                <p className="text-[#EAF1FF] leading-relaxed m-0">
                  Your <strong>{submitted.chosenModel}</strong> application from{" "}
                  <strong className="text-white">{submitted.email}</strong> is logged for review at{" "}
                  <strong className="text-white">{SITE_CONFIG.email}</strong> within two business
                  days.
                </p>
                {submitted.delivery === "stored" && (
                  <p className="text-sm text-[#DBEAFE] bg-[#04143D]/70 border border-white/20 p-4 m-0">
                    Note: Outbound transactional email (<code>RESEND_API_KEY</code>) is not yet active
                    on this server, so this application was stored safely in the server intake log.
                    For immediate confirmation,{" "}
                    <a
                      href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                        `Partner Program Application (${submitted.chosenModel}) — ${submitted.fullName}`
                      )}`}
                      className="text-white font-medium underline underline-offset-4"
                    >
                      email {SITE_CONFIG.email} directly
                    </a>
                    .
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="min-h-[44px] px-5 border border-white/30 text-sm text-white hover:border-white rounded-full cursor-pointer"
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-8"
              >
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={botTrap}
                  onChange={(e) => setBotTrap(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="flex flex-col gap-3">
                  <label htmlFor={`${sectionId}-firstName`} className="text-[1rem] text-white">
                    First name *
                  </label>
                  <input
                    id={`${sectionId}-firstName`}
                    type="text"
                    required
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder="Alex"
                    className={UNDERLINE_INPUT}
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label htmlFor={`${sectionId}-lastName`} className="text-[1rem] text-white">
                    Last name *
                  </label>
                  <input
                    id={`${sectionId}-lastName`}
                    type="text"
                    required
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder="Morgan"
                    className={UNDERLINE_INPUT}
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label htmlFor={`${sectionId}-workEmail`} className="text-[1rem] text-white">
                    {variant === "overview" ? "Email *" : "Work email *"}
                  </label>
                  <input
                    id={`${sectionId}-workEmail`}
                    type="email"
                    required
                    value={workEmail}
                    onChange={(e) => setWorkEmail(e.target.value)}
                    placeholder="you@company.com"
                    className={UNDERLINE_INPUT}
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label htmlFor={`${sectionId}-company`} className="text-[1rem] text-white">
                    {variant === "affiliate" ? "Company or agency *" : "Company *"}
                  </label>
                  <input
                    id={`${sectionId}-company`}
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Studio or consultancy"
                    className={UNDERLINE_INPUT}
                  />
                </div>

                {variant === "affiliate" ? (
                  <>
                    <div className="md:col-span-2 flex flex-col gap-3">
                      <label htmlFor={`${sectionId}-web`} className="text-[1rem] text-white">
                        Website or LinkedIn *
                      </label>
                      <input
                        id={`${sectionId}-web`}
                        type="text"
                        required
                        value={websiteOrLinkedin}
                        onChange={(e) => setWebsiteOrLinkedin(e.target.value)}
                        placeholder="https://youragency.com or LinkedIn profile"
                        className={UNDERLINE_INPUT}
                      />
                    </div>

                    <div className="md:col-span-2 flex flex-col gap-3">
                      <span className="text-[1rem] text-white">Which products interest you?</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                        {AFFILIATE_APP_OPTIONS.map((app) => {
                          const checked = interestedApps.includes(app);
                          return (
                            <label
                              key={app}
                              className={`flex items-center gap-3 px-4 py-3 border cursor-pointer transition-colors ${
                                checked
                                  ? "border-white bg-[#06349A] text-white"
                                  : "border-white/25 bg-transparent text-[#DBEAFE] hover:border-white/60"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleApp(app)}
                                className="w-4 h-4 accent-white"
                              />
                              <span className="text-sm font-medium">{app}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    <div className="flex flex-col gap-3">
                      <label htmlFor={`${sectionId}-aud`} className="text-[1rem] text-white">
                        Audience type
                      </label>
                      <select
                        id={`${sectionId}-aud`}
                        value={audienceType}
                        onChange={(e) => setAudienceType(e.target.value)}
                        className={UNDERLINE_SELECT}
                      >
                        <option value="">Select one</option>
                        {AFFILIATE_AUDIENCE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col gap-3">
                      <label htmlFor={`${sectionId}-merch`} className="text-[1rem] text-white">
                        Merchants you work with
                      </label>
                      <select
                        id={`${sectionId}-merch`}
                        value={merchantsRange}
                        onChange={(e) => setMerchantsRange(e.target.value)}
                        className={UNDERLINE_SELECT}
                      >
                        <option value="">Select a range</option>
                        {AFFILIATE_MERCHANT_RANGES.map((rng) => (
                          <option key={rng} value={rng}>
                            {rng}
                          </option>
                        ))}
                      </select>
                    </div>
                  </>
                ) : (
                  <div className="md:col-span-2 flex flex-col gap-3">
                    <label htmlFor={`${sectionId}-country`} className="text-[1rem] text-white">
                      Country / market *
                    </label>
                    <input
                      id={`${sectionId}-country`}
                      type="text"
                      required
                      value={countryMarket}
                      onChange={(e) => setCountryMarket(e.target.value)}
                      placeholder="e.g. United Kingdom, United States, Germany"
                      className={UNDERLINE_INPUT}
                    />
                  </div>
                )}

                {variant === "overview" && (
                  <fieldset className="md:col-span-2 space-y-3 border-0 p-0 m-0">
                    <legend className="text-[1rem] text-white mb-2">Partnership Model *</legend>
                    <div className="flex flex-wrap gap-2.5">
                      {PARTNER_MODEL_OPTIONS.map((opt) => {
                        const selected = model === opt;
                        return (
                          <label
                            key={opt}
                            className={`inline-flex items-center min-h-[42px] px-4 rounded-full border text-sm font-medium cursor-pointer transition-colors ${
                              selected
                                ? "bg-white text-[#071E54] border-white"
                                : "bg-transparent text-[#DBEAFE] border-white/30 hover:border-white"
                            }`}
                          >
                            <input
                              type="radio"
                              name="partnerModel"
                              value={opt}
                              checked={selected}
                              onChange={() => setModel(opt)}
                              className="sr-only"
                            />
                            <span>{opt}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                )}

                <div className="md:col-span-2 flex flex-col gap-3">
                  <label htmlFor={`${sectionId}-notes`} className="text-[1rem] text-white">
                    {variant === "affiliate" ? "Notes (optional)" : notesLabel}
                  </label>
                  <textarea
                    id={`${sectionId}-notes`}
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      variant === "affiliate" ? "Anything else (optional)" : notesPlaceholder
                    }
                    className={`${UNDERLINE_INPUT} min-h-[96px]`}
                  />
                </div>

                {variant === "overview" && (
                  <div className="md:col-span-2 space-y-3 text-sm text-[#DBEAFE]">
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={consentProcess}
                        onChange={(e) => setConsentProcess(e.target.checked)}
                        className="mt-1 w-4 h-4 accent-white shrink-0"
                      />
                      <span>
                        I agree to allow AlgoMinds to store and process my personal data for this
                        application. *
                      </span>
                    </label>
                    <label className="flex items-start gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={consentComms}
                        onChange={(e) => setConsentComms(e.target.checked)}
                        className="mt-1 w-4 h-4 accent-white shrink-0"
                      />
                      <span>I agree to receive partner updates from AlgoMinds.</span>
                    </label>
                  </div>
                )}

                {errorMsg && (
                  <p role="alert" className="md:col-span-2 text-sm text-[#FF8F7D] m-0">
                    {errorMsg}
                  </p>
                )}

                <div className="md:col-span-2 pt-2">
                  <button
                    type="submit"
                    disabled={submitting || !isOverviewReady}
                    className="inline-flex items-center gap-4 min-h-[52px] py-[6px] pl-6 pr-[6px] rounded-full bg-white text-[#071E54] hover:bg-[#EDF3FC] disabled:opacity-50 text-base font-medium transition-colors cursor-pointer"
                  >
                    <span>{submitting ? "Submitting..." : "Apply to the program"}</span>
                    <span className="w-10 h-10 rounded-full bg-[#06349A] text-white inline-flex items-center justify-center">
                      ↗
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right 5 Columns: Sticky Conspire editorial visual card */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 border border-white/15 bg-[#06349A] p-6 md:p-8 space-y-6">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/20">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/brand/algominds-official-wordmark.png"
                alt="AlgoMinds partner application studio header logo"
                width={112}
                height={24}
                loading="lazy"
                className="h-5 w-auto object-contain block"
              />
              <span className="text-xs font-mono-tech uppercase text-[#DBEAFE]">
                Co. No. {SITE_CONFIG.companyNumber}
              </span>
            </div>

            <div className="aspect-[7/5] overflow-hidden bg-[#04143D]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/live/all/ca-apps-brand-hero-window.jpg"
                alt="AlgoMinds partner engineering and digital strategy workspace"
                width={980}
                height={700}
                loading="lazy"
                className="w-full h-full object-cover block"
              />
            </div>

            <div className="text-[1rem] leading-relaxed text-[#EAF1FF] space-y-3">
              {intro}
            </div>

            <div className="pt-4 border-t border-white/20 text-xs font-mono-tech text-[#DBEAFE] space-y-1">
              <p className="m-0">UK: {SITE_CONFIG.locations.uk.address}, {SITE_CONFIG.locations.uk.cityStateZip}</p>
              <p className="m-0">PK: Emirates Tower, M-13, F-7 Markaz, Islamabad</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
