export interface EducationEntry {
  institution: string;
  shortName: string;
  degree: string;
  grade: string;
  location: string;
  highlight?: string;
}

export interface CertificationEntry {
  title: string;
  issuer: string;
  credential: string;
}

export interface AchievementEntry {
  title: string;
  context: string;
  description: string;
  kind: "award" | "talk";
}

export interface CapabilityGroup {
  category: string;
  items: string[];
}

export interface DomainPillar {
  title: string;
  detail: string;
}

export const SITE_CONFIG = {
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : null) ||
    process.env.URL ||
    "https://shamiulshakib.me",
  name: "Shamiul Shakib",
  monogram: "SS",
  role: "Software Engineer · Python Backend & AI Systems",
  availability: "Available for Senior Backend & AI Systems Roles · Dhaka (Remote Ready)",
  heroHeadline:
    "Architecting high-throughput Python backends, industrial IoT, & AI systems that scale.",
  heroSubheadline:
    "Shamiul Shakib — Software Engineer specializing in FastAPI, Django, distributed systems, and production multi-agent orchestration.",
  summary:
    "With 3 years of production engineering experience, I translate complex business requirements and dense technical specifications into resilient backend architectures. From cutting p95 API latency by 79% across high-traffic microservices to shipping open-source Python frameworks and real-time industrial ERP gateways, my focus is measurable reliability, clean data modeling, and end-to-end ownership.",
  location: "Shyamoli, Dhaka, Bangladesh",
  email: "dev.shakib@outlook.com",
  phone: "+880 1771-659336",
  whatsappUrl: "https://wa.me/8801771659336",
  website: "shamiulshakib.me",
  github: "https://github.com/shakib5560",
  linkedin: "https://linkedin.com/in/sheikh-shamiul-834878206",
  hackerrank: "https://www.hackerrank.com/profile/dev_shakib6",
  hackerrankHandle: "@dev_shakib6",
  resumeUrl:
    "https://drive.google.com/file/d/16rhrTsx7aD3B_GllBm7evYdN1gjmeQP2/view?usp=sharing",
  localResumePath: "/Resume.pdf",
  referencesNote:
    "Professional references from leadership at RajTech BD Ltd and Syssolution available upon request.",
  keywords: [
    "Shamiul Shakib",
    "Software Engineer",
    "Python Backend Engineer",
    "Python Developer",
    "AI Systems Architect",
    "FastAPI",
    "Django",
    "Django REST Framework",
    "NestAPI",
    "NestJS",
    "React.js",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "Prisma ORM",
    "Redis",
    "TimescaleDB",
    "Docker",
    "AWS",
    "GitRabbit",
    "AutoTaskX",
    "Rinors",
    "Idea2System",
    "ToyGalaxy",
  ],
};

export const TELEMETRY_HIGHLIGHTS = [
  {
    metric: "79%",
    label: "p95 Latency Cut",
    sub: "850ms → 180ms",
  },
  {
    metric: "200K+",
    label: "Daily Requests",
    sub: "8+ scaled services",
  },
  {
    metric: "v3.0.0",
    label: "NestAPI on PyPI",
    sub: "AOT DI · Prisma · FastAPI",
  },
];

export const DOMAIN_PILLARS: DomainPillar[] = [
  {
    title: "Distributed Backends & APIs",
    detail:
      "FastAPI, Django REST, and NestJS services engineered with composite indexing, Redis caching, and strict RBAC/JWT boundaries.",
  },
  {
    title: "Industrial IoT & ERP Interop",
    detail:
      "Sub-25ms WebSocket telemetry pipelines, TimescaleDB hypertables, and bi-directional SAP / Datatex transactional gateways.",
  },
  {
    title: "AI Agents & Code Intelligence",
    detail:
      "Multi-stage LLM workflows, pgvector RAG pipelines, and AST-constrained SQL/code verification engines built for production safety.",
  },
];

export const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    category: "Backend & Distributed APIs",
    items: [
      "Python 3.12",
      "FastAPI (AsyncIO)",
      "Django & DRF",
      "NestJS",
      "Node.js",
      "tRPC & GraphQL",
      "JWT & RBAC",
      "WebSockets",
    ],
  },
  {
    category: "Data, Time-Series & Infra",
    items: [
      "PostgreSQL 16",
      "TimescaleDB",
      "Redis Pub/Sub",
      "Prisma ORM",
      "SQLAlchemy",
      "Docker",
      "AWS (EC2, S3)",
      "GitHub Actions & Nginx",
    ],
  },
  {
    category: "AI, RAG & Automation",
    items: [
      "OpenAI & Claude APIs",
      "pgvector & Embeddings",
      "Multi-Agent Orchestration",
      "AST-Constrained SQL",
      "Scrapy & BeautifulSoup",
    ],
  },
  {
    category: "Frontend & Design Systems",
    items: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Framer Motion",
      "T3 Stack",
    ],
  },
];

export const EDUCATION_DATA: EducationEntry[] = [
  {
    institution: "Bangladesh University of Business and Technology (BUBT)",
    shortName: "BUBT",
    degree: "B.Sc. in Computer Science & Engineering (CSE)",
    grade: "CGPA 3.43 / 4.00",
    location: "Mirpur, Dhaka",
  },
  {
    institution: "Government Graphic Arts Institute",
    shortName: "GGAI",
    degree: "Diploma in Engineering (Graphic Design & Software Technology)",
    grade: "CGPA 3.60 / 4.00",
    location: "Mohammadpur, Dhaka",
    highlight: "Foundation in UI/UX typography, grid systems, and software craft",
  },
];

export const ACHIEVEMENTS_DATA: AchievementEntry[] = [
  {
    title: "1st Place — Regional Business Innovation Challenge",
    context: "2023 · Algorithmic Software Engineering",
    description:
      "Ranked first among participating teams for designing an algorithmic software approach to controlling chemical reactions.",
    kind: "award",
  },
  {
    title: "BUBT Three Minute Thesis (3MT) Presenter",
    context: "Research & Security Presentation",
    description:
      "Presented FacePass, a facial authentication architecture engineered for secure web login and identity verification.",
    kind: "talk",
  },
];

export const CERTIFICATIONS_DATA: CertificationEntry[] = [
  {
    title: "Advance Your Node.js Skills",
    issuer: "LinkedIn Learning",
    credential:
      "https://www.linkedin.com/learning/certificates/14d3bc8e594d03be0f545c803408bf78a508c15b4f933b28371aa155178e7881",
  },
  {
    title: "Docker for Developers",
    issuer: "LinkedIn Learning",
    credential:
      "https://www.linkedin.com/learning/certificates/ec238d9f34f7446280a37ac3549da897cbe174bd6ab60b473d788c721ea8b685",
  },
  {
    title: "Building Generative AI Skills for Developers",
    issuer: "LinkedIn Learning",
    credential:
      "https://www.linkedin.com/learning/certificates/07ce910ef6882762b32c5768f5b4aad7143578f2aa26e36fa55db07295662ec8?trk=share_certificate",
  },
  {
    title: "AWS: Zero to Hero",
    issuer: "Train With Shubham",
    credential:
      "https://www.trainwithshubham.com/verify-certificate?serialno=Z9XFGDKG",
  },
  {
    title: "Mastering AI-Assisted Development",
    issuer: "LinkedIn Learning",
    credential:
      "https://www.linkedin.com/learning/certificates/19ca561dad9460869dc561d12b4f0efc2df0ccf558dce837987198d9aa0a0f51?trk=share_certificate",
  },
];
