import Image from "next/image";
import type { LogoTreatment } from "@/data/projects";

interface ProjectLogoProps {
  slug: string;
  name: string;
  logo?: string;
  treatment: LogoTreatment;
  isWordmark?: boolean;
  size?: "sm" | "md" | "lg";
}

function FallbackMonogram({ slug, name }: { slug: string; name: string }) {
  if (slug === "atlania") {
    return (
      <svg
        viewBox="0 0 32 32"
        className="h-5 w-5 text-ink"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M16 4L27 26H21.8L19.4 20.8H12.6L10.2 26H5L16 4ZM16 11.4L14 16.8H18L16 11.4Z"
          fill="currentColor"
        />
        <rect x="22.3" y="5.3" width="4.4" height="4.4" rx="0.2" fill="var(--accent)" />
      </svg>
    );
  }
  if (slug === "gyaanbd") {
    return (
      <svg
        viewBox="0 0 32 32"
        className="h-5 w-5 text-ink"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M16.5 6C10.7 6 6 10.5 6 16C6 21.5 10.7 26 16.5 26C21.6 26 25.6 22.8 26 17.6V15.2H16.2V18.8H21.7C21 21 19 22.4 16.5 22.4C12.8 22.4 10 19.6 10 16C10 12.4 12.8 9.6 16.5 9.6C18.7 9.6 20.5 10.5 21.6 12L24.5 9.4C22.6 7.2 19.8 6 16.5 6Z"
          fill="currentColor"
        />
        <rect x="21" y="19.5" width="5" height="5" rx="0.2" fill="var(--accent)" />
      </svg>
    );
  }
  return (
    <span className="font-mono text-xs font-semibold tracking-wider text-ink">
      {name.slice(0, 2).toUpperCase()}
    </span>
  );
}

export default function ProjectLogo({
  slug,
  name,
  logo,
  treatment,
  isWordmark = false,
  size = "md",
}: ProjectLogoProps) {
  const isSvg = Boolean(logo?.endsWith(".svg"));

  const sizeMap = {
    sm: isWordmark ? "h-9 w-24 px-2 py-1.5" : "h-9 w-9 p-1.5",
    md: isWordmark ? "h-11 w-32 px-2.5 py-1.5" : "h-11 w-11 p-1.5",
    lg: isWordmark ? "h-14 w-40 px-3 py-2" : "h-14 w-14 p-2",
  };

  let containerBg =
    "bg-white/95 border-line shadow-[inset_0_1px_0_rgba(255,255,255,1),inset_0_-1px_2px_rgba(14,58,122,0.06),0_2px_6px_rgba(12,42,88,0.06)]";
  let imageFilterClass = "";

  if (treatment === "color-wordmark") {
    containerBg =
      "bg-white border-line shadow-[inset_0_1px_0_rgba(255,255,255,1),0_2px_6px_rgba(12,42,88,0.07)]";
  } else if (treatment === "dark-mark") {
    containerBg =
      "bg-[#0B1524] border-[#0B1524]/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_3px_8px_rgba(12,38,80,0.14)]";
  } else if (treatment === "dark-wordmark") {
    containerBg =
      "bg-[#090d16] border-[#090d16]/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_3px_8px_rgba(12,38,80,0.14)]";
  } else if (treatment === "white-svg") {
    containerBg =
      "bg-white/95 border-line shadow-[inset_0_1px_0_rgba(255,255,255,1),inset_0_-1px_2px_rgba(14,58,122,0.06),0_2px_6px_rgba(12,42,88,0.06)]";
    imageFilterClass = "logo-invert-light";
  } else if (treatment === "black-wordmark") {
    containerBg =
      "bg-white/95 border-line shadow-[inset_0_1px_0_rgba(255,255,255,1),inset_0_-1px_2px_rgba(14,58,122,0.06),0_2px_6px_rgba(12,42,88,0.06)]";
    imageFilterClass = "logo-invert-dark";
  }

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-lg border ${containerBg} ${sizeMap[size]}`}
    >
      {logo ? (
        <div className="relative h-full w-full">
          <Image
            src={logo}
            alt={`${name} logo`}
            fill
            loading="eager"
            sizes="(max-width: 768px) 128px, 160px"
            unoptimized={isSvg}
            className={`object-contain ${imageFilterClass}`}
          />
        </div>
      ) : (
        <FallbackMonogram slug={slug} name={name} />
      )}
    </div>
  );
}
