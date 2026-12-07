"use client";

import React from "react";
import { Lock } from "lucide-react";
import CaseStudyShell, {
  CaseStudySectionLabel,
} from "@/components/case-study/CaseStudyShell";
import { PROJECTS_DATA } from "@/data/projects";
import { SITE_CONFIG } from "@/data/site";

export default function AutoTaskXPage() {
  const project = PROJECTS_DATA.autotaskx;

  const architectureTiers = [
    {
      layer: "TIER 01 // Operator Control Room & Shopfloor Client",
      tech: "Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · WebSockets",
      details:
        "Textile OS Multi-Window Desktop Engine · Spectro Formulation Studio · 8K Fabric HUD · Vessel Telemetry Monitor · Shift Logbook · Unix Virtual File System (VFS)",
    },
    {
      layer: "TIER 02 // High-Frequency Serving & Real-Time Broker",
      tech: "FastAPI (Python 3.12, AsyncIO) · Uvicorn/Gunicorn · Redis 7.2 Pub/Sub · Pydantic v2",
      details:
        "Sub-25ms WebSocket Connection Manager · Asynchronous Task Queues · Token Bucket Rate Limiters · AST-Constrained SQL Parser · Mutual TLS 1.3 / AES-256-GCM",
    },
    {
      layer: "TIER 03 // Mill State Vault & Telemetry Hypertables",
      tech: "PostgreSQL 16 · TimescaleDB Hypertables · SQLAlchemy AsyncSession",
      details:
        "ACID State Persistence · Row-Level Pessimistic Locking (with_for_update) · Automated Chunk Compression for 124ms PLC Sensor Streams & ASTM Defect Passports",
    },
    {
      layer: "TIER 04 // Enterprise Interoperability & Statutory Engine",
      tech: "SAP S/4HANA (RFC / BAPI / OData v4) · Datatex NOW MES (EDI XML) · Infor ION · MQTT v5 · OPC UA",
      details:
        "Shopfloor-to-Ledger Bi-Directional Synchronizer (SAP MM, SAP QM, SAP PP) · Bangladesh Multi-Association Verification Engine (BTMA, BGMEA, BKMEA, DIFE)",
    },
    {
      layer: "TIER 05 // Physical Dyehouse Sensors & Machine Interfaces",
      tech: "Fong's & Thies Jet Vessels · Stenter Inspection Perches · Spectrophotometers (400–700nm) · Auto Dispensers",
      details:
        "Industrial PLC Modbus/TCP relays · Automated Take-up Doffer Cut Solenoids · Chemical Valve Actuators · 8K GigE Optical Line-Scan Cameras",
    },
  ];

  const osPillars = [
    {
      title: "Multi-Window Operating Environment",
      badge: "Next.js 16 & React 19",
      desc: "Full desktop window management layer supporting concurrent industrial apps with dynamic Z-index stacking, pointer-captured dragging, aspect-ratio edge resizing, taskbar minimization, and persistent layout state across operator browser sessions.",
    },
    {
      title: "Hierarchical Virtual File System (VFS)",
      badge: "Unix Path Architecture",
      desc: "Structured on Unix-standard path conventions (/home/operator/Desktop, /Documents, /Recipes). Supports async file creation, batch recipe storage, ASTM quality passports, and operator-level permissions without external OS privileges.",
    },
    {
      title: "Role-Guarded Node Security & Polling Health",
      badge: "Mill-Isolated Guards",
      desc: "Enforces mill-isolated session guards (mill_id), persistent session restoration, and live hardware node status telemetry—tracking active connectivity, buffer saturation, and sub-20ms PLC polling health.",
    },
    {
      title: "Real-Time Hardware Stream Manager",
      badge: "Cipher Validation",
      desc: "Centralized console for hardware link credentials, cryptographic cipher negotiation, and node privileges. Flushes direct sensor streams to Canvas elements with requestAnimationFrame loops to prevent UI jank.",
    },
  ];

  const industrialApps = [
    {
      name: "Spectro Formulation Studio",
      spec: "31-Point Reflectance (400–700nm)",
      detail:
        "Ingests raw spectrophotometer spectral curves, computes perceptual CIEDE2000 tolerances (ΔE00), and dispatches automated dosing formulations to chemical dispensers.",
    },
    {
      name: "8K Optical Fabric Inspection HUD",
      spec: "ASTM D5430 Defect Stream",
      detail:
        "Real-time fabric inspection HUD capturing warp/weft defects at 60 m/min, linking penalty scores directly to sub-25ms automated take-up doffer cut relays.",
    },
    {
      name: "Vessel PLC Telemetry Monitor",
      spec: "Fong's & Thies Jet Vessels",
      detail:
        "Real-time sensor stream curves tracking temperature, pressure, pH, and liquor ratios with sub-second alerting and historical hypertable trend comparison.",
    },
    {
      name: "Daily Shift Logbook & Audit Trail",
      spec: "Direct VFS Persistence",
      detail:
        "Structured digital logbook capturing shift handovers, operator overrides, chemical batch numbers, and audit events saved directly to /home/operator/Documents/ShiftLogs.",
    },
    {
      name: "System Config & Hardware Stream Manager",
      spec: "Cryptographic Node Gateway",
      detail:
        "Operator node credentials management, Mutual TLS cipher validation, and live PLC/SCADA connection health monitoring.",
    },
  ];

  const erpChannels = [
    {
      title: "Chemical Dispensing & Stock Ledger",
      protocol: "SAP MM / Datatex Dyes Integration",
      description:
        "Asynchronous FastAPI background workers automatically debit chemical stock (reactive dyestuffs, sodium hydrosulfite, soda ash) the millisecond automated dispensers release raw batches, eliminating inventory drift.",
    },
    {
      title: "ASTM D5430 Fabric Roll Passports",
      protocol: "SAP QM / Inspection Lots",
      description:
        "Generates and streams cryptographic roll passports with Grade A/B/Reject status directly into enterprise Quality Management inspection lots upon perch completion, enabling immediate commercial dispatch.",
    },
    {
      title: "Vessel PLC Run Cycles & Thermal Profiling",
      protocol: "SAP PP / Mill MES Scheduling",
      description:
        "Streams high-frequency 124ms isothermal cycle curves, cooling ramp rates, and batch execution receipts into central enterprise production planning modules for exact utility accounting.",
    },
  ];

  const keyChallenges = [
    {
      title: "Handling Extreme Domain Ambiguity",
      challenge:
        "Requirements were rooted in a dense 150+ page BUTEX academic thesis containing chemical kinetic equations, spectrophotometer physics, and international textile standards (ASTM, ISO, AATCC).",
      solution:
        "Dedicated 20 full days solely to deep academic domain research—mastering optical reflectance spectroscopy, Kubelka-Munk theory, and jet dyeing mechanics to break complex physics into clean microservices.",
    },
    {
      title: "Translating Optical Physics into Matrix Math",
      challenge:
        "Matching target shades requires combining multiple dyes so their absorption curve matches 31 wavelengths (400nm to 700nm) with strictly non-negative concentrations.",
      solution:
        "Formulated the solver as a Non-Negative Least Squares (NNLS) matrix optimization via scipy.optimize.nnls, computing exact concentration vectors in under 15ms with CIEDE2000 verification.",
    },
    {
      title: "Real-Time Edge Computer Vision & WebSockets",
      challenge:
        "Defect events from 8K cameras arrive in bursts at 60 meters/minute line speeds. Naive WebSocket servers and concurrent DB writes corrupt scores and desync operator HUDs.",
      solution:
        "Built an async WebSocket manager backed by Redis Pub/Sub to sync all HUDs under 25ms, using PostgreSQL pessimistic row locking (with_for_update) for ACID ASTM cut-plan integrity.",
    },
    {
      title: "AST-Constrained Text-to-SQL",
      challenge:
        "Managers wanted natural-language queries (e.g., 'Show yesterday's high-temp batches'), where raw LLM-generated SQL poses injection and destructive mutation risks.",
      solution:
        "Engineered a 4-stage safety pipeline: schema-scoped intent extraction, sqlglot AST parsing, strict read-only SELECT verification, and whitelist enforcement over safe reporting tables.",
    },
    {
      title: "High-Frequency Multi-Window Control Room Rendering",
      challenge:
        "Concurrently rendering 8K defect canvases, live PLC thermal curves, and spectrophotometric graphs across draggable windows risked UI micro-stutters.",
      solution:
        "Separated window layout state from telemetry streams: WebSocket payloads buffer in memory and flush directly to Canvas via requestAnimationFrame, sustaining 60fps window dragging.",
    },
    {
      title: "Distributed Bi-Directional ERP Transactional Consistency",
      challenge:
        "Transient network partitions between mill-floor dispensing valves and corporate SAP/Datatex servers risked double-debiting raw dye inventory or dropping batch receipts.",
      solution:
        "Architected a Transactional Outbox pattern in PostgreSQL 16 polled by async FastAPI workers using idempotent SHA-256 transaction keys and exponential backoff DLQ recovery.",
    },
  ];

  const complexityRows = [
    [
      "Color Formulation",
      "3–5 manual lab dips taking 24–72 hours; subjective matching.",
      "Kubelka-Munk NNLS matrix solver across 31 wavelengths (400–700nm) in <15ms.",
    ],
    [
      "Color Tolerance",
      "Simple RGB/HEX distance or legacy CIE76.",
      "Comprehensive CIEDE2000 (ΔE00) + multi-illuminant metamerism (D65, TL84).",
    ],
    [
      "Quality Inspection",
      "Manual perch inspector; optical fatigue; 20–30% missed defects.",
      "8K GigE line-scan ingestion, sub-25ms ASTM D5430 grading, automated cut relay.",
    ],
    [
      "Machine Telemetry",
      "Handwritten operator logs; isolated machine dial gauges.",
      "Sub-second PLC telemetry ingestion (Fong's, Thies) into TimescaleDB hypertables.",
    ],
    [
      "Control Room UX",
      "4+ disconnected hardware terminals and paper clipboards.",
      "Next.js 16 / React 19 Textile OS multi-window desktop with Unix VFS.",
    ],
    [
      "ERP Inventory Sync",
      "End-of-day clipboard entry into SAP; chemical drift & stockouts.",
      "FastAPI outbox workers auto-debiting SAP MM & Datatex Dyes at batch release.",
    ],
    [
      "Inspection Lots (QM)",
      "Physical paper grading slips stapled to fabric rolls.",
      "Cryptographic ASTM roll passports streamed directly into SAP QM inspection lots.",
    ],
    [
      "Multi-Worker Sync",
      "Single-node in-memory WebSockets failing across containers.",
      "Distributed WebSocket connection manager with Redis Pub/Sub cluster backplane.",
    ],
    [
      "Database Concurrency",
      "Naive read-then-write causing race conditions.",
      "Pessimistic row locking (with_for_update) for atomic penalty accumulation.",
    ],
    [
      "Query Safety",
      "Raw LLM Text-to-SQL vulnerable to prompt injection.",
      "4-stage AST parsing with sqlglot, whitelist enforcement, read-only sandboxing.",
    ],
    [
      "Statutory Compliance",
      "Manual binder audits across trade associations taking days.",
      "Automated verification cross-checking BTMA, BGMEA, BKMEA, and DIFE registries.",
    ],
  ];

  const outcomes = [
    {
      stat: "0%",
      label: "Manual clipboard transcription between dispensers and SAP MM / Datatex ledgers.",
    },
    {
      stat: "< 25ms",
      label: "FastAPI serving round-trip latency across WebSockets and ERP queues.",
    },
    {
      stat: "4-in-1",
      label: "Disconnected terminals consolidated into the unified Textile OS desktop.",
    },
    {
      stat: "60%",
      label: "Reduction in lab-to-bulk dye lead time via mathematical recipe solving.",
    },
    {
      stat: "25–35%",
      label: "Reduction in fabric rejection chargebacks via automated ASTM D5430 grading.",
    },
    {
      stat: "Seconds",
      label: "Compliance verification cut from days to seconds across BTMA, BGMEA & DIFE.",
    },
    {
      stat: "High ROI",
      label: "Significant savings in water, steam, and dyestuff through exact affinity prediction.",
    },
    {
      stat: "< 1s",
      label: "Real-time machine telemetry updates and automated anomaly alerts.",
    },
  ];

  const deepDiveQA = [
    {
      q: "How did you design for concurrency and real-time performance?",
      a: "In AutoTaskX, 8K line-scan inspection cameras stream fabric defect events at speeds up to 60 meters per minute. To prevent concurrent write corruption, I used PostgreSQL pessimistic row locking (with_for_update) inside SQLAlchemy AsyncSession for atomic score accumulation. For multi-container HUD synchronization, a distributed WebSocket manager backed by Redis Pub/Sub broadcasts defect and telemetry payloads under 25ms.",
    },
    {
      q: "How did you ensure security when implementing Text-to-SQL for factory managers?",
      a: "Executing raw LLM-generated SQL against production databases is unacceptable. I built a 4-stage validation pipeline: strict schema context prompting, AST parsing via sqlglot, an explicit whitelist of permitted tables verifying the root AST node is a read-only SELECT (blocking DDL/DML), and execution over scoped read-only credentials.",
    },
    {
      q: "How does the FastAPI ERP Gateway guarantee zero inventory drift between dispensing valves and SAP/Datatex?",
      a: "Shopfloor networks face intermittent drops. I implemented a Transactional Outbox pattern in PostgreSQL 16: every dispenser actuation records an immutable dispatch event atomically alongside batch state. Async FastAPI workers drain the outbox to SAP MM (RFC/BAPI) or Datatex NOW MES (EDI XML) using idempotent SHA-256 transaction keys with exponential backoff and a Dead Letter Queue.",
    },
    {
      q: "How does Textile OS maintain 60fps multi-window interaction during burst telemetry?",
      a: "I decoupled window layout state (Z-indices, drag coordinates, window dimensions) from high-frequency sensor streams. Incoming WebSocket telemetry buffers in memory and renders directly onto Canvas elements via requestAnimationFrame, bypassing React tree reconciliation thrashing while persisting desktop state to the Unix VFS.",
    },
  ];

  const accessNotice = (
    <div className="flex items-start gap-3 rounded-xl border border-accent/35 bg-accent-soft p-4 text-xs leading-relaxed text-ink-secondary">
      <Lock size={16} className="mt-0.5 shrink-0 text-accent" />
      <p>
        <strong className="font-semibold text-ink">
          Restricted Production Backend:
        </strong>{" "}
        The backend API repository is private under commercial IP agreements.
        Engineering reviewers can request read access or schedule a live
        walkthrough via{" "}
        <a
          href={SITE_CONFIG.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-accent underline"
        >
          WhatsApp ({SITE_CONFIG.phone})
        </a>
        .
      </p>
    </div>
  );

  return (
    <CaseStudyShell
      project={project}
      subtitle="Industrial Textile OS & Enterprise ERP Interoperability Gateway"
      heroNotice={accessNotice}
    >
      {/* Context & Origin */}
      <section className="border-b border-line">
        <div className="mx-auto grid max-w-[1120px] grid-cols-1 gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 md:py-20">
          <div>
            <CaseStudySectionLabel label="The Context" />
            <h2 className="font-display text-2xl font-bold text-ink">
              Eliminating failed dye trials, fragmented shopfloors, and missed
              defects.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-secondary">
              Vertical textile mills lose hundreds of thousands of dollars
              monthly to repeated manual lab dips, disconnected control room
              terminals, and manual clipboard ERP entry. AutoTaskX replaces that
              fragmentation with a unified web operating environment
              synchronized in real time with dyeing vessels and corporate ERP
              ledgers.
            </p>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6">
            <CaseStudySectionLabel label="The Origin: Academia Meets Industry" />
            <h3 className="font-display text-lg font-bold text-ink">
              Translating a 150+ Page BUTEX Thesis into Software Architecture
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
              Rather than starting from traditional UI wireframes, the client
              brought an exhaustive academic thesis authored at the{" "}
              <strong className="font-medium text-ink">
                Bangladesh University of Textile Engineering (BUTEX)
              </strong>
              . I spent 20 intensive days studying Kubelka-Munk optical physics,
              spectrophotometry, and ASTM grading standards alongside the
              researcher to transform dense chemical equations into low-latency
              production microservices.
            </p>
          </div>
        </div>
      </section>

      {/* 5-Tier Serving Topology */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8 md:py-20">
          <CaseStudySectionLabel label="Systems Architecture & Serving Topology" />
          <h2 className="font-display text-2xl font-bold text-ink">
            Five-Tier Distributed Industrial Pipeline
          </h2>

          <div className="mt-8 flex flex-col gap-3">
            {architectureTiers.map((tier) => (
              <div
                key={tier.layer}
                className="rounded-xl border border-line border-l-4 border-l-accent bg-canvas p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-accent">
                    {tier.layer}
                  </span>
                  <span className="font-mono text-[11px] text-ink-muted">
                    {tier.tech}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {tier.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* System 1: Textile OS */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8 md:py-20">
          <CaseStudySectionLabel label="System 01 · Textile OS" />
          <h2 className="font-display text-2xl font-bold text-ink">
            High-Density Control Room Desktop Environment
          </h2>
          <p className="mt-3 max-w-[65ch] text-[15px] leading-relaxed text-ink-secondary">
            Engineered in Next.js 16 and React 19 specifically for mill control
            room touchscreen consoles and desktop workstations, unifying five
            mission-critical industrial applications inside one window manager.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {osPillars.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-line bg-surface p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-base font-bold text-ink">
                    {item.title}
                  </h3>
                  <span className="rounded-md border border-line bg-canvas px-2.5 py-0.5 font-mono text-[10.5px] text-accent">
                    {item.badge}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <h3 className="mt-10 font-display text-lg font-bold text-ink">
            Unified Industrial Application Suite
          </h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industrialApps.map((app) => (
              <div
                key={app.name}
                className="rounded-xl border border-line bg-surface p-5"
              >
                <div className="font-display text-sm font-bold text-ink">
                  {app.name}
                </div>
                <div className="mt-1 font-mono text-[11px] text-accent">
                  {app.spec}
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-ink-secondary">
                  {app.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* System 2: FastAPI ERP Gateway */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8 md:py-20">
          <CaseStudySectionLabel label="System 02 · Enterprise ERP Gateway" />
          <h2 className="font-display text-2xl font-bold text-ink">
            Bi-Directional FastAPI Mill ERP &amp; Compliance Bridge
          </h2>

          <div className="mt-8 flex flex-col gap-4">
            {erpChannels.map((ch) => (
              <div
                key={ch.title}
                className="rounded-xl border border-line bg-canvas p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-base font-semibold text-ink">
                    {ch.title}
                  </h3>
                  <span className="font-mono text-xs text-accent">
                    {ch.protocol}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                  {ch.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-canvas p-6">
              <h3 className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
                Multi-Protocol Gateway Hub
              </h3>
              <ul className="mt-4 flex flex-col gap-3 text-xs leading-relaxed text-ink-secondary">
                <li>
                  <strong className="text-ink">Datatex NOW MES:</strong> Native
                  textile MES integration via EDI XML &amp; HTTPS REST.
                </li>
                <li>
                  <strong className="text-ink">SAP S/4HANA Enterprise:</strong>{" "}
                  Bi-directional bridge over SAP RFC, BAPIs, and OData v4.
                </li>
                <li>
                  <strong className="text-ink">Infor M3 Apparel:</strong>{" "}
                  Real-time lot traceability built atop Infor ION messaging.
                </li>
                <li>
                  <strong className="text-ink">Industrial IoT Brokers:</strong>{" "}
                  Lightweight telemetry ingestion over MQTT v5 &amp; OPC UA.
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-line bg-canvas p-6">
              <h3 className="font-mono text-xs font-semibold tracking-wider text-accent uppercase">
                Statutory Industrial Compliance Engine
              </h3>
              <ul className="mt-4 flex flex-col gap-3 text-xs leading-relaxed text-ink-secondary">
                <li>
                  <strong className="text-ink">BTMA Verification:</strong>{" "}
                  Verifies spinning, weaving, and wet-processing factory
                  credentials.
                </li>
                <li>
                  <strong className="text-ink">BGMEA &amp; BKMEA:</strong>{" "}
                  Cross-checks woven/knitwear licenses while handling primary
                  dyeing mill exemptions cleanly.
                </li>
                <li>
                  <strong className="text-ink">DIFE Licensing:</strong>{" "}
                  Validates statutory factory safety inspection licenses.
                </li>
                <li>
                  <strong className="text-ink">Desk Audit Queues:</strong>{" "}
                  Graceful human-review fallback when external registries lag.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Challenges */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8 md:py-20">
          <CaseStudySectionLabel label="Key Engineering Challenges" />
          <h2 className="font-display text-2xl font-bold text-ink">
            Six Hard Systems Problems Solved
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {keyChallenges.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-line bg-surface p-6"
              >
                <h3 className="font-display text-base font-bold text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-xs leading-relaxed text-ink-secondary">
                  <strong className="font-mono text-ink-muted">
                    Challenge:{" "}
                  </strong>
                  {item.challenge}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-ink-secondary">
                  <strong className="font-mono text-accent">Solution: </strong>
                  {item.solution}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Complexity Breakdown Table */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8 md:py-20">
          <CaseStudySectionLabel label="Technical Complexity Breakdown" />
          <h2 className="font-display text-2xl font-bold text-ink">
            Legacy Mill Operations vs. AutoTaskX
          </h2>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-canvas">
            <table className="w-full min-w-[720px] border-collapse text-left">
              <thead>
                <tr className="border-b border-line bg-surface">
                  <th className="p-4 font-mono text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                    Dimension
                  </th>
                  <th className="p-4 font-mono text-[11px] font-semibold tracking-wider text-ink-muted uppercase">
                    Traditional Approach
                  </th>
                  <th className="p-4 font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                    AutoTaskX Implementation
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {complexityRows.map((row) => (
                  <tr key={row[0]} className="hover:bg-surface/60">
                    <td className="p-4 font-mono text-xs font-semibold text-ink">
                      {row[0]}
                    </td>
                    <td className="p-4 text-xs leading-relaxed text-ink-muted">
                      {row[1]}
                    </td>
                    <td className="p-4 text-xs leading-relaxed text-ink-secondary">
                      {row[2]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Measurable Outcomes + Deep-Dive Q&A */}
      <section className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8 md:py-20">
        <CaseStudySectionLabel label="Measurable Outcomes" />
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {outcomes.map((o) => (
            <div
              key={o.label}
              className="rounded-2xl border border-line bg-surface p-5"
            >
              <div className="font-mono text-2xl font-bold text-accent tabular-nums">
                {o.stat}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                {o.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <CaseStudySectionLabel label="Technical Deep-Dive Q&A" />
          <div className="mt-4 flex flex-col gap-6">
            {deepDiveQA.map((item) => (
              <div
                key={item.q}
                className="border-l-2 border-accent pl-5"
              >
                <h3 className="font-display text-base font-bold text-ink">
                  {item.q}
                </h3>
                <p className="mt-2 max-w-[75ch] text-sm leading-relaxed text-ink-secondary">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </CaseStudyShell>
  );
}
