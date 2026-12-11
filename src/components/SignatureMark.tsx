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
        className="h-16 w-full max-w-[740px] text-ink-muted/25"
        preserveAspectRatio="none"
      >
        <path
          d={pathD}
          stroke="currentColor"
          strokeWidth="1.15"
          strokeDasharray="3 6"
        />
        <path
          d={pathD}
          stroke="var(--accent)"
          strokeOpacity="0.65"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="art-connector-beam"
        />
        <circle
          cx="400"
          cy="66"
          r="2.5"
          fill="var(--accent)"
          className="art-node-pulse"
        />
      </svg>
    </div>
  );
}
