"use client";

import React from "react";
import { CheckCircle2, ExternalLink } from "lucide-react";
import CaseStudyShell, {
  CaseStudySectionLabel,
} from "@/components/case-study/CaseStudyShell";
import TransitionLink from "@/components/TransitionLink";
import { PROJECTS_DATA } from "@/data/projects";

export default function ProjectDetailsView({ slug }: { slug: string }) {
  const project = PROJECTS_DATA[slug];

  if (!project) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-canvas px-5 text-center">
        <p className="font-mono text-sm text-accent">
          404 · Project not found
        </p>
        <TransitionLink
          href="/"
          className="rounded-xl border border-line bg-surface px-4 py-2 text-xs font-medium text-ink hover:border-accent"
        >
          Return to Selected Work
        </TransitionLink>
      </div>
    );
  }

  return (
    <CaseStudyShell project={project}>
      {/* Video Demo Section (e.g., Idea2System) */}
      {project.video && (
        <section className="border-b border-line bg-surface">
          <div className="mx-auto max-w-[1120px] px-5 py-12 sm:px-8 md:py-16">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <div>
                <CaseStudySectionLabel label="Product Walkthrough" />
                <h2 className="font-display text-xl font-bold text-ink">
                  Architecture &amp; System Demo
                </h2>
              </div>
              <a
                href={`https://www.youtube.com/watch?v=${project.video}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-canvas px-3 py-1.5 font-mono text-xs text-ink-secondary hover:border-accent hover:text-accent"
              >
                <span>Watch on YouTube</span>
                <ExternalLink size={12} />
              </a>
            </div>

            <div className="overflow-hidden rounded-2xl border border-line bg-black shadow-xl">
              <div className="relative aspect-video w-full">
                <iframe
                  src={`https://www.youtube.com/embed/${project.video}?rel=0&modestbranding=1`}
                  title={`${project.name} — Demo Video`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full border-0"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Main Content Split */}
      <section className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8 md:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.35fr_0.9fr]">
          {/* Left: Engineering Challenges & Solutions */}
          <div>
            <CaseStudySectionLabel label="Engineering Challenges & Solutions" />
            <h2 className="mb-6 font-display text-2xl font-bold text-ink">
              Architectural Decisions
            </h2>

            <div className="flex flex-col gap-5">
              {project.problems.map((prob, idx) => (
                <div
                  key={prob.title}
                  className="rounded-2xl border border-line bg-surface p-6"
                >
                  <div className="flex items-center gap-2.5 border-b border-line pb-3">
                    <span className="font-mono text-xs font-semibold text-accent">
                      0{idx + 1}
                    </span>
                    <h3 className="font-display text-base font-semibold text-ink">
                      {prob.title}
                    </h3>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                    <span className="font-mono text-xs font-semibold text-ink-muted">
                      Challenge:{" "}
                    </span>
                    {prob.description}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink">
                    <span className="font-mono text-xs font-semibold text-accent">
                      Solution:{" "}
                    </span>
                    {prob.solution}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Engagement Specifications & Deliverables */}
          <div className="flex flex-col gap-8">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <CaseStudySectionLabel label="Project Specifications" />
              <div className="flex flex-col gap-4 divide-y divide-line">
                <div>
                  <p className="font-mono text-[11px] text-ink-muted uppercase">
                    Client / Organization
                  </p>
                  <p className="mt-1 text-sm font-semibold text-ink">
                    {project.client.name}
                  </p>
                </div>
                <div className="pt-4">
                  <p className="font-mono text-[11px] text-ink-muted uppercase">
                    Industry Vertical
                  </p>
                  <p className="mt-1 text-sm text-ink-secondary">
                    {project.client.industry}
                  </p>
                </div>
                <div className="pt-4">
                  <p className="font-mono text-[11px] text-ink-muted uppercase">
                    Engagement Scope
                  </p>
                  <p className="mt-1 font-mono text-sm font-medium text-accent">
                    {project.client.duration}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6">
              <CaseStudySectionLabel label="Delivered Outcomes" />
              <ul className="flex flex-col gap-3">
                {project.client.deliverables.map((deliv) => (
                  <li
                    key={deliv}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                  >
                    <CheckCircle2
                      size={16}
                      className="mt-0.5 shrink-0 text-emerald"
                    />
                    <span>{deliv}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </CaseStudyShell>
  );
}
