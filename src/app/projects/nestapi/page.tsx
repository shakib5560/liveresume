"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  Database,
  Layers,
  LayoutDashboard,
  Shield,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import CaseStudyShell, {
  CaseStudySectionLabel,
} from "@/components/case-study/CaseStudyShell";
import { PROJECTS_DATA } from "@/data/projects";

export default function NestAPIPage() {
  const project = PROJECTS_DATA.nestapi;
  const [activeTab, setActiveTab] = useState<"app" | "prisma" | "cli">("app");

  const v3Highlights = [
    {
      icon: Zap,
      badge: "O(1) Hot Path",
      title: "Boot-Time AOT DI Compiler",
      desc: "Constructor reflection, dependency graph validation, and O(V+E) reverse-DAG scope coloring execute once at startup via CompiledInjectionPlan — zero per-request reflection overhead.",
    },
    {
      icon: Cpu,
      badge: "Pure-ASGI",
      title: "Radix-Trie Middleware & Tier-0 Routing",
      desc: "Replaces Starlette's BaseHTTPMiddleware with a Pure-ASGI Radix-Trie dispatcher, unified RequestContext cache, and Tier-0 fast path for plain singleton controllers.",
    },
    {
      icon: Database,
      badge: "Prisma Suite",
      title: "BaseRepository, SAVEPOINTs & DataLoader",
      desc: "Soft-delete and multi-tenant isolation out of the box, O(1) cursor pagination via PrismaFilterSet, @Transactional() SQL SAVEPOINTs, BaseDataLoader, and N+1 QueryProfilerInterceptor.",
    },
    {
      icon: LayoutDashboard,
      badge: "Django-Inspired",
      title: "@App Domain Modules & /admin Studio",
      desc: "Self-contained src/apps/ packages with AdminModule.for_root('/admin'), schema-synced CRUD generators (g resource --crud --fields), routes, doctor, and interactive shell.",
    },
  ];

  const lifecycleStages = [
    {
      step: "01",
      name: "Pure-ASGI Middleware",
      role: "Radix-Trie route matching, .exclude() rules, correlation IDs & RequestContext init.",
    },
    {
      step: "02",
      name: "Guards (JWT / RBAC / ABAC)",
      role: "JwtAuthGuard (typ + jti revocation), RolesGuard, PermissionsGuard, PoliciesGuard & ApiKeyAuthGuard.",
    },
    {
      step: "03",
      name: "Interceptors & Pipes",
      role: "QueryProfilerInterceptor (N+1 & Server-Timing), singleflight @Cacheable, @Idempotent & Pydantic v2 DTOs.",
    },
    {
      step: "04",
      name: "AOT Controller + Scoped DI",
      role: "Tier-0 fast path for Singletons or compiled Request/Transient provider graphs with zero reflection.",
    },
    {
      step: "05",
      name: "SAVEPOINTs & Filters",
      role: "@Transactional() commit/rollback, on_transaction_commit hooks, @OnEvent after_commit & ExceptionFilters.",
    },
  ];

  const diScopes = [
    {
      scope: "SINGLETON",
      desc: "Instantiated once per application lifecycle and routed through the Tier-0 zero-closure fast path. Ideal for PrismaService, JwtModule, and stateless services.",
      badge: "Tier-0 Fast Path",
    },
    {
      scope: "REQUEST",
      desc: "Fresh provider instance per HTTP request. Reverse-DAG scope coloring automatically bubbles REQUEST scope upward to eliminate captive-dependency leaks.",
      badge: "Reverse-DAG Safe",
    },
    {
      scope: "TRANSIENT",
      desc: "Created fresh per injection consumer alongside async FactoryProvider, ExistingProvider, Inject/InjectAll, and DynamicModule.for_root_async().",
      badge: "Per Injection",
    },
  ];

  return (
    <CaseStudyShell
      project={project}
      subtitle="v3.0.0 — Django-Style @App Domain Modules, NestJS OOP IoC, FastAPI ASGI Speed & Super-Powered Prisma ORM"
      heroNotice={
        <div className="obsidian-card flex flex-wrap items-center justify-between gap-3 rounded-2xl border-accent/35 px-5 py-3.5">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm">
            <Sparkles size={15} className="shrink-0 text-accent" />
            <span className="text-ink-secondary">
              <strong className="font-semibold text-accent">
                NestAPI v3.0.0 Launch:
              </strong>{" "}
              Published on PyPI as{" "}
              <code className="font-mono text-ink">nestapi-framework</code>{" "}
              (Python 3.11+, MIT License).
            </span>
          </div>
          <a
            href="https://pypi.org/project/nestapi-framework/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[2px] border border-accent/40 bg-accent-soft px-3.5 py-1 font-mono text-[11px] font-semibold text-accent transition-colors hover:bg-accent hover:text-accent-fg"
          >
            View on PyPI ↗
          </a>
        </div>
      }
    >
      {/* What's New in v3.0.0 */}
      <section className="border-b border-line">
        <div className="mx-auto max-w-[1160px] px-5 py-14 sm:px-8 md:py-20">
          <CaseStudySectionLabel label="What's New in v3.0.0" />
          <h2 className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
            Engineered for <span className="text-accent">Zero-Overhead</span>{" "}
            Enterprise Python Backends
          </h2>
          <p className="mt-3 max-w-[68ch] text-[15px] leading-relaxed text-ink-secondary">
            FastAPI delivers industry-leading async throughput and Pydantic v2
            validation, but leaves architecture, DI, transactions, caching,
            queues, and auth up to every team to reinvent. NestAPI v3.0.0 ships
            all of them natively without sacrificing FastAPI&apos;s raw speed.
          </p>

          <div className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-2">
            {v3Highlights.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="obsidian-card rounded-2xl p-6 transition-colors hover:border-line-hover"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-canvas text-accent">
                      <Icon size={18} />
                    </div>
                    <span className="rounded-[2px] border border-accent/30 bg-accent-soft px-3 py-0.5 font-mono text-[10.5px] font-semibold text-accent">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-secondary sm:text-[13px]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Request Execution Pipeline */}
          <div className="obsidian-card mt-10 rounded-2xl p-6">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold tracking-wider text-ink uppercase">
                v3.0.0 Request Execution Pipeline
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-[2px] bg-emerald-soft px-3 py-0.5 font-mono text-[11px] font-semibold text-emerald">
                <CheckCircle2 size={12} />
                Pure-ASGI · Boot-Time AOT Compiled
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
                    <h3 className="mt-2 font-display text-sm font-bold text-ink">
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

      {/* DI Container Scopes + Interactive v3.0.0 Code Explorer */}
      <section className="border-b border-line bg-surface/40">
        <div className="mx-auto max-w-[1160px] px-5 py-14 sm:px-8 md:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.92fr_1.18fr]">
            {/* Left: DI Container Scopes */}
            <div>
              <CaseStudySectionLabel label="AOT Dependency Injection" />
              <h2 className="font-display text-2xl font-extrabold text-ink">
                Three-Tier Lifetimes &amp; Captive Detection
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                Every injectable provider compiles its constructor graph once at
                boot. Reverse-DAG scope coloring prevents accidental
                captive-dependency leaks across concurrent requests.
              </p>

              <div className="mt-6 flex flex-col gap-3">
                {diScopes.map((item) => (
                  <div
                    key={item.scope}
                    className="rounded-2xl border border-line bg-canvas p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-bold text-accent">
                        Scope.{item.scope}
                      </span>
                      <span className="rounded-[2px] border border-line bg-surface px-2.5 py-0.5 font-mono text-[10px] text-ink-muted">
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

            {/* Right: Interactive v3.0.0 Code Tabs */}
            <div className="obsidian-card flex flex-col justify-between overflow-hidden rounded-2xl bg-canvas">
              <div>
                <div className="flex flex-wrap border-b border-line bg-surface">
                  {[
                    { id: "app", label: "@App & AOT DI", icon: Layers },
                    { id: "prisma", label: "Prisma & SAVEPOINT", icon: Shield },
                    { id: "cli", label: "v3.0.0 CLI", icon: Terminal },
                  ].map((tab) => {
                    const Icon = tab.icon;
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() =>
                          setActiveTab(tab.id as "app" | "prisma" | "cli")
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
                  {activeTab === "app" && (
                    <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-ink-secondary">
                      <code>
{`from nestapi_framework import (
    App, Controller, CurrentUser, Get, Injectable,
    JwtAuthGuard, JwtModule, NestAPI, Post, Public,
    RequestDTO, UseGuards,
)

@Controller("/notes", tags=["Notes"], version="1")
@UseGuards(JwtAuthGuard)
class NotesController:
    def __init__(self, notes: NotesService) -> None:
        self._notes = notes  # CompiledInjectionPlan (O(1))

    @Get("/")
    @Public()
    async def list_all(self):
        return await self._notes.list_notes()

    @Post("/", status_code=201)
    async def create(self, body: CreateNoteDTO, user: CurrentUser):
        return await self._notes.create_note(body, author=user["sub"])

@App(name="notes", controllers=[NotesController], providers=[NotesService])
class NotesApp:
    pass

nest_app = (
    NestAPI(title="Notes API", api_prefix="/api", fast_json=True)
    .register_shared_modules(JwtModule.for_root(secret="...", is_global=True))
    .register_apps([NotesApp])
)`}
                      </code>
                    </pre>
                  )}

                  {activeTab === "prisma" && (
                    <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-ink-secondary">
                      <code>
{`from nestapi_framework import (
    BaseRepository, Injectable, PrismaService,
    Propagation, RequestContext, Transactional,
)

@Injectable()
class ProductRepository(BaseRepository[dict, CreateProductDTO, UpdateProductDTO]):
    def __init__(self, prisma: PrismaService) -> None:
        super().__init__(
            prisma, "product", soft_delete=True, tenant_field="tenant_id"
        )

@Injectable()
class CheckoutService:
    def __init__(self, products: ProductRepository) -> None:
        self._products = products

    @Transactional(propagation=Propagation.NESTED)  # SQL SAVEPOINT
    async def purchase(self, product_id: int) -> None:
        item = await self._products.find_one_or_fail(product_id)
        RequestContext.on_transaction_commit(
            lambda: print(f"Committed purchase {item['id']}")
        )`}
                      </code>
                    </pre>
                  )}

                  {activeTab === "cli" && (
                    <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-ink-secondary">
                      <code>
{`# Install NestAPI v3.0.0 with optional extras (prisma, jwt, fast, redis)
$ pip install "nestapi-framework[all]"

# Bootstrap a modular @App + Prisma project
$ nestapi new my-saas --db postgresql
$ cd my-saas && nestapi dev

# Generate CRUD app synced directly with prisma/schema.prisma
$ nestapi g resource products --crud \\
    --fields "name:str price:float in_stock:bool description:str?"

# Inspect route table & diagnose architecture health
$ nestapi routes
$ nestapi doctor`}
                      </code>
                    </pre>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between border-t border-line bg-surface px-5 py-3 font-mono text-[11px] text-ink-muted">
                <span>Python 3.11+ · Pydantic v2 · MIT License</span>
                <span className="font-semibold text-emerald">v3.0.0 Live</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Challenges & Deliverables */}
      <section className="mx-auto max-w-[1160px] px-5 py-14 sm:px-8 md:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <CaseStudySectionLabel label="Engineering Challenges" />
            <div className="flex flex-col gap-5">
              {project.problems.map((prob, i) => (
                <div
                  key={prob.title}
                  className="obsidian-card rounded-2xl p-6"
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

          <div className="obsidian-card rounded-2xl p-6">
            <CaseStudySectionLabel label="v3.0.0 Release Deliverables" />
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
