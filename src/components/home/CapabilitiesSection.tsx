"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, GitBranch, Server } from "lucide-react";
import { CAPABILITY_GROUPS, DOMAIN_PILLARS } from "@/data/site";

const PILLAR_ICONS = [Server, Cpu, GitBranch];

export default function CapabilitiesSection() {
  return (
    <section
      id="capabilities"
      className="relative scroll-mt-24 border-y border-line/60 bg-surface/30"
    >
      <div className="mx-auto max-w-[1160px] px-5 py-16 sm:px-8 md:py-24">
        {/* Centered Micro Heading (Mirrors Reference Hairline Grid Header) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-accent uppercase">
            Capabilities &amp; Production Stack
          </p>
          <h2 className="mt-3 font-display text-3xl leading-[1.12] font-extrabold tracking-[-0.025em] text-ink sm:text-4xl">
            Systems engineering built for{" "}
            <span className="text-accent">production reliability</span>
          </h2>
        </motion.div>

        {/* Top Row: 3-Column Hairline-Divided Domain Pillars Strip */}
        <div className="mt-12 overflow-hidden rounded-2xl border border-line bg-surface divide-y divide-line md:grid md:grid-cols-3 md:divide-x md:divide-y-0">
          {DOMAIN_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
            return (
              <div
                key={pillar.title}
                className="group flex flex-col justify-between p-6 transition-colors hover:bg-surface-elevated/60 sm:p-7"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-canvas text-accent transition-colors group-hover:border-accent/40">
                    <Icon size={18} />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-ink">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-secondary sm:text-[13px]">
                    {pillar.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Matrix: 4-Column Hairline-Bordered Tech Stack Grid */}
        <div className="mt-5 overflow-hidden rounded-2xl border border-line bg-surface divide-y divide-line sm:grid sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {CAPABILITY_GROUPS.map((group, idx) => (
            <div
              key={group.category}
              className={`flex flex-col p-6 ${
                idx % 2 === 1 ? "sm:border-l sm:border-line" : ""
              } ${idx >= 2 ? "sm:border-t sm:border-line lg:border-t-0" : ""} ${
                idx > 0 ? "lg:border-l lg:border-line" : ""
              }`}
            >
              <h3 className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                {group.category}
              </h3>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-[2px] border border-line bg-canvas px-2.5 py-1 font-mono text-[11px] text-ink-secondary transition-colors hover:border-line-hover hover:text-ink"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
