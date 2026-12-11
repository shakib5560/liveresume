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

  let containerBg = "bg-surface-elevated border-line";
  let imageFilterClass = "";

  if (treatment === "color-wordmark") {
    // Colorful logos with dark outlines/shadows remain razor-sharp on a clean light plate
    containerBg = "bg-[#F8F9FA] border-black/10 light:bg-white light:border-line";
  } else if (treatment === "dark-mark") {
    containerBg = "bg-[#0B1524] border-white/12";
  } else if (treatment === "dark-wordmark") {
    containerBg = "bg-[#050507] border-white/12";
  } else if (treatment === "white-svg") {
    containerBg = "bg-surface-elevated border-line";
    imageFilterClass = "logo-invert-light";
  } else if (treatment === "black-wordmark") {
    containerBg = "bg-surface-elevated border-line";
    imageFilterClass = "logo-invert-dark";
  }

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-[2px] border ${containerBg} ${sizeMap[size]}`}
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
