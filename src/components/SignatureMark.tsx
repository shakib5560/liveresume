import React from "react";

interface SignatureMarkProps {
  className?: string;
}

/**
 * Handcrafted calligraphic SVG signature for Shamiul Shakib.
 * Zero extra webfont payload, adapts cleanly to dark and light themes.
 */
export function SignatureMark({ className = "h-12 w-48" }: SignatureMarkProps) {
  return (
    <svg
      viewBox="0 0 260 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Shamiul Shakib signature"
      className={className}
    >
      <path
        d="M28 42C20 45 14 43 14 37C14 30 27 25 35 19C41 14 43 9 38 9C32 9 24 18 28 24C32 30 46 31 46 39C46 47 34 52 24 50M50 38C55 28 62 12 64 11C66 10 61 29 59 41C58 43 65 32 70 32C74 32 72 41 76 41C80 41 85 33 89 33C92 33 88 41 93 41C98 41 103 33 107 33C110 33 109 40 112 40C115 40 120 33 123 33C126 33 125 40 129 40C134 40 138 30 140 24C141 21 138 38 142 40C146 42 153 33 156 32C159 31 155 40 160 40C165 40 173 25 176 14C178 10 171 36 175 41C179 45 186 38 190 35"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M196 34C202 25 212 13 217 12C212 22 204 35 201 44M206 33C213 29 221 25 227 25M209 34C215 38 221 43 230 42C236 41 242 36 246 34"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M36 55C88 49 162 47 234 51"
        stroke="var(--accent)"
        strokeOpacity="0.65"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Minimal 3-ray editorial spark mark (inspired by studio annotations).
 */
export function SparkTicks({
  variant = "corner",
  className = "",
}: {
  variant?: "corner" | "crown";
  className?: string;
}) {
  if (variant === "crown") {
    return (
      <svg
        width="26"
        height="12"
        viewBox="0 0 26 12"
        fill="none"
        aria-hidden="true"
        className={className}
      >
        <path
          d="M5 10L2 3M13 9V1M21 10L24 3"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M13 2.5L11.5 6.5M6.5 3.5L8.2 7.2M2.5 9.5L6.5 10.5"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Subtle editorial annotation with italic serif copy and curved leader arrow.
 */
export function EditorialNote({
  label,
  arrow = "down-right",
  accent = false,
  className = "",
}: {
  label: string;
  arrow?: "down-right" | "down-left" | "up-right";
  accent?: boolean;
  className?: string;
}) {
  const colorClass = accent ? "text-accent/85" : "text-ink-muted/75";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none inline-flex items-center gap-1.5 select-none ${colorClass} ${className}`}
    >
      {arrow === "up-right" && (
        <>
          <span className="font-serif text-sm tracking-wide italic">{label}</span>
          <svg width="34" height="24" viewBox="0 0 34 24" fill="none">
            <path
              d="M2 21C14 20 24 14 29 3M29 3L23.5 5M29 3L30.5 8.5"
              stroke="currentColor"
              strokeWidth="1.05"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </>
      )}
      {arrow === "down-right" && (
        <div className="flex flex-col items-start">
          <span className="font-serif text-sm tracking-wide italic">{label}</span>
          <svg
            width="34"
            height="24"
            viewBox="0 0 34 24"
            fill="none"
            className="ml-4 -mt-0.5"
          >
            <path
              d="M3 2C6 13 15 19 29 20M29 20L24 16M29 20L24.5 23"
              stroke="currentColor"
              strokeWidth="1.05"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
      {arrow === "down-left" && (
        <div className="flex flex-col items-end">
          <span className="font-serif text-sm tracking-wide italic">{label}</span>
          <svg
            width="32"
            height="28"
            viewBox="0 0 32 28"
            fill="none"
            className="mr-4 -mt-0.5"
          >
            <path
              d="M28 2C27 13 19 21 6 24M6 24L11.5 20.5M6 24L11 26.5"
              stroke="currentColor"
              strokeWidth="1.05"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </div>
  );
}

/**
 * Animated kinetic architectural connector line weaving between editorial sections.
 */
export function FlowConnector({
  direction = "left-to-right",
  className = "",
}: {
  direction?: "left-to-right" | "right-to-left";
  className?: string;
}) {
  const pathD =
    direction === "left-to-right"
      ? "M40 8 C 220 8, 250 66, 400 66 C 550 66, 580 14, 760 14"
      : "M760 8 C 580 8, 550 66, 400 66 C 250 66, 220 14, 40 14";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none mx-auto flex max-w-[1160px] justify-center overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 800 76"
        fill="none"
        className="h-14 w-full max-w-[740px] text-ink-muted/20"
        preserveAspectRatio="none"
      >
        <path
          d={pathD}
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="3 7"
        />
        <path
          d={pathD}
          stroke="var(--accent)"
          strokeOpacity="0.4"
          strokeWidth="1.25"
          strokeLinecap="round"
          className="art-connector-beam"
        />
        <rect
          x="398"
          y="64"
          width="4"
          height="4"
          fill="var(--accent)"
          className="art-node-pulse"
        />
      </svg>
    </div>
  );
}
