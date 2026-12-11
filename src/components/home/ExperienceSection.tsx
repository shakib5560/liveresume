"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Briefcase, ChevronDown } from "lucide-react";
import { EditorialNote, FlowConnector } from "@/components/SignatureMark";
import { EXPERIENCE_DATA } from "@/data/experience";

export default function ExperienceSection() {
  const [expandedChallenges, setExpandedChallenges] = useState<
    Record<string, boolean>
  >({
    rajtech: false,
  });

  const toggleChallenges = (id: string) => {
    setExpandedChallenges((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" className="relative scroll-mt-24 overflow-hidden">
      {/* Subtle Peripheral Blurred Depth Ghost Cards (Screenshot 3 Spatial Depth, xl+ only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-44 -left-24 hidden h-64 w-64 -rotate-6 rounded-[2px] border border-line/50 bg-surface/40 p-5 opacity-25 blur-[2px] select-none 2xl:block"
      >
        <div className="h-2 w-24 bg-ink-muted/30" />
        <div className="mt-4 space-y-2.5">
          <div className="h-1.5 w-full bg-ink-muted/20" />
          <div className="h-1.5 w-5/6 bg-ink-muted/20" />
          <div className="h-1.5 w-4/6 bg-ink-muted/15" />
        </div>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-36 hidden h-64 w-64 rotate-6 rounded-[2px] border border-line/50 bg-surface/40 p-5 opacity-25 blur-[2px] select-none 2xl:block"
      >
        <div className="h-2 w-20 bg-accent/25" />
        <div className="mt-4 space-y-2.5">
          <div className="h-1.5 w-full bg-ink-muted/20" />
          <div className="h-1.5 w-4/5 bg-ink-muted/20" />
          <div className="h-1.5 w-3/5 bg-ink-muted/15" />
        </div>
      </div>

      <div className="mx-auto max-w-[1160px] px-5 py-16 sm:px-8 md:py-24">
        {/* Centered Editorial Heading + Top-Right Curved Editorial Note (Screenshot 3) */}
        <div className="relative mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-accent uppercase">
              Production Track Record
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[1.1] font-extrabold tracking-[-0.025em] text-ink sm:text-4xl">
              Proven across <span className="text-accent">high-traffic</span>{" "}
              backend teams &amp; production systems
            </h2>
            <p className="mt-3.5 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
              Impact-first engineering timeline — from scaling 200K+ daily API
              requests and cutting p95 latency by 79% to shipping international
              e-commerce backends.
            </p>
          </motion.div>

          <EditorialNote
            label="From production, for scale"
            arrow="down-left"
            className="absolute -right-28 bottom-0 hidden lg:inline-flex"
          />
        </div>

        {/* 3-Column Editorial Obsidian Card Grid (Razor-Sharp 2px Geometry) */}
        <div className="relative mt-12 grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
          {EXPERIENCE_DATA.map((exp, index) => {
            const isChallengesOpen = Boolean(expandedChallenges[exp.id]);
            return (
              <motion.article
                key={exp.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`obsidian-card relative flex flex-col justify-between overflow-hidden rounded-[2px] p-6 transition-colors hover:border-line-hover ${
                  exp.isCurrent ? "border-accent/30" : ""
                }`}
              >
                {exp.isCurrent && (
                  <>
                    <div
                      aria-hidden="true"
                      className="spotlight-gold pointer-events-none absolute inset-x-0 top-0 h-28"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 z-20 h-2.5 w-2.5 border-t border-l border-accent/65"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 right-0 z-20 h-2.5 w-2.5 border-t border-r border-accent/65"
                    />
                  </>
                )}

                <div className="relative z-10">
                  {/* Top Row: Company + Type Badge */}
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-lg font-bold tracking-tight text-ink">
                          {exp.company}
                        </h3>
                        <span
                          className={`rounded-[2px] border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                            exp.isCurrent
                              ? "border-emerald/40 bg-emerald-soft text-emerald"
                              : "border-line bg-canvas text-ink-muted"
                          }`}
                        >
                          {exp.type}
                        </span>
                      </div>
                      <p className="mt-1 text-xs font-semibold text-accent">
                        {exp.role}
                      </p>
                    </div>
                  </div>

                  {/* Period & Location */}
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] text-ink-muted">
                    <span>{exp.period}</span>
                    <span>·</span>
                    <span>{exp.location}</span>
                  </div>

                  {/* Upfront Impact Metrics Grid */}
                  <div className="mt-5 grid grid-cols-2 gap-2">
                    {exp.impact.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-[2px] border border-line bg-canvas/90 px-3 py-2.5"
                      >
                        <div className="font-mono text-sm font-bold text-ink tabular-nums">
                          {item.metric}
                        </div>
                        <div className="mt-0.5 text-[10.5px] leading-tight text-ink-muted">
                          {item.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Responsibilities List */}
                  <ul className="mt-5 flex flex-col gap-2.5 text-[13px] leading-relaxed text-ink-secondary">
                    {exp.responsibilities.map((r, ri) => (
                      <li key={ri} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-[1px] bg-accent"
                        />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack & Expandable Challenges Footer */}
                <div className="relative z-10 mt-6 border-t border-line pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-[2px] border border-line bg-canvas px-2 py-0.5 font-mono text-[10.5px] text-ink-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleChallenges(exp.id)}
                    aria-expanded={isChallengesOpen}
                    className="mt-4 flex min-h-[38px] w-full cursor-pointer items-center justify-between rounded-[2px] border border-line bg-canvas px-3.5 py-1.5 font-mono text-[11px] font-medium text-ink-secondary transition-colors hover:border-accent/50 hover:text-ink"
                  >
                    <span>
                      {isChallengesOpen
                        ? "Hide technical notes"
                        : `Technical challenges (${exp.challenges.length})`}
                    </span>
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${
                        isChallengesOpen ? "rotate-180 text-accent" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isChallengesOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 flex flex-col gap-3 border-t border-line pt-4">
                          {exp.challenges.map((ch) => (
                            <div
                              key={ch.title}
                              className="rounded-[2px] border border-line bg-canvas p-3.5"
                            >
                              <h4 className="font-display text-xs font-semibold text-ink">
                                {ch.title}
                              </h4>
                              <p className="mt-1.5 text-[11.5px] leading-relaxed text-ink-secondary">
                                <span className="font-mono font-semibold text-ink-muted">
                                  Problem:{" "}
                                </span>
                                {ch.problem}
                              </p>
                              <p className="mt-1.5 text-[11.5px] leading-relaxed text-ink-secondary">
                                <span className="font-mono font-semibold text-accent">
                                  Solution:{" "}
                                </span>
                                {ch.solution}
                              </p>
                            </div>
                          ))}

                          <div className="rounded-[2px] border border-line bg-canvas p-3.5">
                            <p className="font-mono text-[10px] font-semibold tracking-wider text-ink-muted uppercase">
                              Key Engineering Learnings
                            </p>
                            <ul className="mt-2 flex flex-col gap-1.5 text-[11.5px] leading-relaxed text-ink-secondary">
                              {exp.keyLearnings.map((learning) => (
                                <li key={learning}>• {learning}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom Summary Badge */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex items-center gap-2.5 rounded-[2px] border border-line bg-surface px-4 py-2 font-mono text-[11.5px] text-ink-secondary">
            <Briefcase size={13} className="text-accent" />
            <span>
              Nearly 3 Years Production Engineering · Promoted L1 → L2 at
              RajTech BD
            </span>
          </div>
        </div>
      </div>

      <FlowConnector direction="right-to-left" />
    </section>
  );
}
