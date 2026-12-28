"use client";

import React, { useState } from "react";
import { CAMPUS_AVAILABILITY_OPTIONS } from "@/lib/contact-schema";
import { SITE_CONFIG } from "@/content/site";

const FIELD_CLASS =
  "w-full min-h-[46px] px-4 py-2.5 bg-white border border-[#C5D4EB] rounded-lg text-[1rem] text-[#071B47] placeholder:text-[#516891]/70 focus:outline-none focus:border-[#06349A] focus:ring-2 focus:ring-[#06349A]/20";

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
    <section
      id="apply"
      className="bg-gradient-to-br from-[#071E54] via-[#071E54] to-[#06349A] text-white py-16 md:py-24"
    >
      <div className="ca-inner">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Program Overview Callout */}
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
                Campus Intake
              </span>
            </div>

            <p className="ca-eyebrow text-[#93C5FD] m-0">Become an ambassador</p>
            <h2 className="ca-heading-2 text-white m-0">
              Represent AlgoMinds on your campus.
            </h2>
            <p className="text-[1.0625rem] leading-relaxed text-[#E2ECFF] m-0">
              Apply to lead AlgoMinds technical workshops, Figma sessions, and student builder
              communities across your university. All applications are reviewed by our Islamabad &amp;
              UK team at{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="text-white underline underline-offset-4 hover:text-[#93C5FD]"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </p>
            <ul className="space-y-2.5 m-0 p-0 list-none text-sm text-[#DBEAFE]">
              <li>✓ Direct mentorship from AlgoMinds engineering &amp; design leads</li>
              <li>✓ Official ambassador completion letter &amp; hackathon backing</li>
              <li>✓ Priority interview track for paid summer internships</li>
            </ul>
          </div>

          {/* Right 9-Field Application Card */}
          <div className="lg:col-span-7 bg-white text-[#071B47] rounded-2xl p-6 sm:p-8 md:p-10 shadow-2xl border border-[#D8E2F0]">
            <h3 className="text-[1.5rem] font-medium tracking-[-0.02em] text-[#071B47] mb-6 m-0">
              Campus Ambassador Application
            </h3>

            {submitted ? (
              <div
                role="status"
                className="rounded-xl bg-[#EDF3FC] border border-[#06349A]/25 p-6 space-y-4"
              >
                <span className="inline-block px-3 py-1 rounded-full bg-[#06349A] text-white font-mono-tech text-xs font-semibold uppercase tracking-[0.06em]">
                  Application Received ·{" "}
                  {submitted.delivery === "sent" ? "Emailed to Campus Desk" : "Queued in Intake Log"}
                </span>
                <h4 className="text-2xl font-medium tracking-[-0.02em] text-[#071B47] m-0">
                  Thanks for applying, {submitted.name}!
                </h4>
                <p className="text-[1rem] leading-relaxed text-[#1E335C] m-0">
                  We have recorded your Campus Ambassador application for{" "}
                  <strong>{submitted.university}</strong> ({submitted.email}) routed toward{" "}
                  <strong>{SITE_CONFIG.email}</strong>.
                </p>
                {submitted.delivery === "stored" && (
                  <p className="text-sm text-[#071B47] bg-white border border-[#C5D4EB] rounded-lg p-3.5 m-0">
                    Note: Outbound email forwarding (<code>RESEND_API_KEY</code>) is not yet
                    configured on this server, so your application is saved safely in the server log.
                    You can also{" "}
                    <a
                      href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                        `Campus Ambassador Application — ${submitted.name} (${submitted.university})`
                      )}`}
                      className="text-[#06349A] font-medium underline underline-offset-4"
                    >
                      email {SITE_CONFIG.email} directly
                    </a>{" "}
                    anytime.
                  </p>
                )}
                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="inline-flex items-center min-h-[44px] px-5 rounded-full border border-[#06349A] text-sm font-medium text-[#06349A] hover:bg-[#06349A] hover:text-white transition-colors cursor-pointer"
                >
                  Submit another response
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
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
                      Full Name <span className="text-[#06349A]">*</span>
                    </span>
                    <input
                      type="text"
                      name="name"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Ayesha Khan"
                      className={FIELD_CLASS}
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-sm font-medium text-[#071B47]">
                      Email Address <span className="text-[#06349A]">*</span>
                    </span>
                    <input
                      type="email"
                      name="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@university.edu.pk"
                      className={FIELD_CLASS}
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-sm font-medium text-[#071B47]">
                      WhatsApp Number <span className="text-[#06349A]">*</span>
                    </span>
                    <input
                      type="tel"
                      name="whatsapp"
                      required
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="+92 300 0000000"
                      className={FIELD_CLASS}
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-sm font-medium text-[#071B47]">
                      City <span className="text-[#06349A]">*</span>
                    </span>
                    <input
                      type="text"
                      name="city"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Islamabad, Lahore, London"
                      className={FIELD_CLASS}
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-sm font-medium text-[#071B47]">
                      University <span className="text-[#06349A]">*</span>
                    </span>
                    <input
                      type="text"
                      name="university"
                      required
                      value={university}
                      onChange={(e) => setUniversity(e.target.value)}
                      placeholder="e.g. NUST, FAST-NUCES, LUMS"
                      className={FIELD_CLASS}
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-sm font-medium text-[#071B47]">
                      Degree &amp; Current Semester <span className="text-[#06349A]">*</span>
                    </span>
                    <input
                      type="text"
                      name="degreeSemester"
                      required
                      value={degreeSemester}
                      onChange={(e) => setDegreeSemester(e.target.value)}
                      placeholder="e.g. BS Computer Science · 6th Semester"
                      className={FIELD_CLASS}
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-sm font-medium text-[#071B47]">
                      LinkedIn Profile URL <span className="text-[#06349A]">*</span>
                    </span>
                    <input
                      type="url"
                      name="linkedin"
                      required
                      value={linkedin}
                      onChange={(e) => setLinkedin(e.target.value)}
                      placeholder="https://linkedin.com/in/yourprofile"
                      className={FIELD_CLASS}
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-sm font-medium text-[#071B47]">
                      Weekly Availability <span className="text-[#06349A]">*</span>
                    </span>
                    <select
                      name="weeklyAvailability"
                      required
                      value={weeklyAvailability}
                      onChange={(e) => setWeeklyAvailability(e.target.value)}
                      className={FIELD_CLASS}
                    >
                      {CAMPUS_AVAILABILITY_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-sm font-medium text-[#071B47]">
                    Relevant Experience &amp; Campus Societies <span className="text-[#06349A]">*</span>
                  </span>
                  <textarea
                    name="experience"
                    required
                    rows={3}
                    value={experience}
                    onChange={(e) => setExperience(e.target.value)}
                    placeholder="Share technical projects, coding/design societies, or campus events you have organized"
                    className={`${FIELD_CLASS} min-h-[104px]`}
                  />
                </label>

                {errorMsg && (
                  <p role="alert" className="text-sm text-[#B91C1C] bg-red-50 border border-red-200 rounded-lg px-3.5 py-2.5 m-0">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full min-h-[52px] inline-flex items-center justify-center gap-3 px-6 rounded-full bg-[#06349A] hover:bg-[#071E54] disabled:opacity-50 text-white text-base font-medium transition-colors cursor-pointer"
                >
                  <span>
                    {submitting ? "Submitting..." : "Submit Ambassador Application"}
                  </span>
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
