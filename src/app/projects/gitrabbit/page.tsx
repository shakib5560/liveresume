"use client";

import React from "react";
import { ArrowRight, CheckCircle2, ExternalLink, X } from "lucide-react";
import CaseStudyShell, {
  CaseStudySectionLabel,
} from "@/components/case-study/CaseStudyShell";
import ProjectLogo from "@/components/ProjectLogo";
import { PROJECTS_DATA } from "@/data/projects";

export default function GitRabbitPage() {
  const project = PROJECTS_DATA.gitrabbit;

  const pipelineSteps = [
    "Repository",
    "Codebase Indexing",
    "Dependency Graph",
    "Multi-Model AI Orchestration",
    "Zero-Noise Filtering",
    "Architectural + Perf Analysis",
    "Actionable Insights",
    "Optional AI Resolution",
  ];

  const microservices = [
    {
      service: "Auth + Realtime",
      framework: "NestJS v11",
      port: ":3000",
      db: "auth_db · PostgreSQL",
      orm: "Prisma v5",
      items: [
        "JWT Auth & Refresh Tokens",
        "RBAC Guards",
        "Socket.IO WebSocket",
        "User Management",
      ],
    },
    {
      service: "AI / LLM Service",
      framework: "FastAPI",
      port: ":8000",
      db: "ai_db · PostgreSQL",
      orm: "SQLAlchemy + Alembic",
      items: [
        "OpenAI & Anthropic APIs",
        "Conversation Models",
        "Token Usage Tracking",
        "Async Processing",
      ],
    },
    {
      service: "Blog Service",
      framework: "Fastify v4",
      port: ":4000",
      db: "blog_db · PostgreSQL",
      orm: "Prisma v5",
      items: [
        "Post / Category / Tag",
        "Comment System",
        "JWT Verification",
        "Slug-based Routing",
      ],
    },
    {
      service: "API Gateway",
      framework: "Nginx",
      port: ":80",
      db: "Stateless Reverse Proxy",
      orm: "Upstream Routing",
      items: [
        "/api/auth/* routing",
        "/api/ai/* routing",
        "/api/blog/* routing",
        "WebSocket Upgrade",
      ],
    },
  ];

  const agents = [
    {
      step: "01",
      agent: "Repo Ingestion Agent",
      role: "Clones & indexes the full repository. Builds dependency graph and module map.",
      model: "Custom Parser",
    },
    {
      step: "02",
      agent: "Architecture Agent",
      role: "Detects framework patterns, architectural violations, and cross-file anti-patterns.",
      model: "OpenAI GPT-4o",
    },
    {
      step: "03",
      agent: "Security & Perf Agent",
      role: "Scans for N+1 queries, async/sync violations, injection risks, and auth gaps.",
      model: "Anthropic Claude",
    },
    {
      step: "04",
      agent: "Context Retrieval (RAG)",
      role: "Queries pgvector to surface semantically related code patterns across the repository.",
      model: "Embeddings + pgvector",
    },
    {
      step: "05",
      agent: "Synthesis & Filter Agent",
      role: "Merges outputs and enforces the Zero-Noise Policy—retaining only high-signal findings.",
      model: "OpenAI GPT-4o",
    },
    {
      step: "06",
      agent: "Response Formatter",
      role: "Produces line-level review comments, severity tags, and actionable fix patches.",
      model: "Output Layer",
    },
  ];

  const techMatrix = [
    { layer: "Auth / Realtime", tech: "NestJS", ver: "v11", status: "Active" },
    { layer: "AI / LLM", tech: "FastAPI", ver: "0.110", status: "Active" },
    { layer: "Blog", tech: "Fastify", ver: "v4", status: "Active" },
    { layer: "Language (Auth/Blog)", tech: "TypeScript", ver: "v5", status: "Active" },
    { layer: "Language (AI)", tech: "Python", ver: "3.11", status: "Active" },
    { layer: "Database", tech: "PostgreSQL", ver: "15", status: "Active" },
    { layer: "ORM (Auth/Blog)", tech: "Prisma", ver: "v5", status: "Active" },
    { layer: "ORM (AI)", tech: "SQLAlchemy + Alembic", ver: "2.x", status: "Active" },
    { layer: "Vector DB", tech: "pgvector (PostgreSQL)", ver: "0.5+", status: "In Progress" },
    { layer: "Embeddings", tech: "OpenAI text-embedding-3", ver: "Latest", status: "In Progress" },
    { layer: "LLM Providers", tech: "OpenAI + Anthropic", ver: "Latest", status: "In Progress" },
    { layer: "Realtime", tech: "Socket.IO", ver: "v4", status: "Active" },
    { layer: "API Gateway", tech: "Nginx", ver: "latest", status: "Active" },
    { layer: "Cache / Broker", tech: "Redis", ver: "v7", status: "Provisioned" },
    { layer: "Containerization", tech: "Docker + Compose", ver: "v3", status: "Active" },
  ];

  return (
    <CaseStudyShell
      project={project}
      subtitle="AI Code Review & Full-Repository Architectural Intelligence"
    >
      {/* Market & Demo Video */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8 md:py-20">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <CaseStudySectionLabel label="Product Walkthrough" />
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
                Beyond Line-Level Diffs — $420M Market Opportunity
              </h2>
              <p className="mt-2 max-w-[65ch] text-sm leading-relaxed text-ink-secondary">
                Generalist review assistants examine changed lines in isolation.
                GitRabbit builds full-repository dependency graphs and shared
                engineering review workspaces.
              </p>
            </div>
            <a
              href="https://www.youtube.com/watch?v=JGCwlSpg1Pc"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-canvas px-3.5 py-2 font-mono text-xs text-ink-secondary hover:border-accent hover:text-accent"
            >
              <span>Watch on YouTube</span>
              <ExternalLink size={13} />
            </a>
          </div>

          <div className="overflow-hidden rounded-2xl border border-line bg-black shadow-xl">
            <div className="relative aspect-video w-full">
              <iframe
                src="https://www.youtube.com/embed/JGCwlSpg1Pc?rel=0&modestbranding=1"
                title="GitRabbit.co — Product Introduction"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-canvas px-5 py-3.5">
              <div className="flex items-center gap-3">
                <ProjectLogo
                  slug={project.slug}
                  name={project.name}
                  logo={project.logo}
                  treatment={project.logoTreatment}
                  isWordmark={project.logoIsWordmark}
                  size="sm"
                />
                <span className="font-mono text-xs text-ink-secondary">
                  Product Introduction &amp; Architecture Vision
                </span>
              </div>
              <span className="font-mono text-[11px] text-accent">
                Tested with 2,000+ users
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* The Problem & Competitive Contrast */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8 md:py-20">
          <CaseStudySectionLabel label="The Problem & Differentiation" />
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            Existing tools evaluate the change. GitRabbit understands the system
            around it.
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="font-mono text-xs font-semibold text-ink-muted uppercase">
                Traditional Review
              </p>
              <ul className="mt-4 flex flex-col gap-2 text-sm text-ink-secondary">
                <li>• Diff → Review → Isolated Comments</li>
                <li>• Context restricted to modified lines only</li>
                <li>• Misses multi-file coupling and contract regressions</li>
              </ul>
            </div>

            <div className="rounded-2xl border border-accent/40 bg-accent-soft p-6">
              <p className="font-mono text-xs font-semibold text-accent uppercase">
                GitRabbit Approach
              </p>
              <ul className="mt-4 flex flex-col gap-2 text-sm text-ink">
                <li>
                  • Full Repository Context + Dependency Graph + Multi-Model AI
                </li>
                <li>
                  • Zero-Noise filtering surfaces only architectural &amp;
                  security risks
                </li>
                <li>• Real-time team review → collaborate → resolve workspace</li>
              </ul>
            </div>
          </div>

          {/* Pipeline Strip */}
          <div className="mt-10 rounded-2xl border border-line bg-surface p-6">
            <CaseStudySectionLabel label="8-Stage AI Pipeline" />
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {pipelineSteps.map((step, i) => (
                <div
                  key={step}
                  className="rounded-xl border border-line bg-canvas p-3.5"
                >
                  <span className="font-mono text-[10px] text-accent">
                    STAGE 0{i + 1}
                  </span>
                  <p className="mt-1 text-xs font-semibold text-ink">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Framework Intelligence, Zero-Noise & Algorithmic Complexity */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8 md:py-20">
          <CaseStudySectionLabel label="Framework & Zero-Noise Intelligence" />
          <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                name: "Next.js",
                rules: [
                  "App Router behavior",
                  "Server vs Client boundaries",
                  "Hydration mismatches",
                  "Data-fetching waterfalls",
                ],
              },
              {
                name: "FastAPI",
                rules: [
                  "Async architecture validation",
                  "Blocking sync calls in async routes",
                  "Dependency injection patterns",
                  "Pydantic DTO validation",
                ],
              },
              {
                name: "NestJS",
                rules: [
                  "Module boundary enforcement",
                  "Circular DI detection",
                  "Decorator & Guard ordering",
                  "Exception filter coverage",
                ],
              },
            ].map((fw) => (
              <div
                key={fw.name}
                className="rounded-2xl border border-line bg-canvas p-6"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-bold text-ink">
                    {fw.name}
                  </h3>
                  <span className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[10px] text-accent">
                    Supported
                  </span>
                </div>
                <ul className="mt-4 flex flex-col gap-2 text-xs text-ink-secondary">
                  {fw.rules.map((r) => (
                    <li key={r}>• {r}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Zero-Noise & Complexity Grid */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-canvas p-6">
              <p className="font-mono text-xs font-semibold text-ink-muted uppercase">
                Zero-Noise Policy (Filtered vs. Surfaced)
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <p className="mb-2 font-mono text-[11px] text-ink-muted">
                    Suppressed Noise
                  </p>
                  {[
                    "Stylistic nitpicks",
                    "Subjective formatting",
                    "Comment style opinions",
                  ].map((item) => (
                    <div
                      key={item}
                      className="mb-1.5 flex items-center gap-2 text-xs text-ink-muted line-through"
                    >
                      <X size={12} />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <div>
                  <p className="mb-2 font-mono text-[11px] text-accent">
                    Surfaced Intelligence
                  </p>
                  {[
                    "Production bugs & race conditions",
                    "Security & auth boundary gaps",
                    "N+1 queries & scaling risks",
                  ].map((item) => (
                    <div
                      key={item}
                      className="mb-1.5 flex items-center gap-2 text-xs text-ink"
                    >
                      <CheckCircle2 size={12} className="text-emerald" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-line bg-canvas p-6">
              <p className="font-mono text-xs font-semibold text-ink-muted uppercase">
                Algorithmic Complexity Analysis
              </p>
              <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
                <div className="rounded-xl border border-line bg-surface p-4">
                  <span className="font-mono text-[10px] text-ink-muted">
                    DETECTED
                  </span>
                  <div className="mt-1 font-mono text-xl font-bold text-red-400">
                    O(N²)
                  </div>
                  <p className="mt-1 text-[11px] text-ink-muted">
                    Nested quadratic loops degrading under scale.
                  </p>
                </div>
                <ArrowRight size={18} className="text-accent" />
                <div className="rounded-xl border border-accent/40 bg-accent-soft p-4">
                  <span className="font-mono text-[10px] text-accent">
                    SUGGESTED
                  </span>
                  <div className="mt-1 font-mono text-xl font-bold text-accent">
                    O(N)
                  </div>
                  <p className="mt-1 text-[11px] text-ink-secondary">
                    Linear hash-map lookup scaling smoothly.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Deep Dive: Microservices, Nginx, Multi-Agent, Vector DB */}
      <section className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8 md:py-20">
        <CaseStudySectionLabel label="Technical Deep Dive · Microservices v2" />
        <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
          Database-Isolated Services &amp; Multi-Agent RAG
        </h2>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {microservices.map((svc) => (
            <div
              key={svc.service}
              className="rounded-2xl border border-line bg-surface p-5"
            >
              <h3 className="font-display text-sm font-bold text-ink">
                {svc.service}
              </h3>
              <p className="mt-0.5 font-mono text-[11px] text-accent">
                {svc.framework} · {svc.port}
              </p>
              <div className="mt-3 rounded-lg border border-line bg-canvas px-2.5 py-1.5 font-mono text-[10.5px] text-ink-muted">
                {svc.db} · {svc.orm}
              </div>
              <ul className="mt-3 flex flex-col gap-1.5 text-xs text-ink-secondary">
                {svc.items.map((item) => (
                  <li key={item}>• {item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Multi-Agent Workflow */}
        <div className="mt-10 rounded-2xl border border-line bg-surface p-6">
          <CaseStudySectionLabel label="Multi-Agent AI Workflow" />
          <div className="mt-3 flex flex-col divide-y divide-line overflow-hidden rounded-xl border border-line bg-canvas">
            {agents.map((a) => (
              <div
                key={a.step}
                className="flex flex-col justify-between gap-3 px-4 py-3.5 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-3">
                  <span className="font-mono text-xs text-ink-muted">
                    {a.step}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-ink">
                      {a.agent}
                    </div>
                    <div className="text-xs text-ink-secondary">{a.role}</div>
                  </div>
                </div>
                <span className="shrink-0 self-start rounded-md border border-accent/40 bg-accent-soft px-2.5 py-1 font-mono text-[10.5px] font-medium text-accent sm:self-auto">
                  {a.model}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Full Technology Stack Table */}
        <div className="mt-10 overflow-x-auto rounded-2xl border border-line bg-surface">
          <table className="w-full min-w-[560px] border-collapse text-left">
            <thead>
              <tr className="border-b border-line bg-surface-elevated">
                {["Layer", "Technology", "Version", "Status"].map((h) => (
                  <th
                    key={h}
                    className="p-3.5 font-mono text-[11px] font-semibold text-ink-muted uppercase"
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {techMatrix.map((row) => (
                <tr key={row.layer}>
                  <td className="p-3.5 font-mono text-xs text-ink-muted">
                    {row.layer}
                  </td>
                  <td className="p-3.5 text-xs font-semibold text-ink">
                    {row.tech}
                  </td>
                  <td className="p-3.5 font-mono text-xs text-ink-secondary">
                    {row.ver}
                  </td>
                  <td className="p-3.5 font-mono text-xs text-accent">
                    {row.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </CaseStudyShell>
  );
}
