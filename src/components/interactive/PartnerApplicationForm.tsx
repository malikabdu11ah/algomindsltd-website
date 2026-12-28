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

const INPUT_CLASS =
  "w-full min-h-[46px] px-4 py-2.5 bg-white border border-[#C5D4EB] rounded-lg text-[1rem] text-[#071B47] placeholder:text-[#516891]/70 focus:outline-none focus:border-[#06349A] focus:ring-2 focus:ring-[#06349A]/20";

export function PartnerApplicationForm({
  variant,
  defaultModel = "Reseller",
  eyebrow = "Apply",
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
    <section
      id={sectionId}
      className="bg-gradient-to-br from-[#071E54] via-[#071E54] to-[#06349A] text-white py-16 md:py-24"
    >
      <div className="ca-inner">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Pitch Column */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-3 px-3.5 py-2 rounded-full bg-[#06349A] border border-white/25">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/brand/algominds-official-wordmark.png"
                alt="AlgoMinds white lowercase italic wordmark"
                width={96}
                height={20}
                className="h-4 w-auto object-contain block"
              />
              <span className="text-[0.6875rem] font-mono-tech uppercase tracking-[0.06em] text-[#DBEAFE]">
                Partner Desk
              </span>
            </div>

            <p className="ca-eyebrow text-[#93C5FD] m-0">{eyebrow}</p>
            <h2 className="ca-heading-2 text-white m-0">{heading}</h2>
            <div className="text-[1.0625rem] leading-relaxed text-[#E2ECFF] space-y-4">
              {intro}
              <p className="text-sm text-[#BFDBFE] m-0">
                Direct partner desk:{" "}
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-white underline underline-offset-4 hover:text-[#93C5FD]"
                >
                  {SITE_CONFIG.email}
                </a>{" "}
                · Reviewed within 2 business days.
              </p>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 bg-white text-[#071B47] rounded-2xl p-6 sm:p-8 md:p-10 shadow-2xl border border-[#D8E2F0]">
            <h3 className="text-[1.5rem] font-medium tracking-[-0.02em] text-[#071B47] mb-6 m-0">
              {formHeading}
            </h3>

            {submitted ? (
              <div
                role="status"
                className="rounded-xl bg-[#EDF3FC] border border-[#06349A]/25 p-6 space-y-4"
              >
                <span className="inline-block px-3 py-1 rounded-full bg-[#06349A] text-white font-mono-tech text-xs font-semibold uppercase tracking-[0.06em]">
                  Application Received ·{" "}
                  {submitted.delivery === "sent" ? "Emailed to Partner Desk" : "Queued in Portal Log"}
                </span>
                <h4 className="text-2xl font-medium tracking-[-0.02em] text-[#071B47] m-0">
                  Thank you, {submitted.fullName}.
                </h4>
                <p className="text-[1rem] leading-relaxed text-[#1E335C] m-0">
                  Your <strong>{submitted.chosenModel}</strong> application from{" "}
                  <strong>{submitted.email}</strong> has been logged for{" "}
                  <strong>{SITE_CONFIG.email}</strong>.
                </p>
                {submitted.delivery === "stored" && (
                  <p className="text-sm text-[#071B47] bg-white border border-[#C5D4EB] rounded-lg p-3.5 m-0">
                    Note: Outbound email forwarding (<code>RESEND_API_KEY</code>) is not yet enabled on
                    this server, so your submission is stored securely in our request log. For
                    immediate priority review,{" "}
                    <a
                      href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                        `Partner Program Application (${submitted.chosenModel}) — ${submitted.fullName}`
                      )}`}
                      className="text-[#06349A] font-medium underline underline-offset-4"
                    >
                      email {SITE_CONFIG.email} directly
                    </a>
                    .
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="inline-flex items-center min-h-[44px] px-5 rounded-full border border-[#06349A] text-sm font-medium text-[#06349A] hover:bg-[#06349A] hover:text-white transition-colors cursor-pointer"
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Honeypot */}
                <input
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={botTrap}
                  onChange={(e) => setBotTrap(e.target.value)}
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-sm font-medium text-[#071B47]">
                      First name <span className="text-[#06349A]">*</span>
                    </span>
                    <input
                      type="text"
                      required
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="First name"
                      className={INPUT_CLASS}
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-sm font-medium text-[#071B47]">
                      Last name <span className="text-[#06349A]">*</span>
                    </span>
                    <input
                      type="text"
                      required
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Last name"
                      className={INPUT_CLASS}
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-sm font-medium text-[#071B47]">
                      {variant === "overview" ? "Email" : "Work email"}{" "}
                      <span className="text-[#06349A]">*</span>
                    </span>
                    <input
                      type="email"
                      required
                      value={workEmail}
                      onChange={(e) => setWorkEmail(e.target.value)}
                      placeholder="you@company.com"
                      className={INPUT_CLASS}
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-sm font-medium text-[#071B47]">
                      {variant === "affiliate" ? "Company or agency" : "Company"}{" "}
                      <span className="text-[#06349A]">*</span>
                    </span>
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder={
                        variant === "affiliate" ? "Studio or consultancy name" : "Company name"
                      }
                      className={INPUT_CLASS}
                    />
                  </label>
                </div>

                {variant === "affiliate" ? (
                  <>
                    <label className="block space-y-1.5">
                      <span className="text-sm font-medium text-[#071B47]">
                        Website or LinkedIn <span className="text-[#06349A]">*</span>
                      </span>
                      <input
                        type="text"
                        required
                        value={websiteOrLinkedin}
                        onChange={(e) => setWebsiteOrLinkedin(e.target.value)}
                        placeholder="https://youragency.com or LinkedIn URL"
                        className={INPUT_CLASS}
                      />
                    </label>

                    <div className="space-y-2">
                      <span className="block text-sm font-medium text-[#071B47]">
                        Which products interest you?
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {AFFILIATE_APP_OPTIONS.map((app) => {
                          const checked = interestedApps.includes(app);
                          return (
                            <label
                              key={app}
                              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg border cursor-pointer transition-colors ${
                                checked
                                  ? "border-[#06349A] bg-[#EDF3FC] text-[#071B47]"
                                  : "border-[#C5D4EB] bg-white text-[#1E335C]"
                              }`}
                            >
                              <input
                                type="checkbox"
                                checked={checked}
                                onChange={() => toggleApp(app)}
                                className="w-4 h-4 accent-[#06349A]"
                              />
                              <span className="text-sm font-medium">{app}</span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block space-y-1.5">
                        <span className="text-sm font-medium text-[#071B47]">Audience type</span>
                        <select
                          value={audienceType}
                          onChange={(e) => setAudienceType(e.target.value)}
                          className={INPUT_CLASS}
                        >
                          <option value="">Select one</option>
                          {AFFILIATE_AUDIENCE_OPTIONS.map((opt) => (
                            <option key={opt} value={opt}>
                              {opt}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="block space-y-1.5">
                        <span className="text-sm font-medium text-[#071B47]">
                          Merchants you work with
                        </span>
                        <select
                          value={merchantsRange}
                          onChange={(e) => setMerchantsRange(e.target.value)}
                          className={INPUT_CLASS}
                        >
                          <option value="">Select a range</option>
                          {AFFILIATE_MERCHANT_RANGES.map((rng) => (
                            <option key={rng} value={rng}>
                              {rng}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>
                  </>
                ) : (
                  <label className="block space-y-1.5">
                    <span className="text-sm font-medium text-[#071B47]">
                      Country / market <span className="text-[#06349A]">*</span>
                    </span>
                    <input
                      type="text"
                      required
                      value={countryMarket}
                      onChange={(e) => setCountryMarket(e.target.value)}
                      placeholder="e.g. United Kingdom, United States, Germany"
                      className={INPUT_CLASS}
                    />
                  </label>
                )}

                {variant === "overview" && (
                  <fieldset className="space-y-2.5">
                    <legend className="text-sm font-medium text-[#071B47]">
                      Partnership Model <span className="text-[#06349A]">*</span>
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {PARTNER_MODEL_OPTIONS.map((opt) => {
                        const selected = model === opt;
                        return (
                          <label
                            key={opt}
                            className={`inline-flex items-center min-h-[42px] px-4 rounded-full border text-sm font-medium cursor-pointer transition-colors ${
                              selected
                                ? "bg-[#06349A] text-white border-[#06349A]"
                                : "bg-[#F8FBFF] text-[#071B47] border-[#C5D4EB] hover:border-[#06349A]"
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

                <label className="block space-y-1.5">
                  <span className="text-sm font-medium text-[#071B47]">
                    {variant === "affiliate" ? "Notes" : notesLabel}
                  </span>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      variant === "affiliate" ? "Anything else (optional)" : notesPlaceholder
                    }
                    className={`${INPUT_CLASS} min-h-[96px]`}
                  />
                </label>

                {variant === "overview" && (
                  <div className="space-y-2.5 pt-1 text-sm text-[#1E335C]">
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        required
                        checked={consentProcess}
                        onChange={(e) => setConsentProcess(e.target.checked)}
                        className="mt-1 w-4 h-4 accent-[#06349A] shrink-0"
                      />
                      <span>
                        I agree to allow AlgoMinds to store and process my personal data for this
                        application. <span className="text-[#06349A]">*</span>
                      </span>
                    </label>
                    <label className="flex items-start gap-2.5 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={consentComms}
                        onChange={(e) => setConsentComms(e.target.checked)}
                        className="mt-1 w-4 h-4 accent-[#06349A] shrink-0"
                      />
                      <span>I agree to receive partner updates from AlgoMinds.</span>
                    </label>
                  </div>
                )}

                {errorMsg && (
                  <p role="alert" className="text-sm text-[#B91C1C] bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5 m-0">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting || !isOverviewReady}
                  className="w-full min-h-[52px] inline-flex items-center justify-center gap-3 px-6 rounded-full bg-[#06349A] hover:bg-[#071E54] disabled:opacity-50 text-white text-base font-medium transition-colors cursor-pointer"
                >
                  <span>{submitting ? "Submitting..." : "Apply to the program"}</span>
                  <span aria-hidden="true">→</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
