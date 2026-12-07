export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: string;
  isCurrent?: boolean;
  tech: string[];
  responsibilities: string[];
  impact: { metric: string; label: string }[];
  challenges: { title: string; problem: string; solution: string }[];
  keyLearnings: string[];
}

export const EXPERIENCE_DATA: ExperienceEntry[] = [
  {
    id: "rajtech",
    role: "Software Engineer L1 → L2 (Promoted)",
    company: "RAJTECH BD",
    period: "January 2026 – Present",
    location: "Dhaka, Bangladesh",
    type: "Full-Time",
    isCurrent: true,
    tech: ["Python", "FastAPI", "PostgreSQL", "NestJS", "JWT", "RBAC", "Redis"],
    responsibilities: [
      "Promoted from Software Engineer L1 to L2 in recognition of technical contributions, ownership, and engineering leadership.",
      "Translate client requirements into scoped project roadmaps, delegate engineering tasks, and coordinate development workflows for timely delivery.",
      "Architected and developed 20+ backend modules using Python, FastAPI, and PostgreSQL, alongside NestJS services, with scalable APIs, database integrations, and secure JWT/RBAC authentication.",
      "Optimized 8+ services handling 200K+ daily requests, reducing p95 API latency by 79% (850ms to 180ms) through N+1 query elimination, composite indexing, and Redis caching.",
      "Partner with international clients, mentor L1 and intern developers on backend architecture, and lead core technical and security implementations.",
    ],
    impact: [
      { metric: "79%", label: "p95 Latency Cut (850→180ms)" },
      { metric: "200K+", label: "Daily Requests Handled" },
      { metric: "20+", label: "Backend Modules Built" },
      { metric: "8+", label: "Services Optimized" },
    ],
    challenges: [
      {
        title: "Reducing Latency Across High-Traffic Services",
        problem:
          "Eight or more services handled over 200,000 daily requests, with p95 API latency reaching 850ms.",
        solution:
          "Removed N+1 queries, added composite indexes, and introduced Redis caching, reducing p95 latency to 180ms.",
      },
      {
        title: "Secure, Scalable Backend Modules",
        problem:
          "Client requirements called for scalable APIs and secure authentication across backend modules and services.",
        solution:
          "Built Python/FastAPI and NestJS services with PostgreSQL integrations and JWT/RBAC security, while coordinating delivery through scoped roadmaps and delegated tasks.",
      },
    ],
    keyLearnings: [
      "Database performance tuning through composite PostgreSQL indexing, query profiling, and Redis caching.",
      "Planning delivery from client requirements and coordinating engineering workflows.",
      "Architecting scalable backend microservices with robust JWT and RBAC security models.",
    ],
  },
  {
    id: "devnest",
    role: "Full-Stack Web Developer (Contract)",
    company: "DEVNEST",
    period: "February 2025 – December 2025",
    location: "Remote (Karachi, Pakistan)",
    type: "Contract",
    tech: ["Django", "Django REST Framework", "Python", "PostgreSQL", "REST APIs"],
    responsibilities: [
      "Developed and shipped backend features, Django/DRF REST APIs, and e-commerce functionality for ToyGalaxy and Off-White contributions, supporting a production platform serving 2,500+ daily active users.",
      "Optimized Django ORM queries, database indexing, and request validation to remove performance bottlenecks and maintain stable API response times during peak traffic.",
    ],
    impact: [
      { metric: "2,500+", label: "DAUs Supported (ToyGalaxy)" },
      { metric: "Django", label: "Production Storefront APIs" },
      { metric: "DRF", label: "Query & Validation Tuning" },
    ],
    challenges: [
      {
        title: "Maintaining API Performance During Peak Traffic",
        problem:
          "Database query and request validation bottlenecks affected API response times during peak traffic.",
        solution:
          "Optimized Django ORM queries, database indexes, and request validation to keep API response times stable.",
      },
    ],
    keyLearnings: [
      "Production Django ORM query optimization and relational schema indexing.",
      "Developing backend features and REST APIs for production e-commerce platforms.",
    ],
  },
  {
    id: "techonfy",
    role: "Full-Stack Web Developer Intern",
    company: "TECHONFY IT",
    period: "April 2024 – September 2024",
    location: "Dhaka, Bangladesh",
    type: "Internship",
    tech: [
      "Python",
      "Django",
      "Django REST Framework",
      "TypeScript",
      "JavaScript",
      "Docker",
      "Linux VPS",
    ],
    responsibilities: [
      "Contributed to real-world web applications using Python, Django, and Django REST Framework, building experience in backend development and REST API integration.",
      "Assisted with backend features, database operations, debugging, API testing, and frontend integration using JavaScript and TypeScript.",
      "Deployed applications using Docker and Linux VPS, gaining experience with production environments and deployment workflows.",
    ],
    impact: [
      { metric: "Docker", label: "VPS Deployment" },
      { metric: "DRF", label: "REST API Integration" },
      { metric: "TypeScript", label: "Frontend Modules" },
    ],
    challenges: [
      {
        title: "Adopting Production Git-Based PR & Collaboration Workflows",
        problem:
          "Transitioning to enterprise codebases required adhering to strict PR conventions, automated checks, and multi-developer branching strategies.",
        solution:
          "Proactively engaged in code reviews, learned systematic debugging techniques from senior developers, and maintained clean commit histories across client deliveries.",
      },
    ],
    keyLearnings: [
      "Full-stack development lifecycle across Python, Django, DRF, TypeScript, and JavaScript.",
      "Git PR workflows, peer code reviews, and structured debugging within Agile sprint cycles.",
    ],
  },
];
