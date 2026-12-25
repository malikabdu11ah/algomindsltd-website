"use client";

import React from "react";
import { m, useMotionValue, useSpring, useTransform } from "motion/react";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

interface DeviceStageProps {
  client: string;
  liveUrlLabel: string;
  desktopImage: string;
  mobileImage: string;
  tint: string;
  active?: boolean;
  alt?: string;
  eager?: boolean;
  className?: string;
}

/**
 * Interactive dual desktop + mobile frame stage with pointer depth parallax, matching live algomindsltd.com showcase proportions.
 */
export function DeviceStage({
  client,
  liveUrlLabel,
  desktopImage,
  mobileImage,
  tint,
  active = true,
  alt = "",
  eager = false,
  className = "",
}: DeviceStageProps) {
  const reduced = usePrefersReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 90, damping: 18, mass: 0.6 });
  const sy = useSpring(py, { stiffness: 90, damping: 18, mass: 0.6 });
  const deskX = useTransform(sx, (v) => v * -10);
  const deskY = useTransform(sy, (v) => v * -7);
  const phoneX = useTransform(sx, (v) => v * 22);
  const phoneY = useTransform(sy, (v) => v * 16);
  const loading = eager ? "eager" : "lazy";

  return (
    <div
      onPointerMove={(e) => {
        if (reduced || e.pointerType !== "mouse") return;
        const rect = e.currentTarget.getBoundingClientRect();
        px.set((e.clientX - rect.left) / rect.width - 0.5);
        py.set((e.clientY - rect.top) / rect.height - 0.5);
      }}
      onPointerLeave={() => {
        px.set(0);
        py.set(0);
      }}
      style={{ backgroundColor: tint }}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Desktop Window */}
      <m.div style={{ x: deskX, y: deskY }} className="absolute left-[6%] top-[10%] w-[82%]">
        <m.div
          initial={false}
          animate={active || reduced ? { y: 0, scale: 1 } : { y: 34, scale: 0.97 }}
          transition={{ duration: reduced ? 0 : 0.85, ease: EASE }}
          className="rounded-[10px] overflow-hidden bg-white shadow-[0_30px_70px_-24px_rgba(0,0,0,0.45),0_4px_14px_-4px_rgba(0,0,0,0.2)]"
        >
          <div className="h-6 md:h-7 px-3 flex items-center gap-1.5 bg-[#EDF3FC] border-b border-[#D8E2F0]/80">
            {[0, 1, 2].map((dot) => (
              <span key={dot} aria-hidden="true" className="w-2 h-2 rounded-full bg-[#0A3395]/15" />
            ))}
            <span
              aria-hidden="true"
              className="mx-auto pr-8 font-mono-tech text-[10px] text-[#405780] truncate"
            >
              {liveUrlLabel}
            </span>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={desktopImage}
            alt={alt || `${client} desktop storefront preview`}
            width={1440}
            height={900}
            loading={loading}
            decoding="async"
            className="block w-full h-auto"
          />
        </m.div>
      </m.div>

      {/* Mobile Viewport Overhang */}
      <m.div
        style={{ x: phoneX, y: phoneY }}
        className="absolute right-[5%] bottom-[-5%] w-[23%] min-w-[84px]"
      >
        <m.div
          initial={false}
          animate={active || reduced ? { y: 0 } : { y: 90 }}
          transition={{
            duration: reduced ? 0 : 1.0,
            delay: active && !reduced ? 0.08 : 0,
            ease: EASE,
          }}
          className="rounded-[13%/6.2%] bg-[#071E54] p-[3.2%] shadow-[0_34px_60px_-18px_rgba(0,0,0,0.6)]"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={mobileImage}
            alt=""
            width={780}
            height={1688}
            loading={loading}
            decoding="async"
            className="block w-full h-auto rounded-[11%/5.1%]"
          />
        </m.div>
      </m.div>
    </div>
  );
}
