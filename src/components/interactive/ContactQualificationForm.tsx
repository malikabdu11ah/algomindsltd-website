"use client";

import React, { Suspense, useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  ANNUAL_REVENUE_OPTIONS,
  CURRENT_PLATFORM_OPTIONS,
  ERP_OPTIONS,
  HEAR_ABOUT_US_OPTIONS,
  LOOKING_FOR_OPTIONS,
  PAID_MEDIA_SPEND_OPTIONS,
  PROJECT_BUDGET_OPTIONS,
  TIMELINE_OPTIONS,
  contactFormSchema,
  type ContactFormValues,
} from "@/lib/contact-schema";
import { StrategyCallSection } from "@/components/sections/StrategyCallSection";
import { PillButton } from "@/components/ui/PillButton";

function StoreQueryParamSync({ onStore }: { onStore: (value: string) => void }) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const storeParam = searchParams.get("store");
    if (storeParam) {
      onStore(storeParam);
    }
  }, [searchParams, onStore]);

  return null;
}

export function ContactQualificationForm() {
  const [submittedData, setSubmittedData] = useState<ContactFormValues | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [deliveryMode, setDeliveryMode] = useState<"sent" | "stored" | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [buildSliderK, setBuildSliderK] = useState<number>(35);
  const [monthlySliderK, setMonthlySliderK] = useState<number>(10);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: "",
      workEmail: "",
      storeUrl: "",
      problemSummary: "",
      companyWebsiteBotTrap: "",
    },
  });

  const applyStoreParam = useCallback(
    (storeParam: string) => {
      setValue("storeUrl", storeParam);
    },
    [setValue],
  );

  const lookingForValue = watch("lookingFor");
  const isFractional = lookingForValue === "An ongoing senior team (fractional)";

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitting(true);
    setSubmitError(null);
    const payload = {
      ...values,
      buildBudgetSlider: isFractional ? undefined : buildSliderK,
      monthlyBudgetSlider: isFractional ? monthlySliderK : undefined,
      kind: "brief",
    };

    try {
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
        setSubmitError(json.error || "Unable to submit brief right now. Please try again.");
        setSubmitting(false);
        return;
      }
      setDeliveryMode(json.delivery ?? "sent");
      setSubmittedData(values);
    } catch {
      setSubmitError("Network error while sending brief. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <Suspense fallback={null}>
        <StoreQueryParamSync onStore={applyStoreParam} />
      </Suspense>
      <section className="bg-[#071E54] text-white py-12 md:py-20">
        <div className="ca-inner">
          {/* Live `.ca-contact__head` */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-14 md:mb-16">
            <h1 className="lg:col-span-8 text-[2rem] md:text-[3rem] leading-[1.1] tracking-[-0.03em] text-[#BFDBFE] max-w-[920px] m-0">
              <strong className="font-normal text-white">Hire a Shopify agency.</strong> We
              diagnose before we prescribe.
            </h1>
            <p className="ca-eyebrow lg:col-span-4 lg:pt-1.5 lg:text-right text-[#EAF1FF] order-first lg:order-none m-0">
              A senior leader reads every inquiry
            </p>
          </div>

          {/* Live `.ca-contact__grid` */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-6 items-start">
            {/* Left 7 Columns */}
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 mb-10 border-b border-white/20">
                <p className="ca-eyebrow text-[#93C5FD] m-0">Send us a message</p>
                <a
                  href="#book-a-call"
                  className="inline-flex items-center gap-2 text-white underline underline-offset-4 decoration-1 hover:decoration-2"
                >
                  <span>Book a call instead</span>
                  <span aria-hidden="true">↓</span>
                </a>
              </div>

              {submittedData ? (
                <div role="status" className="p-8 border border-[#7DE8C7]/40 bg-[#0C276B] space-y-5">
                  <span className="inline-block px-3 py-1 bg-[#7DE8C7] text-[#071B47] font-mono-tech text-xs font-bold uppercase">
                    Brief Received ·{" "}
                    {deliveryMode === "stored" ? "Queued Safely" : "Sent to Senior Team"}
                  </span>
                  <h2 className="ca-heading-2 text-white">
                    Thanks, {submittedData.fullName}. We&apos;re reviewing your brief.
                  </h2>
                  <p className="text-[#EAF1FF] leading-relaxed">
                    Our senior Algominds strategy team will respond directly to{" "}
                    <strong className="text-white">{submittedData.workEmail}</strong> within one
                    business day with honest diagnostic notes and next steps — or call UK{" "}
                    <a href="tel:+447999890118" className="underline text-white">
                      +44 7999 890118
                    </a>{" "}
                    / PK{" "}
                    <a href="tel:+923007197859" className="underline text-white">
                      +92 300 7197859
                    </a>
                    .
                  </p>
                  <div className="p-4 bg-[#04143D]/55 border border-white/15 font-mono-tech text-xs space-y-1.5 text-[#EAF1FF]">
                    <p>Interest: {submittedData.lookingFor}</p>
                    <p>
                      Revenue: {submittedData.annualRevenue} · Platform:{" "}
                      {submittedData.currentPlatform}
                    </p>
                    <p>
                      ERP: {submittedData.erpSystem} · Timeline: {submittedData.timeline}
                    </p>
                    <p>
                      Budget slider:{" "}
                      {isFractional ? `$${monthlySliderK}K/mo` : `$${buildSliderK}K build`}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="min-h-[44px] px-5 border border-white/25 text-sm cursor-pointer hover:border-white rounded-full"
                    >
                      Edit brief details
                    </button>
                    <a
                      href="#book-a-call"
                      className="inline-flex items-center min-h-[44px] px-5 bg-white text-[#071E54] text-sm font-medium rounded-full"
                    >
                      Reserve Google Meet slot ↓
                    </a>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit(onSubmit)}
                  noValidate
                  className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8"
                >
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="company-bot-trap">Leave this empty</label>
                    <input
                      id="company-bot-trap"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      {...register("companyWebsiteBotTrap")}
                    />
                  </div>

                  {/* Full name & Work email */}
                  <div className="flex flex-col gap-3">
                    <label htmlFor="fullName" className="text-[1rem] text-white">
                      Full name
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      placeholder="Jordan Lee"
                      {...register("fullName")}
                      className="w-full min-h-[48px] pb-3 bg-transparent border-0 border-b border-white/20 focus:border-white text-[1.125rem] text-white placeholder:text-[#93C5FD] outline-none rounded-none"
                    />
                    {errors.fullName && (
                      <p className="text-xs text-[#FF8F7D] m-0">{errors.fullName.message}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3">
                    <label htmlFor="workEmail" className="text-[1rem] text-white">
                      Work email
                    </label>
                    <input
                      id="workEmail"
                      type="email"
                      placeholder="jordan@brand.com"
                      {...register("workEmail")}
                      className="w-full min-h-[48px] pb-3 bg-transparent border-0 border-b border-white/20 focus:border-white text-[1.125rem] text-white placeholder:text-[#93C5FD] outline-none rounded-none"
                    />
                    {errors.workEmail && (
                      <p className="text-xs text-[#FF8F7D] m-0">{errors.workEmail.message}</p>
                    )}
                  </div>

                  <div className="md:col-span-2 flex flex-col gap-3">
                    <label htmlFor="storeUrl" className="text-[1rem] text-white">
                      Store URL (optional)
                    </label>
                    <input
                      id="storeUrl"
                      type="text"
                      placeholder="https://yourbrand.com"
                      {...register("storeUrl")}
                      className="w-full min-h-[48px] pb-3 bg-transparent border-0 border-b border-white/20 focus:border-white text-[1.125rem] text-white placeholder:text-[#93C5FD] outline-none rounded-none"
                    />
                  </div>

                  {/* Looking for & Annual revenue */}
                  <div className="flex flex-col gap-3">
                    <label htmlFor="lookingFor" className="text-[1rem] text-white">
                      What are you looking for?
                    </label>
                    <select
                      id="lookingFor"
                      {...register("lookingFor")}
                      className="w-full min-h-[48px] pb-3 bg-[#071E54] border-0 border-b border-white/20 focus:border-white text-[1.125rem] text-white outline-none rounded-none cursor-pointer"
                    >
                      <option value="">Select</option>
                      {LOOKING_FOR_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.lookingFor && (
                      <p className="text-xs text-[#FF8F7D] m-0">{errors.lookingFor.message}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3">
                    <label htmlFor="annualRevenue" className="text-[1rem] text-white">
                      Annual revenue
                    </label>
                    <select
                      id="annualRevenue"
                      {...register("annualRevenue")}
                      className="w-full min-h-[48px] pb-3 bg-[#071E54] border-0 border-b border-white/20 focus:border-white text-[1.125rem] text-white outline-none rounded-none cursor-pointer"
                    >
                      <option value="">Select</option>
                      {ANNUAL_REVENUE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.annualRevenue && (
                      <p className="text-xs text-[#FF8F7D] m-0">{errors.annualRevenue.message}</p>
                    )}
                  </div>

                  {/* Live Dynamic Budget Slider */}
                  <div className="md:col-span-2 flex flex-col gap-3">
                    {isFractional ? (
                      <>
                        <div className="flex items-baseline justify-between gap-4">
                          <label htmlFor="monthly-budget-slider" className="text-[1rem] text-white">
                            Monthly budget
                          </label>
                          <span className="text-[1.125rem] text-white tabular-nums">
                            ${monthlySliderK}K{monthlySliderK >= 20 ? "+" : ""} a month
                          </span>
                        </div>
                        <input
                          id="monthly-budget-slider"
                          type="range"
                          min={6}
                          max={20}
                          step={1}
                          value={monthlySliderK}
                          onChange={(e) => setMonthlySliderK(Number(e.target.value))}
                          className="w-full accent-white cursor-pointer"
                        />
                        <div className="flex justify-between text-sm text-[#93C5FD]">
                          <span>$6K</span>
                          <span>$20K+</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex items-baseline justify-between gap-4">
                          <label htmlFor="build-budget-slider" className="text-[1rem] text-white">
                            Build budget
                          </label>
                          <span className="text-[1.125rem] text-white tabular-nums">
                            ${buildSliderK}K{buildSliderK >= 100 ? "+" : ""}
                          </span>
                        </div>
                        <input
                          id="build-budget-slider"
                          type="range"
                          min={15}
                          max={100}
                          step={5}
                          value={buildSliderK}
                          onChange={(e) => setBuildSliderK(Number(e.target.value))}
                          className="w-full accent-white cursor-pointer"
                        />
                        <div className="flex justify-between text-sm text-[#93C5FD]">
                          <span>$15K</span>
                          <span>$100K+</span>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Project budget & Monthly paid media */}
                  <div className="flex flex-col gap-3">
                    <label htmlFor="projectBudget" className="text-[1rem] text-white">
                      Project budget
                    </label>
                    <select
                      id="projectBudget"
                      {...register("projectBudget")}
                      className="w-full min-h-[48px] pb-3 bg-[#071E54] border-0 border-b border-white/20 focus:border-white text-[1.125rem] text-white outline-none rounded-none cursor-pointer"
                    >
                      <option value="">Select</option>
                      {PROJECT_BUDGET_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.projectBudget && (
                      <p className="text-xs text-[#FF8F7D] m-0">{errors.projectBudget.message}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3">
                    <label htmlFor="paidMediaSpend" className="text-[1rem] text-white">
                      Monthly paid media spend
                    </label>
                    <select
                      id="paidMediaSpend"
                      {...register("paidMediaSpend")}
                      className="w-full min-h-[48px] pb-3 bg-[#071E54] border-0 border-b border-white/20 focus:border-white text-[1.125rem] text-white outline-none rounded-none cursor-pointer"
                    >
                      <option value="">Select</option>
                      {PAID_MEDIA_SPEND_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.paidMediaSpend && (
                      <p className="text-xs text-[#FF8F7D] m-0">{errors.paidMediaSpend.message}</p>
                    )}
                  </div>

                  {/* Current platform & Timeline */}
                  <div className="flex flex-col gap-3">
                    <label htmlFor="currentPlatform" className="text-[1rem] text-white">
                      Current platform
                    </label>
                    <select
                      id="currentPlatform"
                      {...register("currentPlatform")}
                      className="w-full min-h-[48px] pb-3 bg-[#071E54] border-0 border-b border-white/20 focus:border-white text-[1.125rem] text-white outline-none rounded-none cursor-pointer"
                    >
                      <option value="">Select</option>
                      {CURRENT_PLATFORM_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.currentPlatform && (
                      <p className="text-xs text-[#FF8F7D] m-0">{errors.currentPlatform.message}</p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3">
                    <label htmlFor="timeline" className="text-[1rem] text-white">
                      Timeline
                    </label>
                    <select
                      id="timeline"
                      {...register("timeline")}
                      className="w-full min-h-[48px] pb-3 bg-[#071E54] border-0 border-b border-white/20 focus:border-white text-[1.125rem] text-white outline-none rounded-none cursor-pointer"
                    >
                      <option value="">Select</option>
                      {TIMELINE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.timeline && (
                      <p className="text-xs text-[#FF8F7D] m-0">{errors.timeline.message}</p>
                    )}
                  </div>

                  {/* ERP */}
                  <div className="flex flex-col gap-3">
                    <label htmlFor="erpSystem" className="text-[1rem] text-white">
                      ERP / back-office
                    </label>
                    <select
                      id="erpSystem"
                      {...register("erpSystem")}
                      className="w-full min-h-[48px] pb-3 bg-[#071E54] border-0 border-b border-white/20 focus:border-white text-[1.125rem] text-white outline-none rounded-none cursor-pointer"
                    >
                      <option value="">Select</option>
                      {ERP_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.erpSystem && (
                      <p className="text-xs text-[#FF8F7D] m-0">{errors.erpSystem.message}</p>
                    )}
                  </div>

                  {/* Hear about us */}
                  <div className="flex flex-col gap-3">
                    <label htmlFor="hearAboutUs" className="text-[1rem] text-white">
                      How did you hear about us?
                    </label>
                    <select
                      id="hearAboutUs"
                      {...register("hearAboutUs")}
                      className="w-full min-h-[48px] pb-3 bg-[#071E54] border-0 border-b border-white/20 focus:border-white text-[1.125rem] text-white outline-none rounded-none cursor-pointer"
                    >
                      <option value="">Select</option>
                      {HEAR_ABOUT_US_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.hearAboutUs && (
                      <p className="text-xs text-[#FF8F7D] m-0">{errors.hearAboutUs.message}</p>
                    )}
                  </div>

                  {/* Summary */}
                  <div className="md:col-span-2 flex flex-col gap-3">
                    <label htmlFor="problemSummary" className="text-[1rem] text-white">
                      What problems is the business facing?
                    </label>
                    <textarea
                      id="problemSummary"
                      rows={6}
                      placeholder="What's getting in the way right now, and what good would look like."
                      {...register("problemSummary")}
                      className="w-full min-h-[200px] p-4 bg-transparent border border-white/20 focus:border-white text-[1.125rem] text-white placeholder:text-[#93C5FD] outline-none rounded-none resize-y"
                    />
                    {errors.problemSummary && (
                      <p className="text-xs text-[#FF8F7D] m-0">{errors.problemSummary.message}</p>
                    )}
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="md:col-span-2 p-4 border border-[#FF8F7D]/60 text-[#FF8F7D] text-sm"
                    >
                      {submitError}
                    </div>
                  )}

                  <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2">
                    <p className="text-[1rem] text-[#EAF1FF] m-0 flex-1 min-w-[260px]">
                      What you share here shapes the first call. We don&apos;t use it for anything
                      else.
                    </p>
                    <PillButton type="submit" variant="light" disabled={submitting}>
                      {submitting ? "Sending..." : "Send Message"}
                    </PillButton>
                  </div>
                </form>
              )}

              {/* Bottom Nudge Divider */}
              <a
                href="#book-a-call"
                className="group flex items-center justify-between gap-6 mt-16 md:mt-24 pt-8 md:pt-10 border-t border-white/20 text-[1.5rem] md:text-[2rem] leading-[1.15] tracking-[-0.03em] text-white no-underline"
              >
                <span>
                  <span className="text-[#BFDBFE]">Rather talk it through?</span> Book a call below.
                </span>
                <span
                  aria-hidden="true"
                  className="shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-full border border-white/20 grid place-items-center group-hover:bg-white group-hover:text-[#071E54] transition-colors"
                >
                  ↓
                </span>
              </a>
            </div>

            {/* Right 4 Columns (col 9-12) */}
            <aside className="lg:col-start-9 lg:col-span-4 flex flex-col gap-10">
              {/* Direct Algominds Contacts & Registered Offices */}
              <div className="p-6 md:p-7 border border-white/20 bg-white/[0.03] space-y-5">
                <div>
                  <p className="ca-eyebrow text-[#93C5FD] mb-1">Algominds Ltd</p>
                  <p className="text-xs font-mono-tech text-[#93C5FD] m-0">
                    Company Number 10384104
                  </p>
                </div>

                <div className="space-y-2.5 text-sm border-t border-white/15 pt-4">
                  <div>
                    <span className="text-[#BFDBFE] block text-xs uppercase font-mono-tech">
                      Direct Email
                    </span>
                    <a
                      href="mailto:hello@algomindsltd.com"
                      className="text-white hover:underline block mt-0.5"
                    >
                      hello@algomindsltd.com
                    </a>
                  </div>
                  <div>
                    <span className="text-[#BFDBFE] block text-xs uppercase font-mono-tech">
                      Careers
                    </span>
                    <a
                      href="mailto:careers@algomindsltd.com"
                      className="text-[#F0F6FF] hover:text-white hover:underline block mt-0.5"
                    >
                      careers@algomindsltd.com
                    </a>
                  </div>
                  <div className="grid grid-cols-2 gap-3 pt-1">
                    <div>
                      <span className="text-[#BFDBFE] block text-xs uppercase font-mono-tech">
                        Phone (UK)
                      </span>
                      <a
                        href="tel:+447999890118"
                        className="text-white hover:underline block mt-0.5 font-mono-tech text-xs"
                      >
                        +44 7999 890118
                      </a>
                    </div>
                    <div>
                      <span className="text-[#BFDBFE] block text-xs uppercase font-mono-tech">
                        Phone (PK)
                      </span>
                      <a
                        href="tel:+923007197859"
                        className="text-white hover:underline block mt-0.5 font-mono-tech text-xs"
                      >
                        +92 300 7197859
                      </a>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 text-xs leading-relaxed text-[#E2ECFF] border-t border-white/15 pt-4">
                  <div>
                    <strong className="text-white font-medium block">
                      Registered Office (United Kingdom)
                    </strong>
                    52a Westerham Road, Sevenoaks, England, TN13 2PZ
                  </div>
                  <div>
                    <strong className="text-white font-medium block">
                      Islamabad Office (Pakistan)
                    </strong>
                    <a
                      href="https://www.google.com/search?q=%D8%A7%D9%84%DA%AF%D9%88%D9%85%D8%A7%D8%A6%D9%86%DA%88%D8%B2+%D8%A7%DB%8C%D9%84+%D8%A7%DB%8C%D9%84+%D8%B3%DB%8C+algominds+llc+address&ludocid=15380817782804955867"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#EAF1FF] hover:text-white underline underline-offset-2"
                    >
                      2nd &amp; 3rd Floor, Emirates Tower, M-13, Bhittai Road, Sector F-7 Markaz,
                      Islamabad, 44210
                    </a>
                  </div>
                </div>
              </div>

              {/* Crisp White Speech Bubble Quote (`ca-contact__quote`) */}
              <div className="relative flex flex-col gap-6 mb-3 p-6 bg-white text-[#071E54] ca-contact-speech-tail">
                <blockquote className="m-0 text-[1.25rem] md:text-[1.5rem] leading-[1.3] tracking-[-0.03em]">
                  We literally would not be where we are today if it weren&apos;t for Algominds. I
                  cannot recommend them enough.
                </blockquote>
                <div className="flex flex-wrap items-center gap-1.5 text-[1rem] leading-[1.15] tracking-[-0.02em]">
                  <span className="px-1 min-w-[28px] text-center bg-[#071E54] text-white font-medium">
                    +7
                  </span>{" "}
                  <span>years working together · BodyBio</span>
                </div>
              </div>

              {/* Zia Tile Case Card */}
              <div className="flex flex-col items-start">
                <div className="w-full aspect-[7/5] overflow-hidden mb-6 bg-[#0A3395]/15">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/live/pages/zia-tile-card.jpg"
                    alt="Zia Tile bespoke tile storefront showcase by AlgoMinds"
                    className="w-full h-full object-cover block"
                  />
                </div>
                <p className="ca-eyebrow text-[#EAF1FF] mb-4">Case study</p>
                <h2 className="text-[1.75rem] md:text-[2.25rem] leading-[1.1] tracking-[-0.03em] text-white mb-3 m-0">
                  Zia Tile
                </h2>
                <p className="w-full pb-6 border-b border-white/20 text-[#EAF1FF] m-0">
                  Six years working together. Daily development on the store, plus custom apps for
                  their B2B trade program and LTL freight shipping.
                </p>
                <Link
                  href="/blogs/work/zia-tile"
                  className="mt-6 self-end inline-flex items-center gap-4 min-h-[42px] py-[5px] pl-4 pr-[5px] border border-white/30 rounded-full text-white text-[1.125rem] hover:bg-white/10 transition-colors"
                >
                  <span>View Case Study</span>
                  <span className="w-8 h-8 rounded-full bg-white text-[#071E54] inline-flex items-center justify-center">
                    ↗
                  </span>
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <StrategyCallSection />
    </>
  );
}
