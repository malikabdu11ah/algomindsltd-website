import React from "react";

const DISCIPLINES = [
  {
    label: "Strategist",
    posClass: "top-[7%] left-1/2 -translate-x-1/2",
    icon: (
      <path
        d="M12 3V5M12 19V21M3 12H5M19 12H21M12 8A4 4 0 1 0 12 16A4 4 0 1 0 12 8Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    ),
  },
  {
    label: "Designer",
    posClass: "top-[28%] right-[5%]",
    icon: (
      <path
        d="M4 20L8.5 18.8L19.2 8.1A1.6 1.6 0 0 0 19.2 5.8L18.2 4.8A1.6 1.6 0 0 0 15.9 4.8L5.2 15.5L4 20Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    ),
  },
  {
    label: "Front-end Developer",
    posClass: "bottom-[22%] right-[4%]",
    icon: (
      <path
        d="M8.5 8L4.5 12L8.5 16M15.5 8L19.5 12L15.5 16M13 6L11 18"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    label: "CRO Specialist",
    posClass: "bottom-[6%] left-1/2 -translate-x-1/2",
    icon: (
      <path
        d="M4 17L9.5 11.5L13.5 14.5L20 7M15 7H20V12"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },
  {
    label: "Back-end Developer",
    posClass: "bottom-[22%] left-[4%]",
    icon: (
      <path
        d="M5 7C5 5.34 8.13 4 12 4C15.87 4 19 5.34 19 7M5 7V17C5 18.66 8.13 20 12 20C15.87 20 19 18.66 19 17V7M5 12C5 13.66 8.13 15 12 15C15.87 15 19 13.66 19 12"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    ),
  },
  {
    label: "Project Manager",
    posClass: "top-[28%] left-[5%]",
    icon: (
      <path
        d="M4 8H20M7 4V6M17 4V6M6 20H18C19.1 20 20 19.1 20 18V7C20 5.9 19.1 5 18 5H6C4.9 5 4 5.9 4 7V18C4 19.1 4.9 20 6 20Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    ),
  },
] as const;

export function AlgoMindsSquadOrb() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-full bg-gradient-to-br from-[#071E54] via-[#041238] to-[#06349A] overflow-hidden select-none"
    >
      {/* Subtle radial royal blue atmosphere */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(37, 99, 235, 0.34) 0%, rgba(6, 52, 154, 0.14) 38%, rgba(4, 18, 56, 0) 72%)",
        }}
      />

      {/* Dashed orbital spoke lines matching Conspire diagram geometry */}
      <svg
        viewBox="0 0 600 540"
        className="absolute inset-0 w-full h-full pointer-events-none"
        preserveAspectRatio="xMidYMid meet"
      >
        <g stroke="rgba(147, 197, 253, 0.35)" strokeWidth="1.25" strokeDasharray="4 5">
          <line x1="300" y1="270" x2="300" y2="62" />
          <line x1="300" y1="270" x2="490" y2="165" />
          <line x1="300" y1="270" x2="490" y2="385" />
          <line x1="300" y1="270" x2="300" y2="478" />
          <line x1="300" y1="270" x2="110" y2="385" />
          <line x1="300" y1="270" x2="110" y2="165" />
        </g>
        <circle
          cx="300"
          cy="270"
          r="195"
          fill="none"
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth="1"
        />
      </svg>

      {/* Center Rotating Ring + AlgoMinds #06349A Emblem */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[36%] min-w-[140px] max-w-[230px] aspect-square flex items-center justify-center">
        <svg
          viewBox="0 0 220 220"
          className="w-full h-full animate-[spin_28s_linear_infinite] motion-reduce:animate-none"
        >
          <defs>
            <path
              id="algomindsOrbTextPath"
              d="M 110, 110 m -84, 0 a 84,84 0 1,1 168,0 a 84,84 0 1,1 -168,0"
            />
          </defs>
          <circle
            cx="110"
            cy="110"
            r="102"
            fill="rgba(6, 52, 154, 0.25)"
            stroke="rgba(255, 255, 255, 0.16)"
            strokeWidth="1"
          />
          <text
            fill="#E2ECFF"
            fontSize="11.2"
            fontWeight="600"
            letterSpacing="3.4"
            fontFamily="var(--font-sans), sans-serif"
          >
            <textPath href="#algomindsOrbTextPath" startOffset="0%">
              ONE HIRE • FIVE AREAS • ALGOMINDS • FIVE AREAS •
            </textPath>
          </text>
        </svg>

        {/* Inner Royal Blue #06349A Core Emblem with White Lowercase Bold Italic Wordmark */}
        <div className="absolute w-[60%] aspect-square rounded-full bg-[#06349A] border border-white/30 shadow-[0_0_40px_rgba(37,99,235,0.55)] flex items-center justify-center px-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/brand/algominds-official-wordmark.png"
            alt="AlgoMinds Shopify fractional engineering squad emblem"
            width={116}
            height={32}
            loading="lazy"
            className="w-full h-auto max-w-[116px] object-contain block"
          />
        </div>
      </div>

      {/* Six Orbiting Role Pills */}
      {DISCIPLINES.map((item) => (
        <div
          key={item.label}
          className={`absolute ${item.posClass} inline-flex items-center gap-2 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-full bg-[#06349A]/90 border border-white/25 text-white shadow-[0_8px_24px_rgba(4,18,56,0.45)] backdrop-blur-sm`}
        >
          <span className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white text-[#06349A] flex items-center justify-center shrink-0">
            <svg viewBox="0 0 24 24" fill="none" className="w-3 h-3 sm:w-3.5 sm:h-3.5">
              {item.icon}
            </svg>
          </span>
          <span className="text-[0.6875rem] sm:text-[0.8125rem] md:text-[0.875rem] font-medium tracking-[-0.01em] whitespace-nowrap">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
