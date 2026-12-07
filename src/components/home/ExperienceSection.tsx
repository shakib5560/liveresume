"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { EXPERIENCE_DATA } from "@/data/experience";

export default function ExperienceSection() {
  // Primary role's challenge deep-dive can be toggled independently; impact & responsibilities for current role are always visible.
  const [expandedChallenges, setExpandedChallenges] = useState<
    Record<string, boolean>
  >({
    rajtech: false,
  });

  const toggleChallenges = (id: string) => {
    setExpandedChallenges((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="experience" className="scroll-mt-16 border-b border-line">
      <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 md:py-24">
        <div>
          <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">
            Experience
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Impact-First Engineering Timeline
          </h2>
        </div>

        {/* Vertical Timeline */}
        <div className="relative mt-10 flex flex-col gap-10 border-l border-line pl-6 sm:pl-8">
          {EXPERIENCE_DATA.map((exp) => {
            const isChallengesOpen = Boolean(expandedChallenges[exp.id]);
            return (
              <article
                key={exp.id}
                className="relative rounded-2xl border border-line bg-surface p-6 sm:p-7"
              >
                {/* Timeline Dot */}
                <span
                  aria-hidden="true"
                  className={`absolute -left-[31px] top-8 flex h-3.5 w-3.5 items-center justify-center rounded-full border sm:-left-[39px] ${
                    exp.isCurrent
                      ? "border-accent bg-accent"
                      : "border-line-hover bg-canvas"
                  }`}
                />

                {/* Role Header */}
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display text-lg font-bold text-ink sm:text-xl">
                        {exp.company}
                      </h3>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase ${
                          exp.isCurrent
                            ? "border-emerald/40 bg-emerald-soft text-emerald"
                            : "border-line bg-canvas text-ink-muted"
                        }`}
                      >
                        {exp.type}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-accent">
                      {exp.role}
                    </p>
                  </div>

                  <div className="font-mono text-xs text-ink-muted sm:text-right">
                    <div>{exp.period}</div>
                    <div className="mt-0.5">{exp.location}</div>
                  </div>
                </div>

                {/* Upfront Impact Metrics */}
                <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                  {exp.impact.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-line bg-canvas px-3.5 py-2.5"
                    >
                      <div className="font-mono text-base font-bold text-ink tabular-nums">
                        {item.metric}
                      </div>
                      <div className="mt-0.5 text-[11px] text-ink-muted">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Responsibilities (Always Visible for Current Role, Concise List for Others) */}
                <ul className="mt-5 flex flex-col gap-2.5 text-sm leading-relaxed text-ink-secondary">
                  {exp.responsibilities.map((r, ri) => (
                    <li key={ri} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                      />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack & Challenge Drawer Toggle */}
                <div className="mt-6 flex flex-col justify-between gap-4 border-t border-line pt-4 sm:flex-row sm:items-center">
                  <div className="flex flex-wrap gap-1.5">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-line bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleChallenges(exp.id)}
                    aria-expanded={isChallengesOpen}
                    className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-2 self-start rounded-lg border border-line bg-canvas px-3.5 py-1.5 font-mono text-xs font-medium text-ink-secondary transition-colors hover:border-line-hover hover:text-ink sm:self-auto"
                  >
                    <span>
                      {isChallengesOpen
                        ? "Hide technical notes"
                        : `Technical challenges (${exp.challenges.length})`}
                    </span>
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${
                        isChallengesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>

                {/* Expandable Technical Challenges & Key Learnings */}
                <AnimatePresence initial={false}>
                  {isChallengesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-5 grid grid-cols-1 gap-4 border-t border-line pt-5 md:grid-cols-2">
                        {exp.challenges.map((ch) => (
                          <div
                            key={ch.title}
                            className="rounded-xl border border-line bg-canvas p-4"
                          >
                            <h4 className="font-display text-sm font-semibold text-ink">
                              {ch.title}
                            </h4>
                            <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                              <span className="font-mono font-medium text-ink-muted">
                                Problem:{" "}
                              </span>
                              {ch.problem}
                            </p>
                            <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                              <span className="font-mono font-medium text-accent">
                                Solution:{" "}
                              </span>
                              {ch.solution}
                            </p>
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 rounded-xl border border-line bg-canvas p-4">
                        <p className="font-mono text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                          Key Engineering Learnings
                        </p>
                        <ul className="mt-2 flex flex-col gap-1.5 text-xs leading-relaxed text-ink-secondary">
                          {exp.keyLearnings.map((learning) => (
                            <li key={learning}>• {learning}</li>
                          ))}
                        </ul>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
