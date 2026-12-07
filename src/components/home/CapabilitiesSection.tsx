"use client";

import React from "react";
import { Cpu, GitBranch, Server } from "lucide-react";
import {
  CAPABILITY_GROUPS,
  DOMAIN_PILLARS,
  SITE_CONFIG,
} from "@/data/site";

const PILLAR_ICONS = [Server, Cpu, GitBranch];

export default function CapabilitiesSection() {
  return (
    <section id="capabilities" className="scroll-mt-16 border-b border-line">
      <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 md:py-24">
        <div>
          <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">
            Capabilities &amp; Stack
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            Systems engineering built for production reliability.
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.3fr] lg:gap-10">
          {/* Left: Engineering Narrative & Domain Pillars */}
          <div className="flex flex-col justify-between gap-6">
            <p className="max-w-[60ch] text-[15px] leading-relaxed text-ink-secondary">
              {SITE_CONFIG.summary}
            </p>

            <div className="flex flex-col gap-3">
              {DOMAIN_PILLARS.map((pillar, idx) => {
                const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                return (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-3.5 rounded-xl border border-line bg-surface p-4"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line bg-surface-elevated text-accent">
                      <Icon size={17} />
                    </div>
                    <div>
                      <h3 className="font-display text-sm font-semibold text-ink">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                        {pillar.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: 4-Quadrant Scannable Tech Stack Matrix */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {CAPABILITY_GROUPS.map((group) => (
              <div
                key={group.category}
                className="flex flex-col justify-between rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-line-hover"
              >
                <div>
                  <h3 className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                    {group.category}
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-line bg-canvas px-2.5 py-1 font-mono text-xs text-ink-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
