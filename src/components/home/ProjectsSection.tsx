"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Asterisk, Play, Sparkles } from "lucide-react";
import TransitionLink from "@/components/TransitionLink";
import ProjectLogo from "@/components/ProjectLogo";
import { EditorialNote } from "@/components/SignatureMark";
import {
  AutoTaskXSchematic,
  GitRabbitSchematic,
  NestAPISchematic,
} from "@/components/home/FlagshipVisuals";
import {
  ARCHIVE_PROJECTS,
  FLAGSHIP_PROJECTS,
  PRODUCTION_PROJECTS,
  type ProjectCategory,
} from "@/data/projects";

const FILTER_OPTIONS: ("All" | ProjectCategory)[] = [
  "All",
  "Backend & AI",
  "Full-Stack & E-Commerce",
  "Frontend & UI",
];

type BlueprintSlug = "nestapi" | "autotaskx" | "gitrabbit";

const FLAGSHIP_WHISPER: Record<string, string> = {
  autotaskx: "Industrial IoT",
  nestapi: "Open Source",
  gitrabbit: "Multi-Agent AI",
};

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>(
    "All"
  );
  const [activeBlueprint, setActiveBlueprint] =
    useState<BlueprintSlug>("nestapi");

  const orderedFlagships = [
    FLAGSHIP_PROJECTS.find((p) => p.slug === "autotaskx"),
    FLAGSHIP_PROJECTS.find((p) => p.slug === "nestapi"),
    FLAGSHIP_PROJECTS.find((p) => p.slug === "gitrabbit"),
  ].filter((p): p is NonNullable<typeof p> => Boolean(p));

  const filteredProduction =
    activeCategory === "All"
      ? PRODUCTION_PROJECTS
      : PRODUCTION_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="work" className="relative scroll-mt-24 overflow-hidden">
      <div className="mx-auto max-w-[1160px] px-5 py-16 sm:px-8 md:py-24">
        {/* Centered Flagship Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-accent uppercase">
            Selected Flagship Systems
          </p>
          <h2 className="mt-3 font-display text-3xl leading-[1.1] font-extrabold tracking-[-0.025em] text-ink sm:text-4xl">
            Architectures &amp; <span className="text-accent">Open Source</span>{" "}
            Built for Scale
          </h2>
          <p className="mt-3.5 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
            From boot-time AOT Python frameworks on PyPI to sub-25ms industrial
            IoT ERP gateways and multi-agent repository intelligence.
          </p>
        </motion.div>

        {/* ─── Tier 1: Iconic 3-Card Elevated Flagship Showcase ─── */}
        <div className="relative mt-16 grid grid-cols-1 items-center gap-6 lg:grid-cols-3 lg:gap-7">
          {orderedFlagships.map((proj) => {
            const isCenterHero = proj.slug === "nestapi";
            return (
              <div key={proj.slug} className="relative">
                {isCenterHero && (
                  <EditorialNote
                    label="Flagship release"
                    arrow="down-right"
                    accent
                    className="absolute -top-11 -left-8 z-20 hidden lg:inline-flex"
                  />
                )}

                <article
                  className={`obsidian-card obsidian-card-interactive group relative flex flex-col justify-between overflow-hidden rounded-xl ${
                    isCenterHero
                      ? "border-accent/40 p-7 shadow-[inset_0_2px_0_rgba(255,255,255,1),inset_0_-3px_6px_rgba(0,82,174,0.08),0_26px_54px_-16px_rgba(0,92,188,0.28),0_4px_12px_rgba(12,42,88,0.08)] sm:p-8 lg:-my-6 lg:min-h-[560px]"
                      : "p-6 sm:p-7 lg:min-h-[480px]"
                  }`}
                >
                  {isCenterHero ? (
                    <>
                      <div
                        aria-hidden="true"
                        className="spotlight-gold pointer-events-none absolute inset-x-0 top-0 h-52"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-2.5 rounded-lg border border-dashed border-accent/18"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1.5 left-1.5 z-20 h-3 w-3 rounded-tl-[4px] border-t-2 border-l-2 border-accent/65"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-1.5 right-1.5 z-20 h-3 w-3 rounded-tr-[4px] border-t-2 border-r-2 border-accent/65"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-1.5 left-1.5 z-20 h-3 w-3 rounded-bl-[4px] border-b-2 border-l-2 border-accent/65"
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-1.5 bottom-1.5 z-20 h-3 w-3 rounded-br-[4px] border-r-2 border-b-2 border-accent/65"
                      />
                    </>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="spotlight-steel pointer-events-none absolute inset-x-0 top-0 h-36"
                    />
                  )}

                  <div className="relative z-10">
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <span className="font-serif text-sm tracking-wide text-ink-muted italic">
                        {FLAGSHIP_WHISPER[proj.slug] || proj.category}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                          isCenterHero
                            ? "border-accent/35 bg-accent-soft text-accent"
                            : "well-3d text-ink-muted"
                        }`}
                      >
                        {isCenterHero && <Sparkles size={10} />}
                        {proj.badge}
                      </span>
                    </div>

                    <div className="flex items-center gap-3.5">
                      <ProjectLogo
                        slug={proj.slug}
                        name={proj.name}
                        logo={proj.logo}
                        treatment={proj.logoTreatment}
                        isWordmark={proj.logoIsWordmark}
                        size={isCenterHero ? "md" : "sm"}
                      />
                      <div className="min-w-0">
                        <h3 className="font-display text-2xl font-extrabold tracking-tight text-ink">
                          {proj.name}
                          {isCenterHero && (
                            <span className="ml-2 align-middle font-mono text-xs font-semibold text-accent">
                              v3.0.0
                            </span>
                          )}
                        </h3>
                      </div>
                    </div>

                    <div className="mt-5">
                      <p className="text-sm font-semibold text-ink">
                        {proj.outcomeHeadline}
                      </p>
                      <p className="mt-2.5 text-[13px] leading-relaxed text-ink-secondary">
                        {proj.shortDesc}
                      </p>
                    </div>

                    {proj.metrics && (
                      <div className="mt-5 grid grid-cols-3 gap-2">
                        {proj.metrics.map((m) => (
                          <div
                            key={m.label}
                            className="well-3d rounded-lg px-2 py-2.5 text-center"
                          >
                            <div className="font-mono text-sm font-bold text-accent tabular-nums">
                              {m.value}
                            </div>
                            <div className="mt-0.5 font-mono text-[9.5px] leading-tight text-ink-muted">
                              {m.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="relative z-10 mt-6 border-t border-line pt-5">
                    <div className="flex flex-wrap gap-1.5">
                      {proj.techTags.slice(0, 4).map((tag) => (
                        <span
                          key={tag}
                          className="well-3d rounded-md px-2 py-0.5 font-mono text-[10.5px] text-ink-secondary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-5 flex flex-col gap-2.5">
                      <TransitionLink
                        href={`/projects/${proj.slug}`}
                        className={`inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-xs font-bold ${
                          isCenterHero ? "btn-primary-3d" : "btn-secondary-3d"
                        }`}
                      >
                        <span>
                          {isCenterHero
                            ? "Explore NestAPI v3.0.0"
                            : "Read Case Study"}
                        </span>
                        <ArrowRight
                          size={14}
                          className="transition-transform duration-200 group-hover:translate-x-0.5"
                        />
                      </TransitionLink>

                      {isCenterHero && (
                        <a
                          href={proj.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-secondary-3d inline-flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold"
                        >
                          <span>Docs &amp; PyPI Package</span>
                          <ArrowUpRight size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>

        {/* ─── Tier 1.5: Split Visual Product Showcase (Sunlit Ice Studio Plates) ─── */}
        <div className="obsidian-card relative mt-16 overflow-hidden rounded-xl p-6 sm:p-10">
          <div
            aria-hidden="true"
            className="spotlight-steel pointer-events-none absolute inset-y-0 left-0 w-1/2 opacity-80"
          />
          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Editorial Narrative */}
            <div className="relative lg:col-span-5">
              <div className="well-3d inline-flex h-8 w-8 items-center justify-center rounded-lg text-accent">
                <Asterisk size={16} />
              </div>

              <p className="mt-4 font-mono text-[10.5px] font-semibold tracking-[0.22em] text-ink-muted uppercase">
                Flagship Product Interfaces
              </p>

              <h3 className="mt-2.5 font-display text-2xl leading-[1.12] font-extrabold tracking-[-0.025em] text-ink sm:text-3xl">
                Built from{" "}
                <span className="font-serif text-[1.12em] font-normal italic">
                  first principles
                </span>{" "}
                for <span className="text-accent">AI &amp; Industrial</span>{" "}
                scale.
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                Beyond APIs and background workers, I ship full production
                interfaces — from{" "}
                <strong className="font-semibold text-ink">GitRabbit</strong>{" "}
                multi-agent repository intelligence to{" "}
                <strong className="font-semibold text-ink">AutoTaskX</strong>{" "}
                real-time textile ERP workspaces.{" "}
                <span className="font-serif text-[15px] text-ink-muted italic">
                  Select a flagship view to inspect the full case study.
                </span>
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <TransitionLink
                  href="/projects/gitrabbit"
                  className="btn-primary-3d group inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-4 py-2 font-mono text-xs font-semibold"
                >
                  <span>GitRabbit AI</span>
                  <ArrowUpRight
                    size={13}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </TransitionLink>

                <TransitionLink
                  href="/projects/autotaskx"
                  className="btn-secondary-3d group inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-4 py-2 font-mono text-xs font-semibold"
                >
                  <span>AutoTaskX ERP</span>
                  <ArrowUpRight
                    size={13}
                    className="text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  />
                </TransitionLink>
              </div>
            </div>

            {/* Right Clean Sunlit 3D Studio Mockup Stage */}
            <div className="relative lg:col-span-7">
              <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:-rotate-[1.5deg]">
                {/* GitRabbit MacBook Mockup Card */}
                <TransitionLink
                  href="/projects/gitrabbit"
                  className="obsidian-card obsidian-card-interactive group relative overflow-hidden rounded-xl p-3.5"
                >
                  <div className="well-3d relative aspect-[3/2] w-full overflow-hidden rounded-lg bg-gradient-to-b from-[#edf5ff] to-[#dbeeff]">
                    <Image
                      src="/GitRabbit AI Code Review MacBook Mockup(1).png"
                      alt="GitRabbit AI Code Review MacBook desktop interface"
                      fill
                      loading="eager"
                      unoptimized
                      sizes="(max-width: 768px) 92vw, 340px"
                      className="object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <div>
                      <div className="font-mono text-[10px] font-semibold tracking-wider text-accent uppercase">
                        AI Code Intelligence
                      </div>
                      <div className="text-xs font-semibold text-ink">
                        GitRabbit · Desktop Console
                      </div>
                    </div>
                    <ArrowUpRight
                      size={14}
                      className="shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    />
                  </div>
                </TransitionLink>

                {/* AutoTaskX Textile SaaS Laptop Mockup Card */}
                <TransitionLink
                  href="/projects/autotaskx"
                  className="obsidian-card obsidian-card-interactive group relative overflow-hidden rounded-xl p-3.5 sm:translate-y-4"
                >
                  <div className="well-3d relative aspect-[3/2] w-full overflow-hidden rounded-lg bg-gradient-to-b from-[#edf5ff] to-[#dbeeff]">
                    <Image
                      src="/AutoTaskX Textile SaaS Laptop Mockup(1).png"
                      alt="AutoTaskX Industrial Textile SaaS laptop interface"
                      fill
                      loading="eager"
                      unoptimized
                      sizes="(max-width: 768px) 92vw, 340px"
                      className="object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-3 flex items-center justify-between gap-2">
                    <div>
                      <div className="font-mono text-[10px] font-semibold tracking-wider text-accent uppercase">
                        Industrial IoT &amp; ERP
                      </div>
                      <div className="text-xs font-semibold text-ink">
                        AutoTaskX · Textile OS
                      </div>
                    </div>
                    <ArrowUpRight
                      size={14}
                      className="shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    />
                  </div>
                </TransitionLink>
              </div>

              <div className="mt-6 flex justify-end lg:mt-8">
                <EditorialNote label="Click to inspect" arrow="up-right" />
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Architecture Blueprints Inspector */}
        <div className="obsidian-card mt-8 overflow-hidden rounded-xl p-5 sm:p-7">
          <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-center">
            <div>
              <p className="font-mono text-[10.5px] font-semibold tracking-widest text-accent uppercase">
                System Blueprints
              </p>
              <h3 className="mt-1 font-display text-lg font-bold text-ink">
                Interactive Architecture Schematics
              </h3>
            </div>

            <div
              role="tablist"
              aria-label="Select flagship architecture schematic"
              className="flex flex-wrap gap-2"
            >
              {(
                [
                  { id: "nestapi", label: "NestAPI v3.0.0" },
                  { id: "autotaskx", label: "AutoTaskX ERP" },
                  { id: "gitrabbit", label: "GitRabbit Agents" },
                ] as const
              ).map((tab) => {
                const active = activeBlueprint === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveBlueprint(tab.id)}
                    className={`cursor-pointer rounded-lg px-3.5 py-1.5 font-mono text-[11px] font-semibold ${
                      active ? "btn-primary-3d" : "btn-chip-3d"
                    }`}
                  >
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-5">
            {activeBlueprint === "nestapi" && <NestAPISchematic />}
            {activeBlueprint === "autotaskx" && <AutoTaskXSchematic />}
            {activeBlueprint === "gitrabbit" && <GitRabbitSchematic />}
          </div>
        </div>

        {/* ─── Tier 2: Production & Client Engineering ──────────────────────── */}
        <div className="mt-20">
          <div className="flex flex-col justify-between gap-5 border-b border-line pb-6 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-accent uppercase">
                Commercial &amp; Client Delivery
              </p>
              <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                Production Platforms &amp;{" "}
                <span className="text-accent">Storefronts</span>
              </h3>
              <p className="mt-1.5 text-sm text-ink-secondary">
                High-traffic marketplaces, containerized LLM pipelines, and
                collaborative luxury storefront engineering.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter production projects by category"
              className="flex flex-wrap gap-2 md:shrink-0 md:flex-nowrap"
            >
              {FILTER_OPTIONS.map((cat) => {
                const isActive = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat)}
                    className={`cursor-pointer whitespace-nowrap rounded-lg px-3 py-1.5 font-mono text-[11px] font-medium ${
                      isActive ? "btn-primary-3d font-semibold" : "btn-chip-3d"
                    }`}
                  >
                    <span>{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredProduction.map((proj) => (
              <TransitionLink
                key={proj.slug}
                href={`/projects/${proj.slug}`}
                className="obsidian-card obsidian-card-interactive group flex h-full flex-col justify-between rounded-xl p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <ProjectLogo
                      slug={proj.slug}
                      name={proj.name}
                      logo={proj.logo}
                      treatment={proj.logoTreatment}
                      isWordmark={proj.logoIsWordmark}
                      size="md"
                    />
                    <span
                      className={`shrink-0 rounded-md border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                        proj.isContribution
                          ? "border-accent/35 bg-accent-soft text-accent"
                          : "well-3d text-ink-secondary"
                      }`}
                    >
                      {proj.badge ||
                        (proj.isContribution ? "Contributor" : "Core System")}
                    </span>
                  </div>

                  <div className="mt-5">
                    <h4 className="font-display text-xl font-bold text-ink">
                      {proj.name}
                    </h4>
                    <p className="mt-0.5 text-xs font-medium text-ink-muted">
                      {proj.role}
                    </p>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {proj.shortDesc}
                  </p>
                </div>

                <div className="mt-5">
                  <div className="mb-4 flex flex-wrap items-center gap-2 font-mono text-[11px] font-medium text-accent">
                    <span>{proj.meta}</span>
                    {proj.video && (
                      <span className="well-3d inline-flex items-center gap-1 rounded-md px-2.5 py-0.5 text-[10px] text-ink-secondary">
                        <Play size={10} />
                        Video Demo
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-3 border-t border-line pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {proj.techTags.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="well-3d rounded-md px-2 py-0.5 font-mono text-[10.5px] text-ink-secondary"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-ink-secondary transition-colors group-hover:text-accent">
                      <span>Details</span>
                      <ArrowUpRight
                        size={14}
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </span>
                  </div>
                </div>
              </TransitionLink>
            ))}
          </div>
        </div>

        {/* ─── Tier 3: Productized UI & Engineering Archive ────────────────── */}
        <div className="mt-14">
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h3 className="font-display text-lg font-bold text-ink">
              Additional Platforms &amp; Productized UI
            </h3>
            <span className="font-mono text-[11px] text-ink-muted">
              {ARCHIVE_PROJECTS.length} Builds
            </span>
          </div>

          <div className="obsidian-card divide-y divide-line overflow-hidden rounded-xl">
            {ARCHIVE_PROJECTS.map((proj) => (
              <TransitionLink
                key={proj.slug}
                href={`/projects/${proj.slug}`}
                className="group flex flex-col gap-4 px-5 py-4 transition-colors duration-200 hover:bg-surface-elevated/70 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-center gap-4">
                  <ProjectLogo
                    slug={proj.slug}
                    name={proj.name}
                    logo={proj.logo}
                    treatment={proj.logoTreatment}
                    isWordmark={proj.logoIsWordmark}
                    size="sm"
                  />
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-sm font-bold text-ink">
                        {proj.name}
                      </span>
                      <span className="well-3d rounded-md px-2 py-0.5 font-mono text-[10px] text-ink-muted">
                        {proj.badge}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-ink-secondary">
                      {proj.outcomeHeadline}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
                  <div className="hidden flex-wrap gap-1.5 md:flex">
                    {proj.techTags.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="well-3d rounded-md px-2 py-0.5 font-mono text-[10px] text-ink-secondary"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-ink-secondary transition-colors group-hover:text-accent">
                    <span>Case Study</span>
                    <ArrowUpRight
                      size={14}
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </div>
              </TransitionLink>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
