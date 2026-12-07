"use client";

import React, { useState } from "react";
import { CheckCircle2, Sparkles } from "lucide-react";
import CaseStudyShell, {
  CaseStudySectionLabel,
} from "@/components/case-study/CaseStudyShell";
import { PROJECTS_DATA } from "@/data/projects";

export default function AinosPage() {
  const project = PROJECTS_DATA.ainos;
  const [activeCodeTab, setActiveCodeTab] = useState<
    "schema" | "hook" | "component"
  >("schema");

  const authorNotice = (
    <div className="flex items-start gap-3 rounded-xl border border-emerald/35 bg-emerald-soft p-4 text-xs leading-relaxed text-ink-secondary">
      <Sparkles size={16} className="mt-0.5 shrink-0 text-emerald" />
      <div>
        <span className="font-mono font-semibold tracking-wider text-emerald uppercase">
          Author &amp; Creation Specification:{" "}
        </span>
        Designed, engineered, and authored by{" "}
        <strong className="font-semibold text-ink">Shamiul Shakib</strong> as a
        backend-agnostic commercial React &amp; Next.js template for CodeCanyon.
      </div>
    </div>
  );

  const pillars = [
    {
      num: "01",
      title: "Typed Data Contracts",
      desc: "All dynamic entities (products, categories, users, orders) are isolated into strict TypeScript models so swapping mock payloads for production APIs takes minutes.",
    },
    {
      num: "02",
      title: "Universal Backend Compatibility",
      desc: "Connects cleanly with NestJS, Node/Express, Python (Django & FastAPI), Laravel, Go, Supabase, or GraphQL endpoints.",
    },
    {
      num: "03",
      title: "Async Lifecycle Ready",
      desc: "Components include loading skeletons, error boundaries, and optimistic UI hooks ready for TanStack Query, SWR, or Axios.",
    },
    {
      num: "04",
      title: "Zero JavaScript Bloat",
      desc: "Pure modern ES6+ modular components without legacy libraries—delivering high PageSpeed scores and minimal bundle overhead.",
    },
  ];

  const techSpecs = [
    {
      name: "Next.js (App Router)",
      role: "Core Framework",
      desc: "Hybrid SSR/SSG rendering, automatic code splitting, optimized fonts, and clean SEO metadata architecture.",
    },
    {
      name: "React.js & ES6+",
      role: "Component Engine",
      desc: "Modular functional components, custom hooks, and strict TypeScript interfaces with zero runtime ambiguity.",
    },
    {
      name: "Tailwind CSS & Custom Tokens",
      role: "Styling Architecture",
      desc: "Utility-first styling mapped to CSS custom variables for instant theme re-branding across dark and light modes.",
    },
    {
      name: "HTML5 Semantics & Framer Motion",
      role: "Accessibility & Motion",
      desc: "Accessible ARIA markup paired with GPU-accelerated Framer Motion micro-interactions.",
    },
  ];

  return (
    <CaseStudyShell
      project={project}
      subtitle="Ultra-Minimalist, Backend-Ready React & Next.js Commercial Template"
      heroNotice={authorNotice}
    >
      {/* Template Overview & Backend-Ready Code Explorer */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-12 px-5 py-14 sm:px-8 lg:grid-cols-[1.35fr_0.95fr] md:py-20">
          <div>
            <CaseStudySectionLabel label="Template Overview & Design System" />
            <h2 className="font-display text-2xl font-bold text-ink">
              Engineered for Any Backend — Zero Integration Friction
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-secondary">
              Unlike monolithic marketplace themes that tightly couple UI widgets
              to rigid state, AINOS decouples presentation from persistence.
              Every catalog, cart, and editorial block consumes clean
              TypeScript interfaces ready for any REST or GraphQL API.
            </p>

            {/* 4 Backend Pillars */}
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {pillars.map((p) => (
                <div
                  key={p.num}
                  className="rounded-xl border border-line bg-surface p-5"
                >
                  <span className="font-mono text-xs font-semibold text-accent">
                    {p.num} · {p.title}
                  </span>
                  <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Interactive Code Explorer */}
            <div className="mt-8 overflow-hidden rounded-2xl border border-line bg-surface">
              <div className="flex flex-wrap border-b border-line bg-canvas">
                {[
                  { id: "schema", label: "1. types/product.ts" },
                  { id: "hook", label: "2. hooks/useProducts.ts" },
                  { id: "component", label: "3. components/Catalog.tsx" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() =>
                      setActiveCodeTab(
                        tab.id as "schema" | "hook" | "component"
                      )
                    }
                    className={`cursor-pointer border-r border-line px-4 py-2.5 font-mono text-xs font-medium transition-colors ${
                      activeCodeTab === tab.id
                        ? "bg-surface text-accent"
                        : "text-ink-muted hover:text-ink"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-ink-secondary">
                {activeCodeTab === "schema" && (
                  <pre>
{`// Standardized TypeScript Schema — 1:1 match with REST/GraphQL payloads
export interface ProductEntity {
  id: string;
  title: string;
  slug: string;
  price: number;
  category: string;
  images: string[];
  inStock: boolean;
  metadata: Record<string, unknown>;
}`}
                  </pre>
                )}
                {activeCodeTab === "hook" && (
                  <pre>
{`// Plug into any backend in 3 lines — NestJS, Django, FastAPI, Laravel
export const useProducts = () => {
  const API_URL = process.env.NEXT_PUBLIC_BACKEND_URL;
  return useQuery({
    queryKey: ["products"],
    queryFn: () => fetch(\`\${API_URL}/api/v1/products\`).then(r => r.json())
  });
};`}
                  </pre>
                )}
                {activeCodeTab === "component" && (
                  <pre>
{`// Presentation component consuming typed backend props
export function ProductCard({ product }: { product: ProductEntity }) {
  return (
    <motion.div className="group border border-line p-6 hover:border-accent">
      <p className="text-xs uppercase tracking-widest text-ink-muted">{product.category}</p>
      <h3 className="text-lg font-bold text-ink">{product.title}</h3>
      <span className="text-sm font-mono text-accent">\${product.price}</span>
    </motion.div>
  );
}`}
                  </pre>
                )}
              </div>
            </div>

            {/* Tech Specs & Challenges */}
            <div className="mt-12">
              <CaseStudySectionLabel label="Full Technology Specification" />
              <div className="mt-4 flex flex-col gap-3">
                {techSpecs.map((spec) => (
                  <div
                    key={spec.name}
                    className="rounded-xl border border-line bg-surface p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-sm font-bold text-ink">
                        {spec.name}
                      </h3>
                      <span className="font-mono text-[10.5px] text-accent">
                        {spec.role}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                      {spec.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12">
              <CaseStudySectionLabel label="Challenges & Architectural Solutions" />
              <div className="mt-4 flex flex-col gap-4">
                {project.problems.map((prob, idx) => (
                  <div
                    key={prob.title}
                    className="rounded-2xl border border-line bg-surface p-5"
                  >
                    <div className="font-mono text-xs font-semibold text-accent">
                      0{idx + 1} · {prob.title}
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-ink-secondary">
                      <strong className="text-ink">Problem: </strong>
                      {prob.description}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                      <strong className="text-accent">Solution: </strong>
                      {prob.solution}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Marketplace Specs & Deliverables */}
          <div className="flex flex-col gap-6">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <CaseStudySectionLabel label="Item Specifications" />
              <div className="flex flex-col gap-4 divide-y divide-line text-sm">
                <div>
                  <p className="font-mono text-[11px] text-ink-muted uppercase">
                    Platform
                  </p>
                  <p className="mt-1 font-semibold text-emerald">
                    CodeCanyon (Envato Market)
                  </p>
                </div>
                <div className="pt-4">
                  <p className="font-mono text-[11px] text-ink-muted uppercase">
                    Author
                  </p>
                  <p className="mt-1 font-medium text-ink">
                    Shamiul Shakib (UI/UX Design &amp; Engineering)
                  </p>
                </div>
                <div className="pt-4">
                  <p className="font-mono text-[11px] text-ink-muted uppercase">
                    Classification
                  </p>
                  <p className="mt-1 text-ink-secondary">
                    React &amp; Next.js Website Template
                  </p>
                </div>
                <div className="pt-4">
                  <p className="font-mono text-[11px] text-ink-muted uppercase">
                    Backend Readiness
                  </p>
                  <p className="mt-1 font-mono text-xs font-semibold text-accent">
                    Decoupled TypeScript API Contracts
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6">
              <CaseStudySectionLabel label="Template Deliverables" />
              <ul className="flex flex-col gap-2.5">
                {project.client.deliverables.map((d) => (
                  <li
                    key={d}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-ink-secondary"
                  >
                    <CheckCircle2
                      size={14}
                      className="mt-0.5 shrink-0 text-emerald"
                    />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-surface p-6">
              <p className="font-mono text-xs font-semibold text-ink uppercase">
                CodeCanyon Availability
              </p>
              <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                Marketplace item URL is currently being updated. You can inspect
                the full live preview deployment and source repository directly
                using the buttons above.
              </p>
            </div>
          </div>
        </div>
      </section>
    </CaseStudyShell>
  );
}
