"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  GraduationCap,
  Lock,
  Mic,
} from "lucide-react";
import { SignatureMark, SparkTicks } from "@/components/SignatureMark";
import {
  ACHIEVEMENTS_DATA,
  CERTIFICATIONS_DATA,
  EDUCATION_DATA,
  SITE_CONFIG,
} from "@/data/site";

export default function CredentialsSection() {
  return (
    <section id="credentials" className="relative scroll-mt-24 overflow-hidden">
      <div className="mx-auto max-w-[1160px] px-5 py-16 sm:px-8 md:py-24">
        {/* ─── Browser-Framed "Meet the Engineer" Spotlight ─── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.14 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="obsidian-card relative overflow-hidden rounded-xl"
        >
          {/* Minimalist Sky-Porcelain Browser Chrome Bar */}
          <div className="relative z-20 flex items-center justify-between border-b border-line bg-[#eef6ff]/90 px-4 py-2.5 backdrop-blur-md">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-accent/25" />
              <span className="h-2.5 w-2.5 rounded-full bg-accent/20" />
              <span className="h-2.5 w-2.5 rounded-full bg-accent/15" />
            </div>

            <div className="well-3d inline-flex items-center gap-1.5 rounded-md px-4 py-1 font-mono text-[11px] text-ink-muted">
              <Lock size={10} className="text-accent/70" />
              <span>{SITE_CONFIG.website}/about</span>
            </div>

            <span className="hidden font-mono text-[10px] tracking-widest text-ink-muted/80 uppercase sm:inline">
              PROFILE // 01
            </span>
          </div>

          {/* Upper Stage: Airy Laptop Backdrop + Foreground me2.png Cutout */}
          <div className="relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[330px] overflow-hidden select-none sm:h-[385px] md:h-[420px]"
            >
              {/* Left Soft Backdrop: GitRabbit MacBook Mockup */}
              <div className="absolute top-2 -left-10 h-[280px] w-[58%] -rotate-2 opacity-[0.18] sm:-left-6 sm:h-[340px] md:h-[380px]">
                <Image
                  src="/GitRabbit AI Code Review MacBook Mockup(1).png"
                  alt=""
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 60vw, 560px"
                  className="object-contain object-left"
                />
              </div>

              {/* Right Soft Backdrop: AutoTaskX Laptop Mockup */}
              <div className="absolute top-3 -right-10 h-[280px] w-[58%] rotate-2 opacity-[0.18] sm:-right-6 sm:h-[340px] md:h-[380px]">
                <Image
                  src="/AutoTaskX Textile SaaS Laptop Mockup(1).png"
                  alt=""
                  fill
                  unoptimized
                  sizes="(max-width: 768px) 60vw, 560px"
                  className="object-contain object-right"
                />
              </div>

              {/* Atmospheric Side Vignettes + White-Sky Dissolve */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_75%_at_50%_38%,transparent_22%,rgba(255,255,255,0.92)_100%)]" />
              <div className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-white via-white/88 to-transparent" />
            </div>

            {/* Foreground Cutout Portrait (`me2.png`) + Editorial Intro Stack */}
            <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center px-6 pt-10 pb-12 text-center sm:px-12 sm:pt-12 md:pb-16">
              <div className="relative flex h-[245px] w-[245px] items-end justify-center sm:h-[295px] sm:w-[295px] md:h-[330px] md:w-[330px]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-10 h-52 w-52 rounded-full bg-sky-300/30 blur-[70px]"
                />
                <div
                  className="relative h-full w-full"
                  style={{
                    maskImage:
                      "linear-gradient(to bottom, black 72%, transparent 100%)",
                    WebkitMaskImage:
                      "linear-gradient(to bottom, black 72%, transparent 100%)",
                  }}
                >
                  <Image
                    src="/me2.png"
                    alt={`${SITE_CONFIG.name} — Software Engineer`}
                    fill
                    sizes="(max-width: 640px) 245px, (max-width: 768px) 295px, 330px"
                    className="object-contain object-bottom drop-shadow-[0_14px_26px_rgba(14,56,118,0.16)]"
                  />
                </div>
              </div>

              <div className="-mt-7 flex flex-col items-center">
                <SparkTicks
                  variant="crown"
                  className="mb-2.5 text-accent/65"
                />

                <p className="font-mono text-[10.5px] font-semibold tracking-[0.24em] text-ink-muted uppercase">
                  Introducing the Engineer
                </p>

                <h2 className="mt-3 font-display text-2xl leading-[1.13] font-extrabold tracking-[-0.025em] text-ink sm:text-4xl">
                  Meet <span className="text-accent">{SITE_CONFIG.name}</span>,
                  Software Engineer · Python Backend &amp; AI Systems
                </h2>

                <p className="mt-5 max-w-[65ch] text-sm leading-relaxed text-ink-secondary sm:text-[15.5px]">
                  {SITE_CONFIG.summary}
                </p>

                <div className="mt-7 flex flex-col items-center">
                  <SignatureMark className="h-12 w-48 text-ink" />
                  <span className="mt-1 font-mono text-[10.5px] tracking-wider text-ink-muted">
                    {SITE_CONFIG.location}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ─── Academic Foundation, Honors & Verified Certifications ─── */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <div className="obsidian-card rounded-xl p-6">
              <div className="mb-4 flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                <GraduationCap size={15} className="text-accent" />
                <span>Education</span>
              </div>

              <div className="flex flex-col gap-5 divide-y divide-line">
                {EDUCATION_DATA.map((edu, idx) => (
                  <div
                    key={edu.institution}
                    className={idx > 0 ? "pt-5" : ""}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-sm font-bold text-ink sm:text-base">
                        {edu.degree}
                      </h3>
                      <span className="rounded-md border border-accent/30 bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent">
                        {edu.grade}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-ink-secondary">
                      {edu.institution} · {edu.location}
                    </p>
                    {edu.highlight && (
                      <p className="mt-1.5 text-xs text-ink-muted">
                        {edu.highlight}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="obsidian-card rounded-xl p-6">
              <div className="mb-4 flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                <Award size={15} className="text-accent" />
                <span>Honors &amp; Talks</span>
              </div>

              <div className="flex flex-col gap-3.5">
                {ACHIEVEMENTS_DATA.map((ach) => {
                  const Icon = ach.kind === "award" ? Award : Mic;
                  return (
                    <div
                      key={ach.title}
                      className="well-3d flex items-start gap-3.5 rounded-lg p-4"
                    >
                      <div className="obsidian-card flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-accent">
                        <Icon size={16} />
                      </div>
                      <div>
                        <div className="font-mono text-[10.5px] text-ink-muted">
                          {ach.context}
                        </div>
                        <h3 className="mt-0.5 font-display text-sm font-bold text-ink">
                          {ach.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                          {ach.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="obsidian-card flex flex-col justify-between rounded-xl p-6">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                  <BadgeCheck size={15} className="text-accent" />
                  <span>Verified Certifications</span>
                </div>
                <span className="well-3d rounded-md px-2.5 py-0.5 font-mono text-[10.5px] text-ink-muted">
                  {CERTIFICATIONS_DATA.length} Credentials
                </span>
              </div>

              <div className="well-3d divide-y divide-line overflow-hidden rounded-lg">
                {CERTIFICATIONS_DATA.map((cert) => (
                  <a
                    key={cert.title}
                    href={cert.credential}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[58px] items-center justify-between gap-4 px-4 py-3 transition-colors duration-200 hover:bg-white/75"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-ink transition-colors group-hover:text-accent">
                        {cert.title}
                      </div>
                      <div className="mt-0.5 font-mono text-[11px] text-ink-muted">
                        {cert.issuer}
                      </div>
                    </div>
                    <span className="btn-chip-3d inline-flex shrink-0 items-center gap-1 rounded-md px-3 py-1 font-mono text-[10.5px] font-medium">
                      <span>Verify</span>
                      <ArrowUpRight
                        size={12}
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </a>
                ))}
              </div>
            </div>

            <p className="mt-6 border-t border-line pt-4 text-xs leading-relaxed text-ink-muted">
              Continuous specialization across cloud containerization, backend
              runtime optimization, and generative AI engineering workflows.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
