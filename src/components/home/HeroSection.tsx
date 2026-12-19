"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Copy, Sparkles } from "lucide-react";
import {
  EditorialNote,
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
      <div className="mx-auto max-w-[1160px] px-5 pt-14 pb-14 sm:px-8 md:pt-20 md:pb-20">
        {/* Centered Editorial Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          {/* Bracketed Availability & Trust Micro-Badge */}
          <div className="mb-7 inline-flex items-center gap-3">
            <span
              aria-hidden="true"
              className="hidden h-px w-6 bg-gradient-to-r from-transparent to-accent/35 sm:block"
            />
            <div className="obsidian-card inline-flex items-center gap-2.5 rounded-lg px-4 py-1.5">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald opacity-55" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald" />
              </span>
              <span className="font-mono text-[11px] font-medium tracking-wide text-ink-secondary">
                {SITE_CONFIG.availability}
              </span>
            </div>
            <span
              aria-hidden="true"
              className="hidden h-px w-6 bg-gradient-to-l from-transparent to-accent/35 sm:block"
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

          {/* Dual 3D CTA Row + Resume Link */}
          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#work"
              className="btn-primary-3d group inline-flex min-h-[46px] items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <Sparkles size={14} />
              <span>Explore Flagship Work</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn-secondary-3d group inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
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
                  <ArrowRight
                    size={14}
                    className="text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </>
              )}
            </button>

            <a
              href={SITE_CONFIG.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-[46px] items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:bg-white/60 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>Resume PDF</span>
              <ArrowUpRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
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

        {/* Framed Portrait Centerpiece Stage + Flanking 3D Sky-Glass Callouts */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.56, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto mt-10 max-w-[960px] md:mt-14"
        >
          <div className="relative flex flex-col items-center justify-center">
            {/* Soft Sunlit Sky Backlight Behind Portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-6 h-80 w-80 rounded-full bg-sky-300/25 blur-[95px]"
            />

            {/* Left Floating 3D Sky-Glass Callout */}
            <div className="obsidian-glass relative z-20 hidden w-[262px] rounded-xl p-5 lg:absolute lg:top-12 lg:left-3 lg:block">
              <SparkTicks
                variant="corner"
                className="pointer-events-none absolute -top-4 -left-4 text-accent/55"
              />
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-accent uppercase">
                  Production Impact
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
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

            {/* Center 3D Porcelain Portrait Frame */}
            <div className="relative z-10 w-full max-w-[356px] sm:max-w-[388px]">
              <div className="obsidian-card relative overflow-hidden rounded-xl p-2.5">
                {/* Precision Sapphire Corner Registration Ticks */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1.5 left-1.5 z-20 h-3.5 w-3.5 rounded-tl-[4px] border-t-2 border-l-2 border-accent/50"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1.5 right-1.5 z-20 h-3.5 w-3.5 rounded-tr-[4px] border-t-2 border-r-2 border-accent/50"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1.5 left-1.5 z-20 h-3.5 w-3.5 rounded-bl-[4px] border-b-2 border-l-2 border-accent/50"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-1.5 bottom-1.5 z-20 h-3.5 w-3.5 rounded-br-[4px] border-r-2 border-b-2 border-accent/50"
                />

                <div className="well-3d relative aspect-[4/4.65] w-full overflow-hidden rounded-lg">
                  <Image
                    src="/profile1.png"
                    alt="Shamiul Shakib — Software Engineer"
                    fill
                    preload
                    sizes="(max-width: 768px) 356px, 388px"
                    className="object-cover object-top"
                  />
                  {/* Luminous White-Sky Bottom Dissolve for Signature Overlap */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#f4f9ff] via-[#f4f9ff]/80 to-transparent"
                  />
                </div>
              </div>

              {/* Expressive Calligraphic Signature Overlapping Bottom Fade */}
              <div className="relative z-20 -mt-12 flex flex-col items-center">
                <SignatureMark className="h-14 w-56 text-ink" />
                <span className="mt-1 font-mono text-[10.5px] font-medium tracking-[0.2em] text-ink-muted uppercase">
                  {SITE_CONFIG.role}
                </span>
              </div>
            </div>

            {/* Right Floating 3D Sky-Glass Callout */}
            <TransitionLink
              href="/projects/nestapi"
              className="obsidian-glass obsidian-card-interactive group relative z-20 hidden w-[262px] rounded-xl p-5 lg:absolute lg:right-3 lg:bottom-24 lg:block"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-[0.16em] text-accent uppercase">
                  <Sparkles size={11} />
                  Latest Release
                </span>
                <ArrowUpRight
                  size={13}
                  className="text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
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

            {/* Mobile & Tablet Telemetry Strip */}
            <div className="obsidian-card mt-8 grid w-full max-w-xl grid-cols-3 divide-x divide-line overflow-hidden rounded-xl lg:hidden">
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
    </section>
  );
}
