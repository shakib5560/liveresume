"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Copy, Sparkles } from "lucide-react";
import {
  EditorialNote,
  FlowConnector,
  SignatureMark,
  SparkTicks,
} from "@/components/SignatureMark";
import TransitionLink from "@/components/TransitionLink";
import { SITE_CONFIG, TELEMETRY_HIGHLIGHTS } from "@/data/site";

export default function HeroSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(SITE_CONFIG.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section className="hero-ambient relative overflow-hidden">
      <div className="mx-auto max-w-[1160px] px-5 pt-14 pb-8 sm:px-8 md:pt-20 md:pb-12">
        {/* Centered Editorial Header (Screenshot 1 Hierarchy) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          {/* Bracketed Availability & Trust Micro-Badge */}
          <div className="mb-7 inline-flex items-center gap-3">
            <span
              aria-hidden="true"
              className="hidden h-px w-6 bg-gradient-to-r from-transparent to-line-hover sm:block"
            />
            <div className="inline-flex items-center gap-2.5 rounded-[2px] border border-line bg-surface/85 px-4 py-1.5 backdrop-blur-md">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-[1px] bg-emerald opacity-55" />
                <span className="relative inline-flex h-2 w-2 rounded-[1px] bg-emerald" />
              </span>
              <span className="font-mono text-[11px] font-medium tracking-wide text-ink-secondary">
                {SITE_CONFIG.availability}
              </span>
            </div>
            <span
              aria-hidden="true"
              className="hidden h-px w-6 bg-gradient-to-l from-transparent to-line-hover sm:block"
            />
          </div>

          {/* Monumental Display H1 */}
          <h1 className="font-display text-4xl leading-[1.05] font-extrabold tracking-[-0.035em] text-ink sm:text-5xl lg:text-[3.9rem]">
            Architecting high-throughput{" "}
            <span className="text-accent">Python backends</span>, industrial IoT
            &amp; AI systems.
          </h1>

          {/* Concise Editorial Subheadline */}
          <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-ink-secondary sm:text-[17px]">
            <strong className="font-semibold text-ink">
              {SITE_CONFIG.name}
            </strong>{" "}
            — Software Engineer specializing in FastAPI, Django, distributed
            systems, and production multi-agent orchestration.
          </p>

          {/* Dual CTA Row + Curved Editorial Pointer (Screenshot 1) */}
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#work"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-[2px] bg-accent px-6 py-2.5 text-sm font-bold text-accent-fg shadow-[0_0_30px_rgba(250,204,21,0.22)] transition-all hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Sparkles size={14} />
              <span>Explore Flagship Work</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="obsidian-card inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-[2px] px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:border-line-hover hover:bg-surface-elevated focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {copied ? (
                <>
                  <Check size={15} className="text-emerald" />
                  <span>Copied {SITE_CONFIG.email}</span>
                </>
              ) : (
                <>
                  <Copy size={14} className="text-ink-muted" />
                  <span>Copy Email</span>
                  <ArrowRight size={14} className="text-ink-muted" />
                </>
              )}
            </button>

            <a
              href={SITE_CONFIG.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-1.5 rounded-[2px] px-4 py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>Resume PDF</span>
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div className="mt-4 hidden sm:block">
            <EditorialNote
              label="Production case studies & open source"
              arrow="up-right"
              className="-translate-x-10"
            />
          </div>
        </motion.div>

        {/* Framed Portrait Centerpiece Stage + Flanking Glassmorphic Callouts (Screenshot 2) */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.58, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative mx-auto mt-10 max-w-[960px] md:mt-14"
        >
          {/* Sparse Architectural Dot Matrix Grids (Screenshot 2 Lower-Left / Upper-Right) */}
          <div
            aria-hidden="true"
            className="dot-matrix pointer-events-none absolute -left-2 bottom-14 hidden h-28 w-28 opacity-45 lg:block"
          />
          <div
            aria-hidden="true"
            className="dot-matrix pointer-events-none absolute -right-2 top-8 hidden h-24 w-24 opacity-35 lg:block"
          />

          <div className="relative flex flex-col items-center justify-center">
            {/* Soft Warm Studio Backlight Behind Portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-6 h-80 w-80 rounded-full bg-accent/[0.085] blur-[105px]"
            />

            {/* Left Floating Glassmorphic Callout with 3-Tick Corner Spark (Screenshot 2) */}
            <div className="obsidian-glass relative z-20 hidden w-[262px] rounded-[2px] p-4.5 backdrop-blur-xl lg:absolute lg:top-12 lg:left-3 lg:block">
              <SparkTicks
                variant="corner"
                className="pointer-events-none absolute -top-4 -left-4 text-ink/55"
              />
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-accent uppercase">
                  Production Impact
                </span>
                <span className="h-1.5 w-1.5 rounded-[1px] bg-emerald" />
              </div>
              <div className="mt-2.5 flex items-baseline gap-2">
                <span className="font-mono text-2xl font-bold text-ink tabular-nums">
                  {TELEMETRY_HIGHLIGHTS[0].metric}
                </span>
                <span className="text-xs font-medium text-ink-secondary">
                  {TELEMETRY_HIGHLIGHTS[0].label}
                </span>
              </div>
              <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-ink-muted">
                {TELEMETRY_HIGHLIGHTS[0].sub} · {TELEMETRY_HIGHLIGHTS[1].metric}{" "}
                {TELEMETRY_HIGHLIGHTS[1].label.toLowerCase()}
              </p>
            </div>

            {/* Center Portrait Frame with Precision Architectural Corner Ticks (0.2% Radius) */}
            <div className="relative z-10 w-full max-w-[356px] sm:max-w-[388px]">
              <div className="relative overflow-hidden rounded-[2px] border border-white/[0.12] bg-surface/90 p-2 shadow-[0_28px_90px_rgba(0,0,0,0.7)] light:border-line light:shadow-xl">
                {/* Precision Golden Corner Registration Ticks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 z-20 h-3.5 w-3.5 border-t border-l border-accent/65"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 z-20 h-3.5 w-3.5 border-t border-r border-accent/65"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 z-20 h-3.5 w-3.5 border-b border-l border-accent/65"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 bottom-0 z-20 h-3.5 w-3.5 border-r border-b border-accent/65"
                />

                <div className="relative aspect-[4/4.65] w-full overflow-hidden rounded-[1px] bg-surface-elevated">
                  <Image
                    src="/profile1.png"
                    alt="Shamiul Shakib — Software Engineer"
                    fill
                    preload
                    sizes="(max-width: 768px) 356px, 388px"
                    className="object-cover object-top"
                  />
                  {/* Ambient Edge & Bottom Obsidian Vignette for Signature Overlap */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_48%,rgba(11,11,13,0.45)_100%)] light:hidden"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-canvas via-canvas/80 to-transparent"
                  />
                </div>
              </div>

              {/* Expressive Calligraphic Signature Overlapping Bottom Vignette (Screenshot 2) */}
              <div className="relative z-20 -mt-13 flex flex-col items-center">
                <SignatureMark className="h-15 w-60 text-ink drop-shadow-[0_4px_16px_rgba(0,0,0,0.9)] light:drop-shadow-none" />
                <span className="mt-1 font-mono text-[10.5px] tracking-[0.2em] text-ink-muted uppercase">
                  {SITE_CONFIG.role}
                </span>
              </div>
            </div>

            {/* Right Floating Glassmorphic Callout (Desktop) */}
            <TransitionLink
              href="/projects/nestapi"
              className="obsidian-glass group relative z-20 hidden w-[262px] rounded-[2px] p-4.5 backdrop-blur-xl transition-colors hover:border-accent/55 lg:absolute lg:right-3 lg:bottom-24 lg:block"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.16em] text-accent uppercase">
                  <Sparkles size={11} />
                  Latest Release
                </span>
                <ArrowUpRight
                  size={13}
                  className="text-ink-muted transition-colors group-hover:text-accent"
                />
              </div>
              <div className="mt-2.5 flex items-baseline gap-2">
                <span className="font-mono text-2xl font-bold text-ink tabular-nums">
                  {TELEMETRY_HIGHLIGHTS[2].metric}
                </span>
                <span className="text-xs font-medium text-ink-secondary">
                  {TELEMETRY_HIGHLIGHTS[2].label}
                </span>
              </div>
              <p className="mt-1.5 font-mono text-[11px] leading-relaxed text-ink-muted">
                {TELEMETRY_HIGHLIGHTS[2].sub}
              </p>
            </TransitionLink>

            {/* Mobile & Tablet Telemetry Strip (All 3 Metrics Preserved, Razor-Sharp 2px) */}
            <div className="mt-8 grid w-full max-w-xl grid-cols-3 divide-x divide-line overflow-hidden rounded-[2px] border border-line bg-surface lg:hidden">
              {TELEMETRY_HIGHLIGHTS.map((item) => (
                <div key={item.label} className="px-3 py-3.5 text-center">
                  <div className="font-mono text-base font-bold text-accent tabular-nums sm:text-lg">
                    {item.metric}
                  </div>
                  <div className="mt-0.5 text-[11px] font-medium text-ink">
                    {item.label}
                  </div>
                  <div className="mt-0.5 hidden font-mono text-[10px] text-ink-muted sm:block">
                    {item.sub}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <FlowConnector direction="left-to-right" className="pb-2" />
    </section>
  );
}
