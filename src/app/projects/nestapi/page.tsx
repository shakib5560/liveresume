"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Layers, Shield, Terminal } from "lucide-react";
import CaseStudyShell, {
  CaseStudySectionLabel,
} from "@/components/case-study/CaseStudyShell";
import { PROJECTS_DATA } from "@/data/projects";

export default function NestAPIPage() {
  const project = PROJECTS_DATA.nestapi;
  const [activeTab, setActiveTab] = useState<"di" | "lifecycle" | "cli">("di");

  const lifecycleStages = [
    {
      step: "01",
      name: "Middleware",
      role: "Request normalization, correlation IDs, CORS & pre-routing context.",
    },
    {
      step: "02",
      name: "Guards",
      role: "Declarative JWT, RBAC, and permission verification before handler execution.",
    },
    {
      step: "03",
      name: "Interceptors (Before)",
      role: "Structured logging, timing telemetry, and request DTO transformation.",
    },
    {
      step: "04",
      name: "Controller + Scoped DI",
      role: "Resolves Singleton, Request, or Transient providers with strict Pydantic validation.",
    },
    {
      step: "05",
      name: "Interceptors (After) & Filters",
      role: "Transactional commit/rollback via Prisma ORM and deterministic error shaping.",
    },
  ];

  const diScopes = [
    {
      scope: "SINGLETON",
      desc: "Instantiated once per application lifecycle. Ideal for database pools, Redis clients, and stateless configuration providers.",
      badge: "App Lifetime",
    },
    {
      scope: "REQUEST",
      desc: "Fresh provider instance per incoming HTTP request. Safely isolates tenant context, auth claims, and transactional DB units of work.",
      badge: "Per Request",
    },
    {
      scope: "TRANSIENT",
      desc: "Created fresh every time a consumer injects it. Prevents accidental state leakage across short-lived utilities and formatters.",
      badge: "Per Injection",
    },
  ];

  return (
    <CaseStudyShell
      project={project}
      subtitle="Modular Python Web Framework Combining FastAPI Performance with NestJS Dependency Injection & Guards"
    >
      {/* Architecture Overview & Pipeline */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8 md:py-20">
          <CaseStudySectionLabel label="Framework Architecture" />
          <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
            Bridging FastAPI Speed with Enterprise Structure
          </h2>
          <p className="mt-3 max-w-[65ch] text-[15px] leading-relaxed text-ink-secondary">
            FastAPI delivers exceptional async throughput, yet scaling teams
            often struggle to enforce consistent module boundaries, dependency
            lifetimes, and cross-cutting request pipelines. NestAPI brings
            Django-style modular organization and NestJS-style Dependency
            Injection, Guards, and Interceptors natively to Python 3.11+—packaged
            and published as <code className="font-mono text-accent">nestapi-framework</code> on PyPI.
          </p>

          {/* Request Lifecycle Pipeline */}
          <div className="mt-10 rounded-2xl border border-line bg-surface p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold tracking-wider text-ink uppercase">
                Request Execution Pipeline
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald">
                <CheckCircle2 size={12} />
                114/114 Tests · 39 Strictly Typed Files
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-5">
              {lifecycleStages.map((stage, idx) => (
                <div
                  key={stage.step}
                  className="relative flex flex-col justify-between rounded-xl border border-line bg-canvas p-4"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-semibold text-accent">
                        {stage.step}
                      </span>
                      {idx < lifecycleStages.length - 1 && (
                        <ArrowRight
                          size={13}
                          className="hidden text-ink-muted md:block"
                        />
                      )}
                    </div>
                    <h3 className="mt-2 font-display text-sm font-semibold text-ink">
                      {stage.name}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary">
                      {stage.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DI Container Scopes + Interactive Code Explorer */}
      <section className="border-b border-line bg-surface">
        <div className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8 md:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.95fr_1.15fr]">
            {/* Left: DI Container Scopes */}
            <div>
              <CaseStudySectionLabel label="Dependency Injection Engine" />
              <h2 className="font-display text-2xl font-bold text-ink">
                Three-Tier Provider Lifetimes
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                Every injectable service declares an explicit lifetime scope,
                resolving clean constructor graphs without circular import hacks
                or global singletons.
              </p>

              <div className="mt-6 flex flex-col gap-3">
                {diScopes.map((item) => (
                  <div
                    key={item.scope}
                    className="rounded-xl border border-line bg-canvas p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-accent">
                        Scope.{item.scope}
                      </span>
                      <span className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[10px] text-ink-muted">
                        {item.badge}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-ink-secondary">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Interactive Code Tabs */}
            <div className="flex flex-col justify-between rounded-2xl border border-line bg-canvas overflow-hidden">
              <div>
                <div className="flex flex-wrap border-b border-line bg-surface">
                  {[
                    { id: "di", label: "module & DI", icon: Layers },
                    { id: "lifecycle", label: "guards & tx", icon: Shield },
                    { id: "cli", label: "typer CLI", icon: Terminal },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() =>
                          setActiveTab(tab.id as "di" | "lifecycle" | "cli")
                        }
                        className={`inline-flex cursor-pointer items-center gap-2 border-r border-line px-4 py-3 font-mono text-xs font-medium transition-colors ${
                          active
                            ? "bg-canvas text-accent"
                            : "text-ink-muted hover:text-ink"
                        }`}
                      >
                        <Icon size={13} />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="p-5">
                  {activeTab === "di" && (
                    <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-ink-secondary">
                      <code>
{`from nestapi import Injectable, Module, Scope

@Injectable(scope=Scope.REQUEST)
class OrdersService:
    def __init__(self, prisma: PrismaClient):
        self.prisma = prisma

@Module(
    controllers=[OrdersController],
    providers=[OrdersService],
    exports=[OrdersService],
)
class OrdersModule:
    pass`}
                      </code>
                    </pre>
                  )}

                  {activeTab === "lifecycle" && (
                    <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-ink-secondary">
                      <code>
{`from nestapi import Controller, Post, UseGuards, Transactional

@Controller("/orders")
@UseGuards(JwtAuthGuard, RolesGuard("admin"))
class OrdersController:
    def __init__(self, orders: OrdersService):
        self.orders = orders

    @Post("/")
    @Transactional()
    async def create_order(self, dto: CreateOrderDTO):
        return await self.orders.create_atomic(dto)`}
                      </code>
                    </pre>
                  )}

                  {activeTab === "cli" && (
                    <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-ink-secondary">
                      <code>
{`# Install from PyPI
$ pip install nestapi-framework

# Bootstrap a new modular FastAPI service
$ nestapi new billing-service

# Scaffold controller, service, DTOs & module wiring
$ nestapi generate resource invoices`}
                      </code>
                    </pre>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-line bg-surface px-5 py-3 font-mono text-[11px] text-ink-muted">
                <span>Strict Typing: mypy / pyright verified</span>
                <span className="text-emerald">114 passed</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Challenges & Deliverables */}
      <section className="mx-auto max-w-[1120px] px-5 py-14 sm:px-8 md:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.25fr_0.95fr]">
          <div>
            <CaseStudySectionLabel label="Engineering Challenges" />
            <div className="flex flex-col gap-5">
              {project.problems.map((prob, i) => (
                <div
                  key={prob.title}
                  className="rounded-2xl border border-line bg-surface p-6"
                >
                  <div className="font-mono text-xs font-semibold text-accent">
                    0{i + 1} · {prob.title}
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    <strong className="font-medium text-ink">Problem: </strong>
                    {prob.description}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
                    <strong className="font-medium text-accent">
                      Solution:{" "}
                    </strong>
                    {prob.solution}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-line bg-surface p-6">
            <CaseStudySectionLabel label="Release Deliverables" />
            <ul className="flex flex-col gap-3">
              {project.client.deliverables.map((d) => (
                <li
                  key={d}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-secondary"
                >
                  <CheckCircle2
                    size={16}
                    className="mt-0.5 shrink-0 text-emerald"
                  />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </CaseStudyShell>
  );
}
