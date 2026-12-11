"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Award, BadgeCheck, GraduationCap, Mic } from "lucide-react";
import { FlowConnector, SignatureMark } from "@/components/SignatureMark";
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
        {/* ─── Large Framed Founder / Personal Narrative Spotlight Card ─── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="obsidian-card relative overflow-hidden rounded-[2px] px-6 py-12 text-center sm:px-12 md:py-16"
        >
          {/* Dimmed Architectural Grid Backdrop at Top */}
          <div
            aria-hidden="true"
            className="dot-matrix pointer-events-none absolute inset-x-0 top-0 h-56 opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent)]"
          />
          <div
            aria-hidden="true"
            className="spotlight-gold pointer-events-none absolute inset-x-0 top-0 h-64"
          />

          <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
            {/* Centered Portrait Emerging from Obsidian Vignette */}
            <div className="relative h-36 w-36 overflow-hidden rounded-[2px] border border-white/12 bg-surface-elevated shadow-[0_16px_50px_rgba(0,0,0,0.65)] sm:h-44 sm:w-44 light:border-line">
              <Image
                src="/profile1.png"
                alt={SITE_CONFIG.name}
                fill
                sizes="176px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-surface via-surface/50 to-transparent"
              />
            </div>

            <p className="mt-6 font-mono text-[11px] font-semibold tracking-[0.2em] text-accent uppercase">
              About the Engineer
            </p>

            <h2 className="mt-2.5 font-display text-2xl leading-[1.15] font-extrabold tracking-[-0.02em] text-ink sm:text-4xl">
              Meet <span className="text-accent">{SITE_CONFIG.name}</span>,{" "}
              Software Engineer · Python Backend &amp; AI Systems
            </h2>

            <p className="mt-5 max-w-[65ch] text-sm leading-relaxed text-ink-secondary sm:text-[15.5px]">
              {SITE_CONFIG.summary}
            </p>

            <div className="mt-7 flex flex-col items-center">
              <SignatureMark className="h-12 w-48 text-ink/90" />
              <span className="mt-1 font-mono text-[10.5px] text-ink-muted">
                {SITE_CONFIG.location}
              </span>
            </div>
          </div>
        </motion.div>

        {/* ─── Academic Foundation, Honors & Verified Certifications ─── */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left Column: Education + Honors & Talks */}
          <div className="flex flex-col gap-6">
            <div className="obsidian-card rounded-2xl p-6">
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
                      <span className="rounded-[2px] border border-accent/30 bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-accent">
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

            <div className="obsidian-card rounded-2xl p-6">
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
                      className="flex items-start gap-3.5 rounded-xl border border-line bg-canvas p-4"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-accent">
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

          {/* Right Column: Verified Certifications */}
          <div className="obsidian-card flex flex-col justify-between rounded-2xl p-6">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                  <BadgeCheck size={15} className="text-accent" />
                  <span>Verified Certifications</span>
                </div>
                <span className="rounded-[2px] border border-line bg-canvas px-2.5 py-0.5 font-mono text-[10.5px] text-ink-muted">
                  {CERTIFICATIONS_DATA.length} Credentials
                </span>
              </div>

              <div className="divide-y divide-line overflow-hidden rounded-xl border border-line bg-canvas">
                {CERTIFICATIONS_DATA.map((cert) => (
                  <a
                    key={cert.title}
                    href={cert.credential}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-h-[58px] items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-surface-elevated"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-ink transition-colors group-hover:text-accent">
                        {cert.title}
                      </div>
                      <div className="mt-0.5 font-mono text-[11px] text-ink-muted">
                        {cert.issuer}
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-[2px] border border-line bg-surface px-3 py-1 font-mono text-[10.5px] text-ink-secondary transition-colors group-hover:border-accent/60 group-hover:text-accent">
                      <span>Verify</span>
                      <ArrowUpRight size={12} />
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

      <FlowConnector direction="right-to-left" />
    </section>
  );
}
