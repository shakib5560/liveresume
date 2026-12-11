export type ProjectTier = "flagship" | "production" | "archive";
export type ProjectCategory =
  | "Backend & AI"
  | "Full-Stack & E-Commerce"
  | "Frontend & UI";

export type LogoTreatment =
  | "white-svg"
  | "black-wordmark"
  | "color-wordmark"
  | "dark-mark"
  | "dark-wordmark"
  | "fallback";

export interface ProjectDetails {
  slug: string;
  name: string;
  title: string;
  desc: string;
  shortDesc: string;
  outcomeHeadline: string;
  tier: ProjectTier;
  category: ProjectCategory;
  role: string;
  badge?: string;
  isContribution?: boolean;
  isPrivateRepo?: boolean;
  isBackendPrivate?: boolean;
  logo?: string;
  logoTreatment: LogoTreatment;
  logoIsWordmark?: boolean;
  tech: string;
  techTags: string[];
  meta: string;
  metrics?: { value: string; label: string }[];
  longDescription: string;
  github: string | { frontend?: string; backend?: string };
  live: string;
  liveLabel?: string;
  codeCanyonUrl?: string;
  codeCanyonLabel?: string;
  codeCanyonStatus?: string;
  client: {
    name: string;
    industry: string;
    duration: string;
    deliverables: string[];
  };
  problems: {
    title: string;
    description: string;
    solution: string;
  }[];
  video?: string; // YouTube video ID
}

export const PROJECTS_DATA: Record<string, ProjectDetails> = {
  autotaskx: {
    slug: "autotaskx",
    name: "AutoTaskX",
    title: "Industrial Textile OS & Enterprise ERP Gateway",
    desc: "INDUSTRIAL TEXTILE OS & ENTERPRISE ERP GATEWAY",
    shortDesc:
      "Architected an industrial IoT platform and web-based Textile OS unifying dye formulation, defect grading, machine telemetry, and bi-directional ERP integration (SAP/Datatex) via high-throughput FastAPI microservices.",
    outcomeHeadline:
      "Cut lab dye trials by 60% and eliminated manual clipboard ERP re-entry in <25ms.",
    tier: "flagship",
    category: "Backend & AI",
    role: "Lead Systems Architect & Full-Stack",
    badge: "Flagship System",
    isContribution: false,
    isBackendPrivate: true,
    logo: "/auto_taskx_logo.svg",
    logoTreatment: "white-svg",
    tech: "Next.js 16 / React 19 / FastAPI (Python 3.12) / TimescaleDB / Redis 7.2 / SAP & Datatex ERP",
    techTags: [
      "Next.js 16",
      "React 19",
      "FastAPI (Python 3.12)",
      "TimescaleDB",
      "Redis 7.2",
      "SAP & Datatex ERP",
    ],
    meta: "Sub-25ms Real-Time · Zero Clipboard Re-entry · 60% Dye Trial Reduction",
    metrics: [
      { value: "<25ms", label: "WebSocket & ERP Sync" },
      { value: "60%", label: "Dye Trial Reduction" },
      { value: "0%", label: "Manual Clipboard Re-entry" },
    ],
    longDescription:
      "Architected an industrial IoT platform and web-based Textile OS unifying dye-formulation, defect grading, machine telemetry, and bi-directional enterprise ERP interoperability (SAP S/4HANA, Datatex NOW MES, Infor ION) via high-throughput FastAPI (Python 3.12, AsyncIO) microservices and Redis 7.2 Pub/Sub. Achieved sub-25ms real-time broadcasting, eliminated manual clipboard re-entry, and reduced lab dye trials by 60% with Next.js 16, React 19, FastAPI, PostgreSQL 16, TimescaleDB hypertables, and AWS.",
    github: {
      frontend: "https://github.com/shakib5560/AutoTaskX",
      backend: "https://github.com/shakib5560/autotaskx-api",
    },
    live: "https://autotaskx.online/",
    liveLabel: "Live Platform",
    client: {
      name: "Industrial Dyehouse Automation & Vertical Mills",
      industry: "Industrial IoT, Textile Manufacturing & Enterprise ERP",
      duration: "Production Deployment",
      deliverables: [
        "Industrial IoT platform unifying dye formulation & defect grading",
        "Web-based Industrial Textile OS with multi-window desktop management",
        "Bi-directional FastAPI ERP Gateway for SAP S/4HANA, Datatex NOW MES, and Infor ION",
        "Algorithmic recipe engines reducing lab dye trials by 60%",
        "Sub-25ms real-time telemetry broadcasting with Redis Pub/Sub",
        "Time-series database persistence with TimescaleDB hypertables",
        "Statutory compliance engine for Bangladesh export mills (BTMA, BGMEA, BKMEA, DIFE)",
        "FastAPI backend microservices & Next.js 16 frontend on AWS",
      ],
    },
    problems: [
      {
        title: "Translating Optical Physics into Matrix Math",
        description:
          "Matching target dye formulations required combining multi-wavelength reflectance curves into non-negative concentration vectors.",
        solution:
          "Formulated the problem as a Non-Negative Least Squares (NNLS) optimization computing exact dye concentration vectors in under 15ms.",
      },
      {
        title: "Real-Time Machine Telemetry Synchronization",
        description:
          "Burst telemetry events from production machines at high line speeds risked desyncing user dashboards and overwhelming the database.",
        solution:
          "Implemented an async WebSocket manager backed by Redis Pub/Sub broadcasting telemetry under 25ms, persisting historical time-series data to TimescaleDB.",
      },
      {
        title: "Control Room Hardware & Software Fragmentation",
        description:
          "Operators had to toggle between disconnected spectrophotometer software, physical clipboards, inspection perches, and vessel gauges.",
        solution:
          "Architected Textile OS in Next.js 16 and React 19—a high-density multi-window desktop environment with dynamic Z-stacking, Unix VFS, and unified industrial app suites.",
      },
      {
        title: "Shopfloor Dispenser to ERP Ledger Disconnect",
        description:
          "Manual end-of-day clipboard transcription between dyehouse dispensers and enterprise ERPs caused severe stock drift and delayed production accounting.",
        solution:
          "Engineered an asynchronous FastAPI integration gateway that auto-debits chemical stocks (SAP MM/Datatex Dyes) and posts ASTM D5430 inspection passports (SAP QM) in sub-25ms.",
      },
    ],
  },
  gitrabbit: {
    slug: "gitrabbit",
    name: "GitRabbit",
    title: "AI Code Review & Repository Intelligence",
    desc: "AI CODE REVIEW & REPOSITORY INTELLIGENCE",
    shortDesc:
      "Designed an automated repository analysis engine that parses project specifications and dependency graphs to detect architectural risks and code-to-requirement mismatches beyond line-level diffs.",
    outcomeHeadline:
      "Multi-agent repository intelligence tested with 2,000+ developers beyond line-level diffs.",
    tier: "flagship",
    category: "Backend & AI",
    role: "Lead Systems Architect & Full-Stack",
    badge: "Flagship System",
    isContribution: false,
    logo: "/gitrabbitlogo.webp",
    logoTreatment: "color-wordmark",
    logoIsWordmark: true,
    tech: "NestJS / TypeScript / FastAPI / LLM APIs / PostgreSQL / pgvector",
    techTags: ["NestJS", "TypeScript", "FastAPI", "LLM Pipelines", "pgvector", "Docker"],
    meta: "Tested with 2,000+ users · Zero-Noise Architecture Auditing",
    metrics: [
      { value: "2,000+", label: "Users Tested" },
      { value: "6-Agent", label: "Orchestrated AI Pipeline" },
      { value: "Full-Repo", label: "pgvector RAG Context" },
    ],
    longDescription:
      "GitRabbit is an AI code review and repository intelligence platform. Designed an automated repository analysis engine that parses project specifications to detect architectural risks, dependency conflicts, and code-to-requirement mismatches beyond line-level diffs. Tested with 2,000+ users, the platform orchestrates context-aware LLM pipelines to verify whether AI-agent-written code and developer pull requests align with high-level architectural specifications.",
    github: "https://github.com/shakib5560/gitrabbit2.0",
    live: "https://www.gitrabbit.co/",
    liveLabel: "Live Platform",
    client: {
      name: "GitRabbit",
      industry: "AI Developer Tools & Code Intelligence",
      duration: "Product Engineering",
      deliverables: [
        "Automated repository analysis engine",
        "Project specification parsing & code-to-requirement verification",
        "Architectural risk & dependency conflict detection beyond line-level diffs",
        "Context-aware LLM pipelines for code reasoning",
        "Tested and validated with 2,000+ users",
      ],
    },
    problems: [
      {
        title: "Repository-Level Analysis Beyond Line-Level Diffs",
        description:
          "Standard code review tools only evaluate line-by-line diffs, missing multi-file architectural regressions, dependency conflicts, and contract breaks.",
        solution:
          "Engineered an analysis engine that parses the entire project context, dependency graphs, and requirements to validate changes against overall system architecture.",
      },
      {
        title: "Handling Large Git Diffs within Token Constraints",
        description:
          "Parsing and sending massive pull request diffs to LLM APIs exceeded payload limits and context windows.",
        solution:
          "Developed intelligent diff filtering and semantic chunking to summarize boilerplate while dedicating reasoning capacity to high-impact architectural changes.",
      },
    ],
  },
  nestapi: {
    slug: "nestapi",
    name: "NestAPI",
    title: "Open-Source Python Framework on FastAPI (v3.0.0)",
    desc: "HIGH-SPEED PYTHON BACKEND FRAMEWORK ON FASTAPI (PYPI v3.0.0)",
    shortDesc:
      "Launched v3.0.0 on PyPI: boot-time AOT Dependency Injection (O(1) hot path), Pure-ASGI Radix-Trie middleware, Django-style @App domain modules, auto-generated /admin Data Studio, and super-powered Prisma ORM with SQL SAVEPOINTs.",
    outcomeHeadline:
      "v3.0.0 live on PyPI — AOT O(1) DI container, Pure-ASGI Radix-Trie routing, & super-powered Prisma ORM.",
    tier: "flagship",
    category: "Backend & AI",
    role: "Creator & Lead Maintainer",
    badge: "Open Source · v3.0.0",
    isContribution: false,
    logo: "/nestapi_logo.svg",
    logoTreatment: "white-svg",
    logoIsWordmark: true,
    tech: "Python 3.11+ / FastAPI / Pydantic v2 / Prisma ORM / Pure-ASGI / Typer CLI",
    techTags: [
      "Python 3.11+",
      "FastAPI",
      "AOT DI",
      "Prisma ORM",
      "Pure-ASGI",
      "Typer CLI",
    ],
    meta: "v3.0.0 Launch · O(1) AOT Hot Path · Admin Studio · PyPI",
    metrics: [
      { value: "v3.0.0", label: "PyPI Launch" },
      { value: "O(1)", label: "AOT DI Hot Path" },
      { value: "Py 3.11+", label: "Strict Typed Core" },
    ],
    longDescription:
      "Designed and launched NestAPI v3.0.0 (published as nestapi-framework on PyPI), a high-speed Python backend framework combining Django-style @App domain apps, NestJS OOP IoC modularity, FastAPI ASGI performance, and a super-powered Prisma ORM suite. Version 3.0.0 introduces boot-time AOT compilation (CompiledInjectionPlan + O(V+E) reverse-DAG scope coloring), Pure-ASGI Radix-Trie middleware with Tier-0 fast-path routing, BaseRepository with soft-delete and multi-tenancy, @Transactional() with SQL SAVEPOINTs, BaseDataLoader, QueryProfilerInterceptor, JwtModule with RBAC/ABAC guards, singleflight CacheModule, @WebSocketGateway/@Sse, AdminModule (/admin Data Studio), and a schema-synced Typer CLI.",
    github: "https://github.com/shakib5560/NestAPI",
    live: "https://nestapi-org.github.io/",
    liveLabel: "Docs & PyPI",
    client: {
      name: "NestAPI Open Source (nestapi-framework v3.0.0)",
      industry: "Python Backend Frameworks & Developer Tooling",
      duration: "Open-Source v3.0.0 Release",
      deliverables: [
        "Boot-time AOT DI compilation (CompiledInjectionPlan) with O(V+E) reverse-DAG captive-dependency detection",
        "Pure-ASGI Radix-Trie middleware & Tier-0 singleton fast-path routing replacing BaseHTTPMiddleware",
        "Django-style @App domain packages with auto-generated /admin Data Studio (AdminModule)",
        "Super-powered Prisma ORM: BaseRepository (soft-delete + multi-tenancy), PrismaFilterSet, O(1) cursor pagination, & @Transactional() SQL SAVEPOINTs",
        "BaseDataLoader tick coalescing & QueryProfilerInterceptor with strict N+1 detection and Server-Timing headers",
        "JwtModule (access/refresh separation, jti revocation, scrypt), Roles/Permissions/Policies/ApiKey guards, & automatic OpenAPI security",
        "EventEmitterModule (@OnEvent, after_commit), singleflight CacheModule (@Cacheable/@Idempotent), ThrottlerModule, @WebSocketGateway, @Sse, Cron & Queues",
        "Next-gen Typer CLI: nestapi new, g resource --crud --fields, g from-schema, routes, doctor, shell, & db seed",
      ],
    },
    problems: [
      {
        title: "Eliminating Per-Request Reflection Overhead in Python DI",
        description:
          "Dynamic Dependency Injection containers in Python often inspect type hints and constructor signatures on every HTTP request, degrading FastAPI's native async throughput and risking captive-dependency leaks.",
        solution:
          "Engineered a boot-time AOT compiler (CompiledInjectionPlan) with O(V+E) reverse-DAG scope coloring and a Tier-0 fast path for singleton controllers, delivering O(1) hot-path execution alongside Pure-ASGI Radix-Trie middleware.",
      },
      {
        title: "Production-Grade Prisma ORM Ergonomics & Atomic Transactions",
        description:
          "Teams adopting FastAPI with Prisma frequently reinvent soft-deletes, multi-tenant row isolation, cursor pagination, N+1 detection, and nested transaction savepoints across services.",
        solution:
          "Built a comprehensive Prisma suite featuring BaseRepository, PrismaFilterSet, @Transactional() with SQL SAVEPOINTs and on_transaction_commit hooks, BaseDataLoader, and QueryProfilerInterceptor.",
      },
    ],
  },
  rinors: {
    slug: "rinors",
    name: "Rinors",
    title: "Multi-Vendor E-Commerce Marketplace",
    desc: "MULTI-VENDOR E-COMMERCE MARKETPLACE",
    shortDesc:
      "Built a high-traffic multi-vendor marketplace serving 10,000+ monthly users with end-to-end type-safe tRPC APIs, vendor workflows, and modular Prisma/PostgreSQL schemas.",
    outcomeHeadline:
      "High-traffic T3 Stack marketplace serving 10,000+ monthly users with end-to-end type safety.",
    tier: "production",
    category: "Full-Stack & E-Commerce",
    role: "Full-Stack Engineer",
    badge: "Core System",
    isContribution: false,
    isPrivateRepo: true,
    logo: "/rinors-logo.1d3863bb.webp",
    logoTreatment: "color-wordmark",
    logoIsWordmark: true,
    tech: "Next.js / TypeScript / T3 Stack / tRPC / Prisma",
    techTags: ["Next.js", "TypeScript", "T3 Stack", "tRPC", "Prisma"],
    meta: "10,000+ Monthly Users · End-to-End Type-Safe",
    longDescription:
      "Built a high-traffic multi-vendor marketplace serving 10,000+ monthly users. Implemented end-to-end type-safe tRPC APIs, vendor management workflows, and modular relational schemas using Prisma and PostgreSQL.",
    github: "https://github.com/shakib5560",
    live: "https://www.rinors.com/",
    liveLabel: "Live Storefront",
    client: {
      name: "Rinors Marketplace",
      industry: "Multi-Vendor E-Commerce",
      duration: "7 Months",
      deliverables: [
        "High-traffic multi-vendor marketplace serving 10,000+ monthly users",
        "End-to-end type-safe tRPC API architecture",
        "Vendor management workflows & storefront controls",
        "Modular relational schemas with Prisma & PostgreSQL",
        "High-concurrency query optimization and caching",
      ],
    },
    problems: [
      {
        title: "Multi-Vendor Tenant Isolation & RBAC",
        description:
          "Managing vendor-specific catalogs, orders, and financial data while maintaining strict tenant separation.",
        solution:
          "Designed modular relational schemas in Prisma with scoped access control and end-to-end type safety via tRPC.",
      },
      {
        title: "High Concurrent Traffic Stability",
        description:
          "Handling traffic spikes from thousands of active buyers and vendors without degradations in checkout latency.",
        solution:
          "Implemented query batching, edge caching, and optimized database indexing to maintain fast response times.",
      },
    ],
  },
  idea2system: {
    slug: "idea2system",
    name: "Idea2System",
    title: "Automated Architecture & ERD Generator",
    desc: "AUTOMATED ARCHITECTURE & ERD GENERATOR",
    shortDesc:
      "Engineered a containerized NestJS and PostgreSQL backend orchestrating multi-stage LLM chains to auto-generate validated ERDs, system architectures, and REST API contracts.",
    outcomeHeadline:
      "Containerized multi-stage LLM pipeline synthesizing validated ERDs and OpenAPI specs.",
    tier: "production",
    category: "Backend & AI",
    role: "Backend & AI Systems Engineer",
    badge: "Core System",
    isContribution: false,
    logo: "/idea2system.png",
    logoTreatment: "dark-mark",
    tech: "NestJS / PostgreSQL / Docker / LLM Pipelines",
    techTags: ["NestJS", "PostgreSQL", "Docker", "LLM Pipelines"],
    meta: "Multi-Stage LLM Chains · Docker Hub Image · Demo Video",
    longDescription:
      "Engineered a containerized NestJS and PostgreSQL backend orchestrating multi-stage LLM chains to auto-generate validated ERDs, system architectures, and REST API contracts.",
    github: "https://github.com/shakib5560/Idea2System-API-V2.0",
    live: "https://hub.docker.com/r/shakib106/idea2system-api",
    liveLabel: "Docker Hub Image",
    video: "8qNOPrrWJXo",
    client: {
      name: "Idea2System",
      industry: "AI Developer Tools & Software Engineering",
      duration: "Product Engineering",
      deliverables: [
        "Containerized NestJS & PostgreSQL backend",
        "Multi-stage LLM chains for system architecture synthesis",
        "Automated database schema & ERD generation",
        "Validated REST API contract generation",
        "Dockerized production deployment",
      ],
    },
    problems: [
      {
        title: "Cross-Artifact Schema & API Consistency",
        description:
          "Ensuring AI-generated database schemas, ERDs, and REST API contracts remain strictly aligned and syntactically valid.",
        solution:
          "Engineered a multi-stage validation pipeline with schema linters and cross-referencing logic that guarantees consistency across generated system artifacts.",
      },
      {
        title: "Reproducible Containerized Deployment",
        description:
          "Standardizing development and execution environments across different host platforms.",
        solution:
          "Containerized the platform with Docker multi-stage builds and automated image distribution on Docker Hub.",
      },
    ],
  },
  toygalaxy: {
    slug: "toygalaxy",
    name: "ToyGalaxy",
    title: "Commercial E-Commerce Platform",
    desc: "COMMERCIAL E-COMMERCE PLATFORM",
    shortDesc:
      "Engineered Django backend services and checkout flows for an Australian retail storefront serving 2,500+ daily active users with zero-downtime ORM optimization.",
    outcomeHeadline:
      "Production Django e-commerce backend supporting 2,500+ daily active users.",
    tier: "production",
    category: "Full-Stack & E-Commerce",
    role: "Full-Stack Web Developer (Contract)",
    badge: "Contract · DevNest",
    isContribution: true,
    isPrivateRepo: true,
    logo: "/website_logo.png",
    logoTreatment: "color-wordmark",
    logoIsWordmark: true,
    tech: "Django / JavaScript / Tailwind CSS / PostgreSQL / Redis",
    techTags: ["Django", "PostgreSQL", "Redis", "Tailwind CSS"],
    meta: "2,500+ Daily Active Users · Optimized ORM",
    longDescription:
      "Engineered backend services for a production e-commerce platform using Django. Supported 2,500+ daily active users, optimizing ORM queries and schema indexing to ensure reliability during traffic spikes.",
    github: "https://github.com/shakib5560/ToyGalaxy",
    live: "https://www.toygalaxy.com.au/",
    liveLabel: "Live Storefront",
    client: {
      name: "ToyGalaxy Australia",
      industry: "E-Commerce & Retail",
      duration: "Contract",
      deliverables: [
        "Backend services for production e-commerce platform using Django",
        "High-traffic catalog and checkout flows supporting 2,500+ DAUs",
        "ORM query optimization with select_related & prefetch_related",
        "Composite database schema indexing for zero-downtime reliability",
        "REST APIs and streamlined request validation pipelines",
      ],
    },
    problems: [
      {
        title: "Dynamic Search & Filtering Performance",
        description:
          "Large product collections caused slow database joins and delayed category filtering responses.",
        solution:
          "Optimized Django ORM queries with select_related and prefetch_related, introduced indexed fields, and implemented Redis caching to improve filtering speed.",
      },
      {
        title: "High-Traffic Checkout Stability",
        description:
          "Seasonal traffic surges threatened to saturate database connections and slow down the checkout pipeline.",
        solution:
          "Tuned ORM queries, added composite schema indexes, and introduced robust payload validation to keep response times consistently fast and eliminate downtime.",
      },
    ],
  },
  "off-white": {
    slug: "off-white",
    name: "Off-White™",
    title: "Luxury Streetwear & High-Fashion E-Commerce",
    desc: "LUXURY STREETWEAR & E-COMMERCE STOREFRONT",
    shortDesc:
      "Contributed to customer-facing landing page hierarchy, modular drop blocks, and responsive mobile UX for off---white.com while preserving the brand's signature brutalist identity.",
    outcomeHeadline:
      "Frontend contributor refining modular drop blocks and mobile UX for off---white.com.",
    tier: "production",
    category: "Frontend & UI",
    role: "Contributor — Frontend Development & UI/UX Implementation",
    badge: "Contributor · DevNest",
    isContribution: true,
    isPrivateRepo: true,
    logo: "/Off-White-logo.png",
    logoTreatment: "black-wordmark",
    logoIsWordmark: true,
    tech: "React / Next.js / TypeScript / Tailwind CSS / UI/UX Design",
    techTags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "UI/UX"],
    meta: "Collaborative Frontend & UI/UX Delivery",
    longDescription:
      "Off-White (off---white.com) is an internationally recognized luxury streetwear and high-fashion e-commerce platform founded by Virgil Abloh. Contributing as a frontend developer under DevNest, my work focused on enhancing the customer-facing landing page experience, UI consistency, content hierarchy, and reusable component modules using React and Next.js—improving user engagement and content discovery while strictly preserving the brand's iconic deconstructionist visual language and typography.",
    github: "https://github.com/shakib5560",
    live: "https://www.off---white.com",
    liveLabel: "Official Storefront",
    client: {
      name: "Off-White™ (via DevNest Contract)",
      industry: "Luxury Fashion, High-End Streetwear & E-Commerce",
      duration: "Collaborative Contract",
      deliverables: [
        "Landing page visual hierarchy & content presentation enhancement",
        "Reusable, content-driven UI components & modular drop blocks",
        "Frontend UI implementation using React, Next.js, and TypeScript",
        "Component-level state management & interactive data-flow",
        "Mobile-responsive navigation & lookbook discovery optimization",
        "High-fashion editorial layout refinement respecting brand aesthetics",
      ],
    },
    problems: [
      {
        title: "Enhancing an Established Luxury Storefront Without Brand Disruption",
        description:
          "Off-White possesses an iconic brutalist and high-fashion design identity with stark typography and signature quotation marks. The challenge was modernizing the landing page experience and shopping flow without disturbing the brand's core artistic ethos.",
        solution:
          "Conducted meticulous layout audits, engineering subtle, high-impact UI enhancements that improved scannability and component modularity while adhering strictly to Off-White's minimalist, high-contrast design tokens.",
      },
      {
        title: "Content Modularity Across Dynamic Product Drops",
        description:
          "High-fashion drops and capsule collections require rapid layout variations without altering core platform styling or risking regressions.",
        solution:
          "Engineered atomic, highly configurable Next.js and React content blocks with strict TypeScript interfaces, giving marketing and merchandising teams the flexibility to compose responsive drop banners and showcase grids seamlessly.",
      },
      {
        title: "Responsive Lookbook & Mobile Navigation Usability",
        description:
          "Mobile shoppers experienced navigation friction when exploring multi-category editorial lookbooks and product drops.",
        solution:
          "Refined the mobile drawer navigation, streamlined category discovery pathways, and optimized touch targets to meet WCAG standards while maintaining the minimalist look.",
      },
    ],
  },
  ainos: {
    slug: "ainos",
    name: "AINOS",
    title: "Minimalist React & Next.js Template",
    desc: "PREMIUM MINIMALIST REACT & NEXT.JS TEMPLATE FOR CODECANYON",
    shortDesc:
      "Ultra-minimalist React, Next.js, and Tailwind CSS template engineered from scratch with decoupled TypeScript data contracts so any backend API connects seamlessly.",
    outcomeHeadline:
      "Backend-agnostic React & Next.js commercial theme built with zero runtime bloat.",
    tier: "archive",
    category: "Frontend & UI",
    role: "UI/UX Designer & Template Creator (CodeCanyon Author)",
    badge: "CodeCanyon Template",
    isContribution: false,
    logo: "/ainos_logo.png",
    logoTreatment: "dark-wordmark",
    logoIsWordmark: true,
    tech: "Next.js / React.js / Tailwind CSS / ES6+ / HTML5 & CSS3 / Framer Motion",
    techTags: ["Next.js", "React.js", "Tailwind CSS", "TypeScript", "Framer Motion"],
    meta: "Commercial Template · Decoupled Backend Contracts",
    longDescription:
      "AINOS is not a platform—it is a premium, ultra-minimalist React, Next.js, and Tailwind CSS template built specifically for CodeCanyon (Envato Market). Designed and engineered by Shamiul Shakib, AINOS features an ultra-clean, aesthetic visual language engineered to integrate fabulously with any backend. Every frontend system, mock schema, and component interface is structured for seamless hookups (Node.js/NestJS, Python/Django, FastAPI, Laravel, Go, Supabase, or REST/GraphQL APIs). Built with modern ES6+, semantic HTML5, and fluid Framer Motion micro-interactions, it empowers developers and agencies to ship digital storefronts in record time.",
    github: {
      frontend: "https://github.com/shakib5560/AINOS",
      backend: "https://github.com/shakib5560/AINOS_API",
    },
    live: "https://ainos-premium.netlify.app/",
    liveLabel: "Live Preview",
    codeCanyonStatus: "CodeCanyon Listing Updating",
    client: {
      name: "CodeCanyon (Envato Market)",
      industry: "Commercial Web Templates & UI Themes",
      duration: "Design & Marketplace Release",
      deliverables: [
        "Ultra-minimalist modern frontend template for CodeCanyon",
        "Complete UI/UX design and engineering by Shamiul Shakib",
        "Engineered with Next.js (App Router), React.js, and ES6+",
        "Clean utility styling with Tailwind CSS & custom CSS3 tokens",
        "Semantic, accessible HTML5 markup and WCAG compliance",
        "Backend-ready architecture with decoupled data contracts",
        "Strict TypeScript typing for effortless API payload mapping",
        "Framer Motion micro-interactions and smooth page transitions",
        "Dark & Light mode toggle with persistent theme switching",
        "Comprehensive buyer documentation & quickstart integration guide",
      ],
    },
    problems: [
      {
        title: "Crafting High-End Minimalism Without Visual Emptiness",
        description:
          "Minimalist themes often risk feeling flat or bare if whitespace, typographic scale, and micro-interactions are not delicately balanced.",
        solution:
          "Engineered a precise typographic hierarchy with Geist/JetBrains Mono, subtle contrast borders, and staggered Framer Motion micro-interactions that deliver an ultra-refined, premium look while preserving pure minimalism.",
      },
      {
        title: "Architecting a Frontend Theme That Works Fabulously with Any Backend",
        description:
          "Buyers on CodeCanyon use diverse backend stacks (NestJS, Django, Laravel, Go, Supabase). Hardcoding state or deeply coupling UI logic creates integration friction.",
        solution:
          "Decoupled the presentation layer from the data layer by introducing standardized TypeScript data contracts and modular mock data models in src/data/, ensuring buyers can plug in REST APIs or GraphQL endpoints seamlessly.",
      },
      {
        title: "Zero-Bloat Performance & Modern ES6+ Tooling",
        description:
          "Many marketplace templates are bloated with obsolete libraries, bulky UI kits, and legacy JavaScript, leading to poor Core Web Vitals and slow mobile performance.",
        solution:
          "Built strictly with Next.js, React.js, Tailwind CSS, and clean ES6+ modules—achieving 98+ Google PageSpeed scores, zero runtime bloat, and instant hot-reloading.",
      },
      {
        title: "Seamless Dark/Light Mode Theming Without FOUC",
        description:
          "Theme toggles often cause flashes of unstyled content (FOUC) or mismatched color tokens across nested components.",
        solution:
          "Implemented CSS-variable-based color tokens synchronized with local storage and DOM class triggers, ensuring instantaneous, flicker-free transitions between dark and light themes.",
      },
    ],
  },
  atlania: {
    slug: "atlania",
    name: "Atlania",
    title: "AI-Powered Autonomous Blogging Platform",
    desc: "AI-POWERED AUTONOMOUS BLOGGING PLATFORM",
    shortDesc:
      "Multi-agent publishing control plane automating research, SEO mapping, BullMQ/Redis async WebP visual synthesis, and plagiarism verification.",
    outcomeHeadline:
      "Hierarchical multi-agent publishing pipeline with BullMQ async image synthesis.",
    tier: "archive",
    category: "Backend & AI",
    role: "Full-Stack & AI Systems Engineer",
    badge: "AI SaaS",
    isContribution: false,
    logoTreatment: "fallback",
    tech: "Next.js / NestJS / OpenAI / PostgreSQL / Redis / Tailwind CSS",
    techTags: ["Next.js", "NestJS", "OpenAI", "PostgreSQL", "Redis"],
    meta: "AI Auto-SEO & Async Visual Pipeline",
    longDescription:
      "Atlania is a next-generation AI-powered autonomous blogging and content automation platform designed for modern digital publishers. It automates content generation, search engine optimization (SEO), conceptual visual asset generation, and plagiarism/copyright removal using multi-agent systems. Powered by an AI-enabled control plane, administrators can trigger autonomous research agents, schedule releases, and track real-time audience metrics.",
    github: {
      frontend: "https://github.com/shakib5560/Atlania",
      backend: "https://github.com/shakib5560/Atlania-API",
    },
    live: "https://atlania.vercel.app/",
    liveLabel: "Live Platform",
    client: {
      name: "Atlania Media Group",
      industry: "Autonomous Content & AI SaaS",
      duration: "8 Months",
      deliverables: [
        "AI-powered autonomous blog generation system",
        "Automated SEO optimization & dynamic metadata injection pipeline",
        "AI-driven visual asset generation & image editing workflows",
        "AI-based plagiarism & copyright scanning and removal engine",
        "Intelligent AI command control plane & analytics dashboard",
        "Responsive server-side rendered (SSR) Next.js frontend",
        "Scalable NestJS and PostgreSQL backend microservices",
        "Dockerized production deployment with multi-region scaling",
      ],
    },
    problems: [
      {
        title: "Autonomous Content Quality & Dynamic SEO Mapping",
        description:
          "Generating long-form content that remains readable, matches a specific brand voice, and integrates high-traffic SEO keywords naturally is difficult with standard one-shot prompt completions.",
        solution:
          "Engineered a hierarchical multi-agent editing pipeline that splits content creation into researching, drafting, SEO keyword injection, and proofreading phases, improving SEO scores by 92% and user engagement duration.",
      },
      {
        title: "Automated Plagiarism Check & Copyright Removals",
        description:
          "To prevent legal liability and search engine indexing penalties, generated blog posts must undergo rigorous real-time copyright and plagiarism scanning before publication.",
        solution:
          "Built a customized copyright scanner that checks generated phrases against online search APIs, flags similarity indices, and automatically executes localized re-writing prompts to secure 100% original content.",
      },
      {
        title: "Asynchronous Image Synthesis & CDN Delivery",
        description:
          "Generating highly relevant visual assets for blog posts on the fly introduces significant API latency and server resource blocks.",
        solution:
          "Implemented an asynchronous image generation queue using BullMQ and Redis. Autonomously formats optimal art prompts, synthesizes visuals via DALL-E 3/Stable Diffusion, compresses to Next-Gen WebP, and distributes via edge CDNs.",
      },
    ],
  },
  gyaanbd: {
    slug: "gyaanbd",
    name: "GyaanBD",
    title: "Multilingual Learning Management System",
    desc: "MULTILINGUAL LMS PLATFORM",
    shortDesc:
      "Multilingual learning management platform built with Next.js i18n, NestJS JWT RBAC authorization, and course delivery pipelines.",
    outcomeHeadline:
      "Multilingual EdTech LMS with Next.js i18n SSR and NestJS RBAC guards.",
    tier: "archive",
    category: "Full-Stack & E-Commerce",
    role: "Full-Stack Engineer",
    badge: "EdTech Platform",
    isContribution: false,
    logoTreatment: "fallback",
    tech: "Next.js / TypeScript / NestJS / JWT / PostgreSQL / i18n",
    techTags: ["Next.js", "TypeScript", "NestJS", "PostgreSQL", "i18n"],
    meta: "Multi-Language SSR & Role-Protected Modules",
    longDescription:
      "GyaanBD is a multilingual learning management system (LMS) designed to provide accessible digital education and knowledge-sharing experiences. The platform supports secure course management, scalable architecture, and multilingual content delivery.",
    github: "https://github.com/shakib5560/gyaanbd.com",
    live: "https://gyaanbd.vercel.app",
    liveLabel: "Live Platform",
    client: {
      name: "GyaanBD Learning Network",
      industry: "Education Technology (EdTech)",
      duration: "5 Months",
      deliverables: [
        "Multi-language LMS platform",
        "Secure authentication & authorization",
        "Course management dashboard",
        "Responsive Next.js frontend",
        "RESTful API architecture",
        "SEO optimization & i18n support",
        "CI/CD deployment optimization",
      ],
    },
    problems: [
      {
        title: "Multi-Language Rendering & SEO",
        description:
          "Handling multilingual dynamic content while maintaining SEO consistency introduced rendering complexity.",
        solution:
          "Implemented Next.js i18n architecture with server-side rendering optimization and modular translation management.",
      },
      {
        title: "Authentication & Protected Learning Modules",
        description:
          "Managing secure access across multiple educational modules required scalable authorization workflows.",
        solution:
          "Built JWT-based authentication with protected API routes, role-based permissions, and centralized authorization middleware using NestJS.",
      },
      {
        title: "Deployment Pipeline & Build Stability",
        description:
          "Production deployments occasionally failed due to TypeScript build mismatches and environment configuration issues.",
        solution:
          "Improved deployment workflows with strict environment validation, production build testing, and optimized CI/CD deployment handling.",
      },
    ],
  },
};

export const PROJECT_ORDER = [
  "autotaskx",
  "gitrabbit",
  "nestapi",
  "rinors",
  "idea2system",
  "toygalaxy",
  "off-white",
  "ainos",
  "atlania",
  "gyaanbd",
] as const;

export const FLAGSHIP_PROJECTS = PROJECT_ORDER.map(
  (slug) => PROJECTS_DATA[slug]
).filter((p) => p.tier === "flagship");

export const PRODUCTION_PROJECTS = PROJECT_ORDER.map(
  (slug) => PROJECTS_DATA[slug]
).filter((p) => p.tier === "production");

export const ARCHIVE_PROJECTS = PROJECT_ORDER.map(
  (slug) => PROJECTS_DATA[slug]
).filter((p) => p.tier === "archive");

export function getNextProject(currentSlug: string): ProjectDetails {
  const idx = PROJECT_ORDER.indexOf(
    currentSlug as (typeof PROJECT_ORDER)[number]
  );
  const nextSlug =
    idx === -1
      ? PROJECT_ORDER[0]
      : PROJECT_ORDER[(idx + 1) % PROJECT_ORDER.length];
  return PROJECTS_DATA[nextSlug];
}
