"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { useSite } from "@/components/providers/SiteProviders";

export function AccessibilityDrawer() {
  const { a11yOpen, setA11yOpen, a11y, updateA11y, resetA11y } = useSite();

  useEffect(() => {
    if (!a11yOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setA11yOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [a11yOpen, setA11yOpen]);

  return (
    <>
      {a11yOpen && (
        <div className="fixed inset-0 z-50 flex justify-start">
          <div
            aria-hidden="true"
            onClick={() => setA11yOpen(false)}
            className="fixed inset-0 bg-[#04143D]/60 backdrop-blur-xs"
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="WCAG 2.1 Accessibility Preferences"
            className="relative z-10 w-[min(92vw,380px)] h-full bg-white text-[#071B47] shadow-2xl border-r border-[#D8E2F0] p-6 overflow-y-auto flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-[#D8E2F0] pb-4">
                <div>
                  <p className="ca-eyebrow text-[#0A3395]">WCAG 2.1 AA Controls</p>
                  <h2 className="text-xl font-medium mt-1">Accessibility Settings</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setA11yOpen(false)}
                  aria-label="Close accessibility settings"
                  className="w-11 h-11 rounded-full border border-[#D8E2F0] flex items-center justify-center cursor-pointer hover:bg-[#EDF3FC]"
                >
                  ✕
                </button>
              </div>

              {/* Text Scale */}
              <div>
                <p className="text-sm font-medium text-[#071B47] mb-2.5">Text Size Scale</p>
                <div className="grid grid-cols-3 gap-2">
                  {([100, 112, 125] as const).map((scale) => (
                    <button
                      key={scale}
                      type="button"
                      onClick={() => updateA11y({ textScale: scale })}
                      className={`min-h-[44px] rounded-xl border font-mono-tech text-sm tabular-nums cursor-pointer ${
                        a11y.textScale === scale
                          ? "bg-[#071E54] text-white border-[#071E54]"
                          : "bg-[#EDF3FC] text-[#071B47] border-[#D8E2F0]"
                      }`}
                    >
                      {scale}%
                    </button>
                  ))}
                </div>
              </div>

              {/* Toggles */}
              <div className="space-y-3">
                <button
                  type="button"
                  aria-pressed={a11y.highContrast}
                  onClick={() => updateA11y({ highContrast: !a11y.highContrast })}
                  className="w-full min-h-[52px] px-4 rounded-xl border border-[#D8E2F0] flex items-center justify-between text-left cursor-pointer hover:bg-[#EDF3FC]"
                >
                  <span>High Contrast Mode</span>
                  <span className="font-mono-tech text-xs px-2.5 py-1 rounded-full bg-[#0A3395] text-white">
                    {a11y.highContrast ? "ON" : "OFF"}
                  </span>
                </button>

                <button
                  type="button"
                  aria-pressed={a11y.reducedMotion}
                  onClick={() => updateA11y({ reducedMotion: !a11y.reducedMotion })}
                  className="w-full min-h-[52px] px-4 rounded-xl border border-[#D8E2F0] flex items-center justify-between text-left cursor-pointer hover:bg-[#EDF3FC]"
                >
                  <span>Pause Motion &amp; Marquees</span>
                  <span className="font-mono-tech text-xs px-2.5 py-1 rounded-full bg-[#0A3395] text-white">
                    {a11y.reducedMotion ? "ON" : "OFF"}
                  </span>
                </button>

                <button
                  type="button"
                  aria-pressed={a11y.highlightLinks}
                  onClick={() => updateA11y({ highlightLinks: !a11y.highlightLinks })}
                  className="w-full min-h-[52px] px-4 rounded-xl border border-[#D8E2F0] flex items-center justify-between text-left cursor-pointer hover:bg-[#EDF3FC]"
                >
                  <span>Underline All Links</span>
                  <span className="font-mono-tech text-xs px-2.5 py-1 rounded-full bg-[#0A3395] text-white">
                    {a11y.highlightLinks ? "ON" : "OFF"}
                  </span>
                </button>
              </div>
            </div>

            <div className="pt-6 border-t border-[#D8E2F0] space-y-3">
              <button
                type="button"
                onClick={resetA11y}
                className="w-full min-h-[44px] rounded-full border border-[#C5D4EB] text-sm font-medium hover:bg-[#EDF3FC] cursor-pointer"
              >
                Reset Preferences
              </button>
              <Link
                href="/pages/accessibility-statement"
                onClick={() => setA11yOpen(false)}
                className="block text-center text-sm text-[#0A3395] hover:underline"
              >
                Read Algominds Accessibility Statement ↗
              </Link>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
