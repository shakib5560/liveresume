"use client";

import React, { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  GitBranch,
  Lock,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import ProjectLogo from "@/components/ProjectLogo";
import PrivateRepoModal from "@/components/PrivateRepoModal";
import TransitionLink from "@/components/TransitionLink";
import { getNextProject, type ProjectDetails } from "@/data/projects";
import { SITE_CONFIG } from "@/data/site";

interface CaseStudyShellProps {
  project: ProjectDetails;
  subtitle?: string;
  heroNotice?: React.ReactNode;
  children: React.ReactNode;
}

export function CaseStudySectionLabel({ label }: { label: string }) {
  return (
    <p className="mb-3 font-mono text-[11px] font-semibold tracking-[0.2em] text-accent uppercase">
      {label}
    </p>
  );
}

export default function CaseStudyShell({
  project,
  subtitle,
  heroNotice,
  children,
}: CaseStudyShellProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const nextProject = getNextProject(project.slug);

  const renderRepoActions = () => {
    if (project.isPrivateRepo) {
      return (
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[2px] border border-line bg-surface px-5 py-2.5 text-xs font-medium text-ink-secondary transition-colors hover:border-accent hover:text-accent"
        >
          <Lock size={14} className="text-accent" />
          <span>Private Repository · Request Access</span>
        </button>
      );
    }

    if (typeof project.github === "string") {
      return (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-line bg-surface px-5 py-2.5 text-xs font-medium text-ink transition-colors hover:border-line-hover hover:bg-surface-elevated"
        >
          <GitBranch size={14} className="text-ink-muted" />
          <span>Source Repository</span>
          <ArrowUpRight size={13} className="text-ink-muted" />
        </a>
      );
    }

    return (
      <>
        {project.github.frontend && (
          <a
            href={project.github.frontend}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-line bg-surface px-5 py-2.5 text-xs font-medium text-ink transition-colors hover:border-line-hover hover:bg-surface-elevated"
          >
            <GitBranch size={14} className="text-ink-muted" />
            <span>Frontend Repo</span>
            <ArrowUpRight size={13} className="text-ink-muted" />
          </a>
        )}
        {project.github.backend &&
          (project.isBackendPrivate ? (
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-[2px] border border-line bg-surface px-5 py-2.5 text-xs font-medium text-ink-secondary transition-colors hover:border-accent hover:text-accent"
            >
              <Lock size={14} className="text-accent" />
              <span>Backend Repo (Private · Request Access)</span>
            </button>
          ) : (
            <a
              href={project.github.backend}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] border border-line bg-surface px-5 py-2.5 text-xs font-medium text-ink transition-colors hover:border-line-hover hover:bg-surface-elevated"
            >
              <GitBranch size={14} className="text-ink-muted" />
              <span>Backend Repo</span>
              <ArrowUpRight size={13} className="text-ink-muted" />
            </a>
          ))}
      </>
    );
  };

  return (
    <div className="min-h-screen text-ink">
      <Navbar />

      <header className="hero-ambient border-b border-line">
        <div className="mx-auto max-w-[1160px] px-5 pt-10 pb-14 sm:px-8 md:pt-14 md:pb-18">
          {/* Breadcrumb */}
          <TransitionLink
            href="/#work"
            className="inline-flex items-center gap-2 rounded-[2px] border border-line bg-surface px-3.5 py-1.5 font-mono text-xs font-medium text-ink-muted transition-colors hover:border-accent/50 hover:text-accent"
          >
            <ArrowLeft size={13} />
            <span>Back to Selected Work</span>
          </TransitionLink>

          {/* Hero Main */}
          <div className="mt-8 flex flex-col justify-between gap-6 md:flex-row md:items-start">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-[2px] border border-accent/40 bg-accent-soft px-3.5 py-0.5 font-mono text-[11px] font-semibold text-accent">
                  {project.badge || project.category}
                </span>
                <span className="font-mono text-xs text-ink-muted">
                  {project.role}
                </span>
              </div>

              <h1 className="mt-4 font-display text-3xl font-extrabold tracking-[-0.025em] text-ink sm:text-5xl">
                {project.name}
              </h1>
              <p className="mt-2 font-display text-base font-medium text-ink-secondary sm:text-lg">
                {subtitle || project.title}
              </p>
              <p className="mt-4 max-w-[65ch] text-[15px] leading-relaxed text-ink-secondary">
                {project.longDescription}
              </p>
            </div>

            <ProjectLogo
              slug={project.slug}
              name={project.name}
              logo={project.logo}
              treatment={project.logoTreatment}
              isWordmark={project.logoIsWordmark}
              size="lg"
            />
          </div>

          {/* Metrics Strip (if provided) */}
          {project.metrics && (
            <div className="mt-8 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
              {project.metrics.map((m) => (
                <div
                  key={m.label}
                  className="obsidian-card rounded-[2px] px-4 py-3.5"
                >
                  <div className="font-mono text-lg font-bold text-accent tabular-nums">
                    {m.value}
                  </div>
                  <div className="mt-0.5 text-xs text-ink-muted">{m.label}</div>
                </div>
              ))}
            </div>
          )}

          {/* Tech Stack Tags */}
          <div className="mt-6 flex flex-wrap gap-2">
            {project.techTags.map((tag) => (
              <span
                key={tag}
                className="rounded-[2px] border border-line bg-surface px-3 py-1 font-mono text-xs text-ink-secondary"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-[2px] bg-accent px-6 py-2.5 text-xs font-bold text-accent-fg shadow-[0_0_24px_rgba(250,204,21,0.2)] transition-all hover:bg-accent-hover"
            >
              <span>{project.liveLabel || "Live Deployment"}</span>
              <ArrowUpRight size={14} />
            </a>

            {renderRepoActions()}

            {project.codeCanyonStatus && !project.codeCanyonUrl && (
              <span className="inline-flex min-h-[44px] items-center rounded-[2px] border border-line bg-surface px-4 py-2.5 font-mono text-xs text-ink-muted">
                {project.codeCanyonStatus}
              </span>
            )}
          </div>

          {/* Optional Callout Notice */}
          {heroNotice && <div className="mt-7">{heroNotice}</div>}
        </div>
      </header>

      <main>{children}</main>

      {/* Next Case Study Navigation */}
      <section className="border-t border-line bg-surface/50">
        <div className="mx-auto max-w-[1160px] px-5 py-12 sm:px-8">
          <p className="font-mono text-[11px] font-semibold tracking-widest text-ink-muted uppercase">
            Next Case Study
          </p>
          <TransitionLink
            href={`/projects/${nextProject.slug}`}
            className="obsidian-card group mt-4 flex flex-col justify-between gap-4 rounded-[2px] p-6 transition-colors hover:border-line-hover sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-4">
              <ProjectLogo
                slug={nextProject.slug}
                name={nextProject.name}
                logo={nextProject.logo}
                treatment={nextProject.logoTreatment}
                isWordmark={nextProject.logoIsWordmark}
                size="md"
              />
              <div>
                <h2 className="font-display text-lg font-bold text-ink group-hover:text-accent">
                  {nextProject.name} — {nextProject.title}
                </h2>
                <p className="mt-1 text-xs text-ink-secondary">
                  {nextProject.outcomeHeadline}
                </p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-2 font-mono text-xs font-semibold text-accent">
              <span>Explore</span>
              <ArrowRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </span>
          </TransitionLink>
        </div>
      </section>

      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-3 px-5 py-8 text-xs text-ink-muted sm:flex-row sm:items-center sm:px-8">
          <span className="font-mono">© 2026 {SITE_CONFIG.name}</span>
          <span className="font-mono">Built with Next.js &amp; TypeScript</span>
        </div>
      </footer>

      <PrivateRepoModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        projectName={project.name}
        clientOrOrg={project.client.name}
      />
    </div>
  );
}
