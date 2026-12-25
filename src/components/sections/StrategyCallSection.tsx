"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MEETING_DAYS } from "@/lib/scheduler";
import { PillButton } from "@/components/ui/PillButton";

interface StrategyCallSectionProps {
  compact?: boolean;
  id?: string;
}

export function StrategyCallSection({
  compact = false,
  id = "book-a-call",
}: StrategyCallSectionProps) {
  const [selectedDayId, setSelectedDayId] = useState(MEETING_DAYS[0].id);
  const [showMoreDates, setShowMoreDates] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState(false);

  const visibleDays = showMoreDates ? MEETING_DAYS : MEETING_DAYS.slice(0, 5);
  const activeDay = MEETING_DAYS.find((d) => d.id === selectedDayId) ?? MEETING_DAYS[0];

  const handleConfirm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSlot || !guestName.trim() || !guestEmail.trim()) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "call",
          fullName: guestName.trim(),
          workEmail: guestEmail.trim(),
          meetingDate: activeDay.id,
          meetingTime: selectedSlot,
        }),
      });
      const json = (await res.json()) as { ok: boolean; error?: string };
      if (!res.ok || !json.ok) {
        setSubmitError(json.error || "Unable to reserve slot right now.");
        setSubmitting(false);
        return;
      }
      setConfirmed(true);
    } catch {
      setSubmitError("Network error while confirming Google Meet slot.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id={id}
      className={`${compact ? "py-6" : "py-16 md:py-24 bg-[#EDF3FC] text-[#071B47]"}`}
    >
      <div className={compact ? "" : "ca-inner"}>
        <div className="overflow-hidden border border-[#D8E2F0] bg-white text-[#071B47]">
          {/* Royal Blue Executive Header */}
          <div className="bg-gradient-to-r from-[#071E54] to-[#0A3395] text-white p-6 md:p-12">
            <p className="ca-eyebrow text-[#BFDBFE]">Book a call</p>
            <h2 className="ca-heading-2 mt-2 text-white">
              Thirty minutes with a senior strategist.
            </h2>
            <p className="mt-3 text-[1.0625rem] md:text-[1.125rem] text-[#E2ECFF] max-w-[60ch]">
              On Google Meet, we learn about your store and tell you plainly if we&apos;re the
              right fit.
            </p>
          </div>

          {/* Interactive Pacific Time Scheduler Body */}
          <div className="p-6 md:p-12">
            {confirmed && selectedSlot ? (
              <div className="rounded-2xl bg-[#EDF3FC] border border-[#D8E2F0] p-6 md:p-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EBF1FA] text-[#0A3395] border border-[#0A3395]/20 font-mono-tech text-xs font-semibold uppercase">
                  Google Meet Reserved
                </div>
                <h3 className="ca-heading-3 text-[#071B47]">
                  {activeDay.fullDateLabel} at {selectedSlot} (Pacific Time)
                </h3>
                <p className="text-[1rem] text-[#1E335C] max-w-[60ch]">
                  Your 30-minute strategy session invitation for{" "}
                  <strong className="font-semibold">{guestEmail || "your team"}</strong> is queued
                  with Algominds&apos; senior strategy team. A Google Meet link is prepared in your
                  confirmation preview.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmed(false);
                      setSelectedSlot(null);
                    }}
                    className="min-h-[44px] px-5 rounded-full border border-[#C5D4EB] text-sm font-medium hover:border-[#0A3395] cursor-pointer"
                  >
                    Pick another time
                  </button>
                  <PillButton href="/pages/contact" variant="dark" size="sm">
                    Add Store Notes
                  </PillButton>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                  <div>
                    <h3 className="text-[1.25rem] font-medium text-[#071B47]">Choose a time</h3>
                    <p className="text-sm font-mono-tech text-[#475E88] mt-0.5 tabular-nums">
                      Times shown in America/Los_Angeles (Pacific Time · PT) · 30 min
                    </p>
                  </div>
                  <Link
                    href="/pages/contact#book-a-call"
                    className="text-sm font-mono-tech text-[#0A3395] hover:underline self-start sm:self-auto"
                  >
                    Open the scheduler ↗
                  </Link>
                </div>

                {/* Date Picker Row */}
                <div className="flex flex-wrap gap-3 mb-8" role="radiogroup" aria-label="Select meeting date">
                  {visibleDays.map((day) => {
                    const isSelected = day.id === activeDay.id;
                    return (
                      <button
                        key={day.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => {
                          setSelectedDayId(day.id);
                          setSelectedSlot(null);
                        }}
                        className={`min-w-[104px] min-h-[82px] px-4 py-3 rounded-2xl border flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer tabular-nums ${
                          isSelected
                            ? "bg-[#071E54] text-white border-[#071E54]"
                            : "bg-white text-[#071B47] border-[#D8E2F0] hover:border-[#0A3395]/55"
                        }`}
                      >
                        <span
                          className={`font-mono-tech text-[11px] tracking-wider ${
                            isSelected ? "text-white/70" : "text-[#516891]"
                          }`}
                        >
                          {day.dayShort}
                        </span>
                        <span className="text-[1rem] font-semibold">{day.dateShort}</span>
                        {day.soonest && (
                          <span
                            className={`px-2 py-0.5 rounded-full font-mono-tech text-[10px] uppercase font-semibold ${
                              isSelected
                                ? "bg-white text-[#071E54]"
                                : "bg-[#EBF1FA] text-[#0A3395] border border-[#0A3395]/20"
                            }`}
                          >
                            Soonest
                          </span>
                        )}
                      </button>
                    );
                  })}

                  {!showMoreDates && (
                    <button
                      type="button"
                      onClick={() => setShowMoreDates(true)}
                      className="min-w-[104px] min-h-[82px] px-4 py-3 rounded-2xl border border-dashed border-[#A9BEE0] text-sm font-medium text-[#2C426B] hover:border-[#0A3395] hover:text-[#071B47] cursor-pointer"
                    >
                      More dates
                    </button>
                  )}
                </div>

                {/* Selected Date Time Slots */}
                <div className="space-y-5">
                  <p className="text-[1rem] font-medium text-[#071B47]">{activeDay.fullDateLabel}</p>

                  <div>
                    <p className="ca-eyebrow text-[#0A3395] mb-2.5">Morning (PT)</p>
                    <div className="flex flex-wrap gap-2.5">
                      {activeDay.slots.morning.map((slot) => {
                        const isPicked = selectedSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`min-h-[44px] px-5 rounded-full border font-mono-tech text-sm tabular-nums transition-colors cursor-pointer ${
                              isPicked
                                ? "bg-[#0A3395] text-white border-[#0A3395] font-semibold"
                                : "bg-white text-[#071B47] border-[#C5D4EB] hover:border-[#0A3395]"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <p className="ca-eyebrow text-[#0A3395] mb-2.5">Afternoon (PT)</p>
                    <div className="flex flex-wrap gap-2.5">
                      {activeDay.slots.afternoon.map((slot) => {
                        const isPicked = selectedSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setSelectedSlot(slot)}
                            className={`min-h-[44px] px-5 rounded-full border font-mono-tech text-sm tabular-nums transition-colors cursor-pointer ${
                              isPicked
                                ? "bg-[#0A3395] text-white border-[#0A3395] font-semibold"
                                : "bg-white text-[#071B47] border-[#C5D4EB] hover:border-[#0A3395]"
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Quick Guest Details to Lock Slot */}
                {selectedSlot && (
                  <form
                    onSubmit={handleConfirm}
                    className="mt-8 p-5 rounded-2xl bg-[#EDF3FC] border border-[#D8E2F0] grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
                  >
                    <div className="md:col-span-4">
                      <label
                        htmlFor={`sched-name-${id}`}
                        className="block text-xs font-mono-tech uppercase text-[#405780] mb-1.5"
                      >
                        Your name *
                      </label>
                      <input
                        id={`sched-name-${id}`}
                        type="text"
                        required
                        value={guestName}
                        onChange={(e) => setGuestName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-[#C5D4EB] text-sm outline-none focus:border-[#0A3395]"
                      />
                    </div>
                    <div className="md:col-span-4">
                      <label
                        htmlFor={`sched-email-${id}`}
                        className="block text-xs font-mono-tech uppercase text-[#405780] mb-1.5"
                      >
                        Work email *
                      </label>
                      <input
                        id={`sched-email-${id}`}
                        type="email"
                        required
                        value={guestEmail}
                        onChange={(e) => setGuestEmail(e.target.value)}
                        placeholder="alex@yourbrand.com"
                        className="w-full min-h-[44px] px-3.5 rounded-xl bg-white border border-[#C5D4EB] text-sm outline-none focus:border-[#0A3395]"
                      />
                    </div>
                    <div className="md:col-span-4">
                      <PillButton type="submit" variant="vermilion" className="w-full" disabled={submitting}>
                        {submitting ? "Booking..." : `Confirm ${selectedSlot} PT`}
                      </PillButton>
                    </div>
                    {submitError && (
                      <p role="alert" className="md:col-span-12 text-xs text-[#B3261E] font-medium">
                        {submitError}
                      </p>
                    )}
                  </form>
                )}

                <div className="mt-8 pt-6 border-t border-[#D8E2F0]/80 flex flex-wrap items-center justify-between gap-4 text-sm text-[#33486E]">
                  <p className="m-0">
                    Prefer to write?{" "}
                    <Link href="/pages/contact" className="underline text-[#0A3395] font-medium">
                      Send us a message
                    </Link>{" "}
                    or email{" "}
                    <a
                      href="mailto:hello@algomindsltd.com"
                      className="underline font-medium text-[#071B47]"
                    >
                      hello@algomindsltd.com
                    </a>
                    .
                  </p>
                  <p className="m-0 font-mono-tech text-xs text-[#405780]">
                    Algominds Ltd (Co. 10384104) · UK +44 7999 890118 · PK +92 300 7197859
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
