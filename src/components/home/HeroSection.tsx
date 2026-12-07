"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowUpRight, Check, Copy } from "lucide-react";
import { SITE_CONFIG, TELEMETRY_HIGHLIGHTS } from "@/data/site";

export default function HeroSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(SITE_CONFIG.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="hero-ambient relative border-b border-line">
      <div className="mx-auto max-w-[1120px] px-5 pt-14 pb-16 sm:px-8 md:pt-20 md:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.35fr_0.9fr] lg:gap-14">
          {/* Left Column: Value Proposition & Primary CTAs */}
          <div>
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
              </span>
              <span className="font-mono text-[11px] font-medium tracking-wide text-ink-secondary">
                {SITE_CONFIG.availability}
              </span>
            </div>

            <h1 className="font-display text-4xl leading-[1.08] font-bold tracking-tight text-ink sm:text-5xl lg:text-[3.35rem]">
              Architecting high-throughput{" "}
              <span className="text-accent">Python backends</span>, industrial
              IoT, &amp; AI systems that scale.
            </h1>

            <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-ink-secondary sm:text-[17px]">
              <strong className="font-semibold text-ink">
                {SITE_CONFIG.name}
              </strong>{" "}
              — Software Engineer specializing in FastAPI, Django, distributed
              systems, and production multi-agent orchestration.
            </p>

            {/* CTA Row */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#work"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>Explore Case Studies</span>
                <ArrowDown size={15} />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-line bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-line-hover hover:bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                {copied ? (
                  <>
                    <Check size={15} className="text-emerald" />
                    <span>Copied {SITE_CONFIG.email}</span>
                  </>
                ) : (
                  <>
                    <Copy size={15} className="text-ink-muted" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              <a
                href={SITE_CONFIG.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span>Resume PDF</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          {/* Right Column: Editorial Portrait & Pinned Telemetry */}
          <div className="mx-auto w-full max-w-[380px] lg:ml-auto lg:max-w-none">
            <div className="overflow-hidden rounded-2xl border border-line bg-surface p-2.5 shadow-xl">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-surface-elevated">
                <Image
                  src="/profile1.png"
                  alt="Shamiul Shakib — Software Engineer"
                  fill
                  preload
                  sizes="(max-width: 768px) 380px, 420px"
                  className="object-cover object-top"
                />
              </div>

              {/* Pinned Telemetry Strip */}
              <div className="mt-2.5 grid grid-cols-3 divide-x divide-line rounded-xl border border-line bg-canvas">
                {TELEMETRY_HIGHLIGHTS.map((item) => (
                  <div key={item.label} className="px-3 py-3">
                    <div className="font-mono text-base font-bold tracking-tight text-accent tabular-nums sm:text-lg">
                      {item.metric}
                    </div>
                    <div className="mt-0.5 text-[11px] font-medium text-ink">
                      {item.label}
                    </div>
                    <div className="mt-0.5 hidden font-mono text-[10px] leading-tight text-ink-muted sm:block">
                      {item.sub}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
