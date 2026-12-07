"use client";

import React from "react";
import { ArrowUpRight, Award, BadgeCheck, GraduationCap, Mic } from "lucide-react";
import {
  ACHIEVEMENTS_DATA,
  CERTIFICATIONS_DATA,
  EDUCATION_DATA,
} from "@/data/site";

export default function CredentialsSection() {
  return (
    <section id="credentials" className="scroll-mt-16 border-b border-line">
      <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 md:py-24">
        <div>
          <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">
            Credentials &amp; Recognition
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Academic Foundation &amp; Verified Milestones
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Left Column: Education + Honors */}
          <div className="flex flex-col gap-5">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <div className="mb-4 flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                <GraduationCap size={14} className="text-accent" />
                <span>Education</span>
              </div>

              <div className="flex flex-col gap-5 divide-y divide-line">
                {EDUCATION_DATA.map((edu, idx) => (
                  <div
                    key={edu.institution}
                    className={idx > 0 ? "pt-5" : ""}
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-sm font-semibold text-ink sm:text-base">
                        {edu.degree}
                      </h3>
                      <span className="rounded-md border border-line bg-canvas px-2 py-0.5 font-mono text-[11px] font-medium text-accent">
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

            <div className="rounded-2xl border border-line bg-surface p-6">
              <div className="mb-4 flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                <Award size={14} className="text-accent" />
                <span>Honors &amp; Talks</span>
              </div>

              <div className="flex flex-col gap-4">
                {ACHIEVEMENTS_DATA.map((ach) => {
                  const Icon = ach.kind === "award" ? Award : Mic;
                  return (
                    <div
                      key={ach.title}
                      className="flex items-start gap-3.5 rounded-xl border border-line bg-canvas p-4"
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-accent">
                        <Icon size={16} />
                      </div>
                      <div>
                        <div className="font-mono text-[10.5px] text-ink-muted">
                          {ach.context}
                        </div>
                        <h3 className="mt-0.5 font-display text-sm font-semibold text-ink">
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

          {/* Right Column: Compact Verified Certifications */}
          <div className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-6">
            <div>
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                  <BadgeCheck size={14} className="text-accent" />
                  <span>Verified Certifications</span>
                </div>
                <span className="font-mono text-[11px] text-ink-muted">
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
                    className="group flex min-h-[56px] items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-surface-elevated"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-ink transition-colors group-hover:text-accent">
                        {cert.title}
                      </div>
                      <div className="mt-0.5 font-mono text-[11px] text-ink-muted">
                        {cert.issuer}
                      </div>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-md border border-line bg-surface px-2.5 py-1 font-mono text-[10.5px] text-ink-secondary transition-colors group-hover:border-accent group-hover:text-accent">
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
    </section>
  );
}
