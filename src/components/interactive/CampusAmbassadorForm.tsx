"use client";

import React, { useState } from "react";
import { CAMPUS_AVAILABILITY_OPTIONS } from "@/lib/contact-schema";
import { SITE_CONFIG } from "@/content/site";

const UNDERLINE_INPUT =
  "w-full min-h-[48px] pb-3 bg-transparent border-0 border-b border-white/25 focus:border-white text-[1.125rem] text-white placeholder:text-[#93C5FD]/80 outline-none rounded-none transition-colors";

const UNDERLINE_SELECT =
  "w-full min-h-[48px] pb-3 bg-[#071E54] border-0 border-b border-white/25 focus:border-white text-[1.125rem] text-white outline-none rounded-none cursor-pointer";

export function CampusAmbassadorForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [university, setUniversity] = useState("");
  const [city, setCity] = useState("");
  const [degreeSemester, setDegreeSemester] = useState("");
  const [linkedin, setLinkedin] = useState("");
  const [experience, setExperience] = useState("");
  const [weeklyAvailability, setWeeklyAvailability] = useState<string>(
    CAMPUS_AVAILABILITY_OPTIONS[1]
  );
  const [botTrap, setBotTrap] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<{
    delivery: "sent" | "stored";
    name: string;
    email: string;
    university: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "campus",
          name: name.trim(),
          email: email.trim(),
          whatsapp: whatsapp.trim(),
          university: university.trim(),
          city: city.trim(),
          degreeSemester: degreeSemester.trim(),
          linkedin: linkedin.trim(),
          experience: experience.trim(),
          weeklyAvailability,
          companyWebsiteBotTrap: botTrap,
        }),
      });
      const json = (await res.json()) as {
        ok: boolean;
        delivery?: "sent" | "stored";
        error?: string;
        fieldErrors?: Record<string, string[]>;
      };

      if (!res.ok || !json.ok) {
        const firstFieldErr = json.fieldErrors
          ? Object.values(json.fieldErrors).flat()[0]
          : undefined;
        setErrorMsg(
          firstFieldErr || json.error || "Please review highlighted fields and try again."
        );
        setSubmitting(false);
        return;
      }

      setSubmitted({
        delivery: json.delivery ?? "stored",
        name: name.trim(),
        email: email.trim(),
        university: university.trim(),
      });
    } catch {
      setErrorMsg(
        `Network error while submitting application. You can email ${SITE_CONFIG.email} directly.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="apply" className="bg-[#071E54] text-white py-14 md:py-24">
      <div className="ca-inner">
        {/* Conspire `.ca-contact__head` */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-12 md:mb-16">
          <h2 className="lg:col-span-8 text-[2rem] md:text-[3rem] leading-[1.1] tracking-[-0.03em] text-[#BFDBFE] max-w-[920px] m-0">
            <strong className="font-normal text-white">Represent AlgoMinds.</strong> Lead builder
            communities on your campus.
          </h2>
          <p className="ca-eyebrow lg:col-span-4 lg:pt-1.5 lg:text-right text-[#EAF1FF] order-first lg:order-none m-0">
            Become an Ambassador
          </p>
        </div>

        {/* Conspire `.ca-contact__grid`: Left 7 cols underline form / Right 5 cols studio card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-4 pb-4 mb-10 border-b border-white/20">
              <p className="ca-eyebrow text-[#93C5FD] m-0">Campus Ambassador Application</p>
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
                  {submitted.delivery === "sent" ? "Emailed to Campus Desk" : "Queued in Intake Log"}
                </span>
                <h3 className="ca-heading-2 text-white m-0">
                  Thanks for applying, {submitted.name}!
                </h3>
                <p className="text-[#EAF1FF] leading-relaxed m-0">
                  Your Campus Ambassador application for{" "}
                  <strong className="text-white">{submitted.university}</strong> ({submitted.email})
                  has been logged for review at{" "}
                  <strong className="text-white">{SITE_CONFIG.email}</strong>.
                </p>
                {submitted.delivery === "stored" && (
                  <p className="text-sm text-[#DBEAFE] bg-[#04143D]/70 border border-white/20 p-4 m-0">
                    Note: Outbound email forwarding (<code>RESEND_API_KEY</code>) is not yet enabled on
                    this server, so your submission is safely stored in our server intake log. You can
                    also{" "}
                    <a
                      href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                        `Campus Ambassador Application — ${submitted.name} (${submitted.university})`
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
                  Submit another response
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
                  <label htmlFor="campus-name" className="text-[1rem] text-white">
                    Full Name *
                  </label>
                  <input
                    id="campus-name"
                    type="text"
                    name="name"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ayesha Khan"
                    className={UNDERLINE_INPUT}
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label htmlFor="campus-email" className="text-[1rem] text-white">
                    Email *
                  </label>
                  <input
                    id="campus-email"
                    type="email"
                    name="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@university.edu.pk"
                    className={UNDERLINE_INPUT}
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label htmlFor="campus-whatsapp" className="text-[1rem] text-white">
                    WhatsApp *
                  </label>
                  <input
                    id="campus-whatsapp"
                    type="tel"
                    name="whatsapp"
                    required
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    placeholder="+92 300 0000000"
                    className={UNDERLINE_INPUT}
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label htmlFor="campus-city" className="text-[1rem] text-white">
                    City *
                  </label>
                  <input
                    id="campus-city"
                    type="text"
                    name="city"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Islamabad, Lahore, Karachi, London"
                    className={UNDERLINE_INPUT}
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label htmlFor="campus-university" className="text-[1rem] text-white">
                    University *
                  </label>
                  <input
                    id="campus-university"
                    type="text"
                    name="university"
                    required
                    value={university}
                    onChange={(e) => setUniversity(e.target.value)}
                    placeholder="NUST, FAST-NUCES, LUMS..."
                    className={UNDERLINE_INPUT}
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label htmlFor="campus-degree" className="text-[1rem] text-white">
                    Degree / Semester *
                  </label>
                  <input
                    id="campus-degree"
                    type="text"
                    name="degreeSemester"
                    required
                    value={degreeSemester}
                    onChange={(e) => setDegreeSemester(e.target.value)}
                    placeholder="BS Computer Science · 6th Semester"
                    className={UNDERLINE_INPUT}
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label htmlFor="campus-linkedin" className="text-[1rem] text-white">
                    LinkedIn *
                  </label>
                  <input
                    id="campus-linkedin"
                    type="url"
                    name="linkedin"
                    required
                    value={linkedin}
                    onChange={(e) => setLinkedin(e.target.value)}
                    placeholder="https://linkedin.com/in/yourprofile"
                    className={UNDERLINE_INPUT}
                  />
                </div>

                <div className="flex flex-col gap-3">
                  <label htmlFor="campus-availability" className="text-[1rem] text-white">
                    Weekly Availability *
                  </label>
                  <select
                    id="campus-availability"
                    name="weeklyAvailability"
                    required
                    value={weeklyAvailability}
                    onChange={(e) => setWeeklyAvailability(e.target.value)}
                    className={UNDERLINE_SELECT}
                  >
                    {CAMPUS_AVAILABILITY_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="md:col-span-2 flex flex-col gap-3">
                  <label htmlFor="campus-experience" className="text-[1rem] text-white">
                    Experience &amp; Campus Societies *
                  </label>
                  <textarea
                    id="campus-experience"
                    name="experience"
                    required
                    rows={3}
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder="Share technical projects, student societies, or workshops you have organized"
                    className={`${UNDERLINE_INPUT} min-h-[104px]`}
                  />
                </div>

                {errorMsg && (
                  <p role="alert" className="md:col-span-2 text-sm text-[#FF8F7D] m-0">
                    {errorMsg}
                  </p>
                )}

                <div className="md:col-span-2 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-4 min-h-[52px] py-[6px] pl-6 pr-[6px] rounded-full bg-white text-[#071E54] hover:bg-[#EDF3FC] disabled:opacity-50 text-base font-medium transition-colors cursor-pointer"
                  >
                    <span>
                      {submitting ? "Submitting..." : "Submit Ambassador Application"}
                    </span>
                    <span className="w-10 h-10 rounded-full bg-[#06349A] text-white inline-flex items-center justify-center">
                      ↗
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right 5 Columns: Sticky Conspire editorial studio panel */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 border border-white/15 bg-[#06349A] p-6 md:p-8 space-y-6">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/20">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/brand/algominds-official-wordmark.png"
                alt="AlgoMinds campus ambassador form studio mark"
                width={112}
                height={24}
                loading="lazy"
                className="h-5 w-auto object-contain block"
              />
              <span className="text-xs font-mono-tech uppercase text-[#DBEAFE]">
                Campus Intake
              </span>
            </div>

            <div className="aspect-[7/5] overflow-hidden bg-[#04143D]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/live/work/portfolio-loop-poster.jpg"
                alt="AlgoMinds Pakistan university campus workshop and engineering preview"
                width={980}
                height={700}
                loading="lazy"
                className="w-full h-full object-cover block"
              />
            </div>

            <div className="space-y-3 text-[1rem] text-[#EAF1FF]">
              <p className="m-0">
                All Campus Ambassador applications route directly to our Islamabad &amp; UK studio
                team at <strong className="text-white">{SITE_CONFIG.email}</strong>.
              </p>
              <ul className="space-y-2 m-0 p-0 list-none text-sm text-[#DBEAFE] border-t border-white/20 pt-4">
                <li>✓ Direct mentorship from AlgoMinds engineering &amp; design leads</li>
                <li>✓ Official ambassador completion letter &amp; campus event support</li>
                <li>✓ Priority interviews for summer internships and associate squads</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
