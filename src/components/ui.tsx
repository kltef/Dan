import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[76rem] px-6 md:px-10 ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={`u-label text-brass ${className}`}>
      <span className="mr-2 inline-block h-px w-6 translate-y-[-0.25em] bg-brass align-middle" />
      {children}
    </p>
  );
}

/**
 * A dimension line borrowed from a set of construction drawings: a hairline
 * closed by tick marks, with the callout naming what follows. It doubles as
 * the section divider, so the structure of the page is literally measured out.
 */
export function DimensionRule({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      className={`u-tick relative flex items-center gap-4 border-t border-rule pt-0 ${className}`}
      aria-hidden="true"
    >
      <span className="u-label bg-ground pr-4 text-ink-faint">{label}</span>
      <span className="h-px flex-1 bg-rule" />
    </div>
  );
}

type CtaProps = ComponentProps<typeof Link> & {
  tone?: "solid" | "outline";
};

export function Cta({
  tone = "solid",
  className = "",
  children,
  ...props
}: CtaProps) {
  const base =
    "u-label inline-flex items-center justify-center gap-2 px-7 py-4 transition-colors duration-200";
  const tones = {
    solid: "bg-ink text-ground hover:bg-brass",
    outline:
      "border border-rule-strong text-ink hover:border-brass hover:text-brass",
  };
  return (
    <Link className={`${base} ${tones[tone]} ${className}`} {...props}>
      {children}
    </Link>
  );
}

/** The datum mark used on survey drawings — a diamond crossed by a level line. */
export function DatumMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      aria-hidden="true"
    >
      <path d="M12 3.5 20.5 12 12 20.5 3.5 12Z" />
      <path d="M1 12h22" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <DatumMark className="h-6 w-6 shrink-0 text-brass" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.4rem] font-semibold tracking-[-0.02em]">
          Revival
        </span>
        <span className="u-label mt-1 hidden text-[0.5625rem] whitespace-nowrap text-ink-faint sm:block">
          Contracting &amp; Remodeling
        </span>
      </span>
    </span>
  );
}
