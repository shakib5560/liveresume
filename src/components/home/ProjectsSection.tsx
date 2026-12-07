"use client";

import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, Play } from "lucide-react";
import TransitionLink from "@/components/TransitionLink";
import ProjectLogo from "@/components/ProjectLogo";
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

function renderFlagshipVisual(slug: string) {
  if (slug === "autotaskx") return <AutoTaskXSchematic />;
  if (slug === "gitrabbit") return <GitRabbitSchematic />;
  return <NestAPISchematic />;
}

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectCategory>(
    "All"
  );

  const filteredProduction =
    activeCategory === "All"
      ? PRODUCTION_PROJECTS
      : PRODUCTION_PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="work" className="scroll-mt-16 border-b border-line">
      <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 md:py-24">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">
              Selected Work
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Flagship Systems &amp; Production Engineering
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-ink-secondary">
            Organized from core distributed architectures and open-source
            frameworks down to client platforms and UI design systems.
          </p>
        </div>

        {/* ─── Tier 1: Flagship Case Studies (50/50 Split Bento Cards) ─────── */}
        <div className="mt-10 flex flex-col gap-6">
          {FLAGSHIP_PROJECTS.map((proj, idx) => (
            <article
              key={proj.slug}
              className="group grid grid-cols-1 gap-6 rounded-2xl border border-line bg-surface p-6 transition-colors hover:border-line-hover sm:p-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8"
            >
              {/* Left Info Column */}
              <div className="flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <ProjectLogo
                        slug={proj.slug}
                        name={proj.name}
                        logo={proj.logo}
                        treatment={proj.logoTreatment}
                        isWordmark={proj.logoIsWordmark}
                        size="md"
                      />
                      <div>
                        <span className="font-mono text-[11px] font-medium tracking-wider text-accent uppercase">
                          0{idx + 1} · {proj.badge}
                        </span>
                        <h3 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
                          {proj.name}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-sm font-medium text-ink sm:text-base">
                    {proj.outcomeHeadline}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    {proj.shortDesc}
                  </p>

                  {/* Metrics Strip */}
                  {proj.metrics && (
                    <div className="mt-5 grid grid-cols-3 gap-2.5">
                      {proj.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="rounded-xl border border-line bg-canvas px-3 py-2.5"
                        >
                          <div className="font-mono text-sm font-bold text-accent tabular-nums sm:text-base">
                            {m.value}
                          </div>
                          <div className="mt-0.5 font-mono text-[10px] leading-tight text-ink-muted">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.techTags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-line bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <TransitionLink
                    href={`/projects/${proj.slug}`}
                    className="inline-flex shrink-0 items-center gap-2 font-mono text-xs font-semibold text-ink transition-colors group-hover:text-accent"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight
                      size={14}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </TransitionLink>
                </div>
              </div>

              {/* Right Visual Artifact Column */}
              <div>{renderFlagshipVisual(proj.slug)}</div>
            </article>
          ))}
        </div>

        {/* ─── Tier 2: Production & Client Engineering ──────────────────────── */}
        <div className="mt-16">
          <div className="flex flex-col justify-between gap-4 border-b border-line pb-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="font-display text-lg font-semibold text-ink">
                Production &amp; Client Platforms
              </h3>
              <p className="mt-0.5 text-xs text-ink-muted">
                Commercial marketplaces, AI pipelines, and collaborative
                storefront engineering.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div
              role="tablist"
              aria-label="Filter production projects by category"
              className="flex flex-wrap gap-1.5"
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
                    className={`cursor-pointer rounded-lg border px-3 py-1.5 font-mono text-[11px] transition-colors ${
                      isActive
                        ? "border-accent bg-accent-soft font-semibold text-accent"
                        : "border-line bg-surface text-ink-secondary hover:border-line-hover hover:text-ink"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredProduction.map((proj) => (
              <TransitionLink
                key={proj.slug}
                href={`/projects/${proj.slug}`}
                className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-line-hover hover:bg-surface-elevated"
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
                      className={`shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase ${
                        proj.isContribution
                          ? "border-accent/35 bg-accent-soft text-accent"
                          : "border-line bg-canvas text-ink-secondary"
                      }`}
                    >
                      {proj.badge || (proj.isContribution ? "Contributor" : "Core System")}
                    </span>
                  </div>

                  <div className="mt-5">
                    <h4 className="font-display text-lg font-bold text-ink">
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
                  <div className="mb-4 flex flex-wrap items-center gap-2 font-mono text-[11px] text-accent">
                    <span>{proj.meta}</span>
                    {proj.video && (
                      <span className="inline-flex items-center gap-1 rounded-md border border-line bg-canvas px-2 py-0.5 text-[10px] text-ink-secondary">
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
                          className="rounded-md border border-line bg-canvas px-2 py-0.5 font-mono text-[10.5px] text-ink-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-medium text-ink-secondary transition-colors group-hover:text-accent">
                      <span>Details</span>
                      <ArrowUpRight size={14} />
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
            <h3 className="font-display text-base font-semibold text-ink">
              Additional Platforms &amp; Productized UI
            </h3>
            <span className="font-mono text-[11px] text-ink-muted">
              {ARCHIVE_PROJECTS.length} Builds
            </span>
          </div>

          <div className="overflow-hidden rounded-2xl border border-line bg-surface divide-y divide-line">
            {ARCHIVE_PROJECTS.map((proj) => (
              <TransitionLink
                key={proj.slug}
                href={`/projects/${proj.slug}`}
                className="group flex flex-col gap-4 px-5 py-4 transition-colors hover:bg-surface-elevated sm:flex-row sm:items-center sm:justify-between"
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
                      <span className="font-display text-sm font-semibold text-ink">
                        {proj.name}
                      </span>
                      <span className="rounded-md border border-line bg-canvas px-2 py-0.5 font-mono text-[10px] text-ink-muted">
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
                        className="rounded-md border border-line bg-canvas px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-medium text-ink-secondary transition-colors group-hover:text-accent">
                    <span>Case Study</span>
                    <ArrowUpRight size={14} />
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
