"use client";

import React from "react";
import { AlertTriangle, CheckCircle2 } from "lucide-react";
import CaseStudyShell, {
  CaseStudySectionLabel,
} from "@/components/case-study/CaseStudyShell";
import { PROJECTS_DATA } from "@/data/projects";

export default function OffWhitePage() {
  const project = PROJECTS_DATA["off-white"];

  const responsibilities = [
    {
      code: "01",
      title: "Frontend UI Implementation",
      desc: "Built and refined user interface components using React, Next.js, and TypeScript, adhering strictly to established design tokens and layout conventions.",
    },
    {
      code: "02",
      title: "Landing Page Usability",
      desc: "Audited existing landing page sections to eliminate visual clutter, optimize content readability, and clarify discovery paths toward featured apparel and drop collections.",
    },
    {
      code: "03",
      title: "Component Modularity",
      desc: "Constructed modular, content-driven UI building blocks designed to be easily reconfigured by content and marketing teams for new product drops.",
    },
    {
      code: "04",
      title: "State & Data-Flow",
      desc: "Implemented clean component-level state management to handle interactive drawer menus, category filters, and image carousel transitions reliably.",
    },
    {
      code: "05",
      title: "Responsive Optimization",
      desc: "Fine-tuned layout behavior across mobile, tablet, and widescreen breakpoints so high-fashion editorial imagery scales without layout shifts.",
    },
    {
      code: "06",
      title: "PR Code Reviews & Standards",
      desc: "Participated in disciplined peer review cycles under DevNest sprint workflows, maintaining strict TypeScript contracts and readability.",
    },
  ];

  const contributions = [
    {
      num: "01",
      title: "Landing Page Visual Hierarchy & Content Restructuring",
      tag: "CONTENT_STRUCTURE",
      details: [
        "Re-organized the landing page layout to balance large-format editorial photography with clear category entry pathways (Men, Women, Eyewear, Footwear, Collaborations).",
        "Eliminated visual crowding by enforcing systematic vertical rhythm and whitespace around marquee drop teasers.",
        "Strengthened call-to-action hierarchy without introducing intrusive buttons that clashed with the minimalist aesthetic.",
      ],
    },
    {
      num: "02",
      title: "Reusable Drop Modules & Content-Driven Components",
      tag: "COMPONENT_ARCHITECTURE",
      details: [
        "Engineered flexible React and Next.js components for seasonal drops, lookbook grids, and spotlight carousels.",
        "Defined strict TypeScript interfaces for props contracts so merchandising teams could swap image assets, typography strings, and collection tags safely.",
        "Encapsulated styling logic to ensure consistent behavior across varied photographic aspect ratios.",
      ],
    },
    {
      num: "03",
      title: "Component-Level State & Interactive Data Flow",
      tag: "STATE_MANAGEMENT",
      details: [
        "Streamlined client-side state for interactive modules such as mobile menu drawers, category toggles, and image preview modals.",
        "Isolated state within leaf components to prevent redundant re-renders of heavy editorial imagery elsewhere on the page.",
        "Implemented keyboard accessible controls (Esc to close, focus management in navigation drawers).",
      ],
    },
    {
      num: "04",
      title: "Responsive Ergonomics & Mobile Experience",
      tag: "RESPONSIVE_UX",
      details: [
        "Audited and enhanced mobile touch targets to satisfy WCAG 48px touch-target guidelines.",
        "Prevented cumulative layout shifts (CLS) on dynamic image loads through explicit aspect-ratio containers.",
        "Tuned responsive typography curves so headlines remained legible and impactful on compact screens.",
      ],
    },
  ];

  const improvements = [
    {
      area: "Typographic Discipline & Hierarchy",
      before:
        "Varied font sizing across editorial blocks created visual inconsistency and reduced scannability.",
      after:
        "Standardized typographic scales using crisp sans-serif headings, subtle tracking, and consistent quotation treatments.",
      metric: "Enhanced visual clarity & scannability",
    },
    {
      area: "Drop & Lookbook Discovery",
      before:
        "New capsule drops required multiple clicks to locate and browse on small viewports.",
      after:
        "Introduced dedicated spotlight blocks and curated preview carousels directly on the primary landing viewport.",
      metric: "Streamlined collection discovery paths",
    },
    {
      area: "Mobile Navigation & Drawer UX",
      before:
        "Dense multi-level navigation lists created tap confusion on mobile touchscreens.",
      after:
        "Refactored the mobile drawer into categorized accordions with generous 48px touch targets.",
      metric: "Improved mobile navigation accessibility",
    },
    {
      area: "Image Loading & Layout Stability",
      before:
        "High-resolution photography created noticeable layout shifts during sequential network loads.",
      after:
        "Implemented strict container aspect ratios and smooth image transitions to eliminate CLS jumps.",
      metric: "Zero visual jump on network loading",
    },
  ];

  const roleNotice = (
    <div className="flex items-start gap-3 rounded-xl border border-accent/40 bg-accent-soft p-4 text-xs leading-relaxed text-ink-secondary">
      <AlertTriangle size={16} className="mt-0.5 shrink-0 text-accent" />
      <div>
        <span className="font-mono font-semibold tracking-wider text-accent uppercase">
          Role Transparency Notice:{" "}
        </span>
        <strong className="font-semibold text-ink">
          Contributor — Frontend Development &amp; UI/UX Implementation (via
          DevNest Contract).
        </strong>{" "}
        My work focused specifically on refining the customer-facing landing
        page experience, reusable UI components, and component-level state
        flows within an established international platform—not as founder,
        owner, or sole developer.
      </div>
    </div>
  );

  return (
    <CaseStudyShell
      project={project}
      subtitle="Luxury Streetwear & High-Fashion E-Commerce Storefront (Collaborative Contract)"
      heroNotice={roleNotice}
    >
      {/* 01 Overview */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.25fr_0.95fr] md:py-20">
          <div>
            <CaseStudySectionLabel label="01 · Project Overview" />
            <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
              Enhancing the storefront experience of an international luxury
              brand.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-secondary">
              Founded by visionary designer Virgil Abloh,{" "}
              <strong className="font-medium text-ink">Off-White™</strong>{" "}
              (off---white.com) serves millions of global shoppers with
              high-concept collections, footwear collaborations, and
              time-sensitive capsule drops.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-secondary">
              Under a contract engagement via{" "}
              <strong className="font-medium text-ink">DevNest</strong>, the
              objective was targeted refinement: elevate landing-page content
              hierarchy, build reusable editorial drop modules, and improve
              mobile responsiveness without altering the brand&apos;s iconic
              brutalist aesthetic.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6">
            <CaseStudySectionLabel label="Engagement Specifications" />
            <div className="flex flex-col gap-4 divide-y divide-line text-sm">
              <div>
                <p className="font-mono text-[11px] text-ink-muted uppercase">
                  Entity &amp; Flagship
                </p>
                <p className="mt-1 font-semibold text-ink">
                  Off-White™ Global Storefront
                </p>
              </div>
              <div className="pt-4">
                <p className="font-mono text-[11px] text-ink-muted uppercase">
                  Primary Domain
                </p>
                <p className="mt-1 font-mono text-xs text-accent">
                  https://www.off---white.com
                </p>
              </div>
              <div className="pt-4">
                <p className="font-mono text-[11px] text-ink-muted uppercase">
                  Engagement Type
                </p>
                <p className="mt-1 text-ink-secondary">
                  DevNest Engineering Contract (Collaborative)
                </p>
              </div>
              <div className="pt-4">
                <p className="font-mono text-[11px] text-ink-muted uppercase">
                  Engineering Focus
                </p>
                <p className="mt-1 text-ink-secondary">
                  Landing Page UX, Modular Drop Blocks, Mobile Responsiveness
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 Role & Responsibilities */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8 md:py-20">
          <CaseStudySectionLabel label="02 · Role & Responsibilities" />
          <h2 className="font-display text-2xl font-bold text-ink">
            Frontend Delivery Inside a High-Traffic Codebase
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {responsibilities.map((item) => (
              <div
                key={item.code}
                className="rounded-2xl border border-line bg-canvas p-5"
              >
                <span className="font-mono text-xs font-semibold text-accent">
                  RESP_{item.code}
                </span>
                <h3 className="mt-2 font-display text-base font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 03 Challenge + 04 Contributions */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8 md:py-20">
          <CaseStudySectionLabel label="03 · The Engineering Challenge" />
          <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
            {project.problems.slice(0, 2).map((prob, i) => (
              <div
                key={prob.title}
                className="rounded-2xl border border-line bg-surface p-6"
              >
                <span className="font-mono text-xs font-semibold text-accent">
                  0{i + 1} · {prob.title}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {prob.description}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink">
                  <strong className="font-mono text-xs text-accent">
                    Approach:{" "}
                  </strong>
                  {prob.solution}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14">
            <CaseStudySectionLabel label="04 · Targeted Contributions" />
            <div className="mt-4 flex flex-col gap-5">
              {contributions.map((item) => (
                <div
                  key={item.num}
                  className="rounded-2xl border border-line bg-surface p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-ink">
                      <span className="mr-2 font-mono text-accent">
                        {item.num}
                      </span>
                      {item.title}
                    </h3>
                    <span className="rounded-md border border-line bg-canvas px-2.5 py-0.5 font-mono text-[10px] text-ink-muted">
                      {item.tag}
                    </span>
                  </div>
                  <ul className="mt-3 flex flex-col gap-2 text-sm leading-relaxed text-ink-secondary">
                    {item.details.map((d) => (
                      <li key={d}>• {d}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 05 UI/UX Improvements & 06 TypeScript Contract */}
      <section className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8 md:py-20">
        <CaseStudySectionLabel label="05 · UI/UX Improvements" />
        <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-2">
          {improvements.map((card) => (
            <div
              key={card.area}
              className="flex flex-col rounded-2xl border border-line bg-surface p-6"
            >
              <h3 className="font-display text-base font-bold text-ink">
                {card.area}
              </h3>
              <div className="mt-4 rounded-xl border border-line bg-canvas p-3.5">
                <p className="font-mono text-[10px] font-semibold text-ink-muted uppercase">
                  Previous State
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                  {card.before}
                </p>
              </div>
              <div className="mt-3 rounded-xl border border-accent/30 bg-accent-soft p-3.5">
                <p className="font-mono text-[10px] font-semibold text-accent uppercase">
                  Implemented Improvement
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink">
                  {card.after}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-2 font-mono text-[11px] text-emerald">
                <CheckCircle2 size={13} />
                <span>{card.metric}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Reusable Module Contract */}
        <div className="mt-14 rounded-2xl border border-line bg-surface p-6">
          <div className="mb-4 flex items-center justify-between border-b border-line pb-3">
            <span className="font-mono text-xs font-semibold text-ink">
              Reusable Drop Module Interface
            </span>
            <span className="font-mono text-[11px] text-accent">
              TypeScript
            </span>
          </div>
          <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-ink-secondary">
            <code>
{`interface DropBannerModuleProps {
  id: string;
  collectionTitle: string;        // e.g. "FW25 MENSWEAR CAPSULE"
  lookbookTagline?: string;       // e.g. "OFF---WHITE™ C/O VIRGIL ABLOH"
  mediaAssets: {
    desktopUrl: string;
    mobileUrl: string;
    aspectRatio: "16/9" | "4/5" | "1/1";
    altText: string;
  }[];
  cta: {
    label: string;                // e.g. "EXPLORE COLLECTION"
    targetUrl: string;
  };
  editorialPlacement: "hero" | "mid-scroll" | "lookbook-grid";
}`}
            </code>
          </pre>
        </div>
      </section>
    </CaseStudyShell>
  );
}
