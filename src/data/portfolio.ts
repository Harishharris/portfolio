export interface MetricBadge {
  label: string;
  value: string;
}

export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  highlights: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  description: string;
  highlights?: string[];
  metrics: MetricBadge[];
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  featured: boolean;
}

export const siteConfig = {
  name: "Harish Dhunaka",
  status: "Available for software engineering roles",
  location: "India",
  lastUpdated: "Last updated 2026",
  email: "harish.16634@gmail.com",
  githubUrl: "https://github.com/Harishharris",
  heroHeadline: ["Software Engineer", "Backend Systems"],
  heroSummary:
    "Associate Software Engineer building strongly consistent backend services, enterprise device-management pipelines, and developer tools with Java, Go, C#, and TypeScript. Focused on clean APIs, platform security, and measurable performance.",
  primaryStack: "Java, Go, C#",
  focus: "Backend and distributed systems",
  education: {
    institution: "Vignan's Lara Institute of Technology & Science, Guntur",
    degree: "B.Tech in Computer Science & Engineering (May 2025) · CGPA: 8.88",
  },
};

export const experiences: ExperienceItem[] = [
  {
    company: "SOTI",
    role: "Associate Software Engineer",
    period: "2025-08 :: PRESENT",
    highlights: [
      "Designed and delivered SOTI ONE Apps Visibility end-to-end with a snapshot ingestion pipeline and extensible per-app processor framework across 25M+ managed devices.",
      "Architected a secure Key Storage Service isolating Master Keys with strongly consistent transactional APIs across cloud and air-gapped deployments, plus a CLI disaster recovery workflow.",
      "Designed and deployed 7+ secure RESTful APIs across Java (Spring Boot, Kafka) and C# (ASP.NET Core, MS SQL Server) following SOLID principles.",
      "Enhanced core SOTI MobiControl policies with multi-criteria device-type filtering, reducing client operational effort by nearly 60%.",
      "Modernized the legacy Token Generation Service for security and reliability while maintaining 95%+ test coverage through TDD, unit, and integration testing.",
      "Improved the Devices, Apps, and Updates Dashboard using Angular and RxJS for managing large-scale enterprise device fleets.",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    slug: "keenbase",
    title: "KeenBase",
    description:
      "A self-hostable backend platform packaged in a single Go binary with zero external dependencies, providing dynamic schemas, auth, pluggable file storage, rate limiting, and background job scheduling.",
    highlights: [
      "Architected a self-hostable backend platform in a single Go binary with zero external dependencies, exposing REST APIs for dynamic data management, auth, file storage, and rate limiting.",
      "Designed a runtime schema engine that parses collection definitions and generates SQLite DDL on the fly, supporting auth and view collection types with field-level validation.",
      "Engineered a pluggable file storage system supporting local disk and S3 backends with multipart upload, on-demand thumbnail generation with caching, and field-level access.",
      "Built an in-process job scheduler with managed APIs that runs custom jobs at configured intervals as goroutines with clean lifecycle management.",
    ],
    metrics: [
      { label: "RUNTIME", value: "GO BINARY" },
      { label: "STORAGE", value: "S3 + SQLITE" },
    ],
    tags: ["GO", "SQLITE", "REDIS", "S3", "CRON", "REST API"],
    githubUrl: "https://github.com/Harishharris/keenbase",
    featured: true,
  },
  {
    slug: "opentui",
    title: "OpenTUI",
    description:
      "A terminal-based GenAI CLI application built with Ink and TypeScript to interact with multiple LLM providers including GPT and Claude through a unified interface with tool calling and checkpoints.",
    highlights: [
      "Built a terminal-based GenAI application to interact with multiple LLM providers including GPT and Claude through a unified interface.",
      "Implemented an extensible tool-calling architecture supporting structured function execution, streaming responses, and plugin-based extensions for LLM workflows.",
      "Added checkpoints and context-reverting features to step back through conversation history while preserving model state.",
      "Engineered concurrency-safe request handling, optimized streaming, and a component-driven terminal UI with Ink (React-based TUI).",
    ],
    metrics: [
      { label: "UI", value: "INK / REACT TUI" },
      { label: "MODE", value: "MULTI-LLM" },
    ],
    tags: ["TYPESCRIPT", "REACT", "INK", "TUI", "GENAI"],
    githubUrl: "https://github.com/Harishharris/opencode",
    featured: true,
  },
];

export const skills = {
  languages: ["Java", "Go", "C#", "TypeScript"],
  backendCloud: [
    "Spring Boot",
    "ASP.NET Core",
    "Docker & K8s",
    "AWS",
    "PostgreSQL",
    "Kafka & Redis",
  ],
  engineeringFocus: [
    "REST APIs",
    "Microservices",
    "TDD & Testing",
    "Angular / React",
    "System Design",
    "GenAI Tooling",
  ],
};
