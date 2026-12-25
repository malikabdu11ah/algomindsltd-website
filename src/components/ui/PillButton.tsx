import Link from "next/link";
import React from "react";

export type PillVariant = "dark" | "vermilion" | "outline" | "light";

interface PillButtonBaseProps {
  children: React.ReactNode;
  variant?: PillVariant;
  className?: string;
  size?: "sm" | "md";
}

interface PillLinkProps extends PillButtonBaseProps {
  href: string;
  external?: boolean;
  onClick?: () => void;
  type?: never;
  disabled?: never;
}

interface PillNativeButtonProps extends PillButtonBaseProps {
  href?: never;
  external?: never;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
}

type PillButtonProps = PillLinkProps | PillNativeButtonProps;

function getVariantClasses(variant: PillVariant) {
  switch (variant) {
    case "vermilion":
      return {
        wrapper:
          "bg-[#1D4ED8] text-white border border-[#1D4ED8] hover:bg-[#0A3395] hover:border-[#0A3395]",
        chip: "bg-white text-[#1D4ED8]",
      };
    case "light":
      return {
        wrapper:
          "bg-white text-[#071E54] border border-white hover:bg-[#EDF3FC] hover:border-[#EDF3FC]",
        chip: "bg-[#0A3395] text-white",
      };
    case "outline":
      return {
        wrapper:
          "bg-transparent text-current border border-current/25 hover:bg-[#0A3395]/8 hover:border-current",
        chip: "bg-[#0A3395] text-white",
      };
    case "dark":
    default:
      return {
        wrapper:
          "bg-[#0A3395] text-white border border-[#0A3395] hover:bg-[#071E54] hover:border-[#071E54]",
        chip: "bg-white text-[#0A3395]",
      };
  }
}

function DiagonalArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M5 15L15 5M15 15V5H5"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Dual-arrow clipped chip matching live algomindsltd.com `ca-btn--roll` sweep choreography.
 */
export function RollArrow({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`relative w-8 h-8 rounded-full overflow-hidden shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-110 ${className}`}
    >
      <span className="ca-roll-arrow">
        <DiagonalArrowIcon />
      </span>
      <span className="ca-roll-arrow" data-twin="true">
        <DiagonalArrowIcon />
      </span>
    </span>
  );
}

export function PillButton(props: PillButtonProps) {
  const { children, variant = "dark", className = "", size = "md" } = props;
  const styles = getVariantClasses(variant);
  const paddingClass =
    size === "sm"
      ? "min-h-[42px] py-[5px] pl-[14px] pr-[5px] text-[1.125rem] leading-none gap-4"
      : "min-h-[44px] py-[5px] pl-[16px] pr-[5px] text-[1.125rem] leading-none gap-4";

  const labelText = typeof children === "string" || typeof children === "number" ? String(children) : undefined;

  const inner = (
    <>
      <span className="relative overflow-hidden whitespace-nowrap leading-[1.2]">
        <span
          className={labelText ? "ca-roll-label font-normal tracking-[-0.02em]" : "font-normal tracking-[-0.02em]"}
          data-label={labelText}
        >
          {children}
        </span>
      </span>
      <RollArrow className={styles.chip} />
    </>
  );

  const baseClass = `group inline-flex items-center justify-between rounded-full transition-colors duration-200 cursor-pointer ${paddingClass} ${styles.wrapper} ${className}`;

  if (typeof props.href === "string") {
    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={props.onClick}
          className={baseClass}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link href={props.href} onClick={props.onClick} className={baseClass}>
        {inner}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      aria-label={"ariaLabel" in props ? props.ariaLabel : undefined}
      className={`${baseClass} disabled:opacity-50 disabled:cursor-not-allowed`}
    >
      {inner}
    </button>
  );
}
