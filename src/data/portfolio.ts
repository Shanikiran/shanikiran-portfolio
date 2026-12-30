export interface Metric {
  value: string;
  label: string;
  detail: string;
}

export interface PipelineTab {
  id: string;
  label: string;
  tag: string;
  title: string;
  subtitle: string;
  stages: { name: string; role: string }[];
  metrics: { label: string; value: string }[];
  stack: string[];
}

export interface SubRole {
  company: string;
  period: string;
  project: string;
  location: string;
  highlights: string[];
  stack: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  subtitle?: string;
  period: string;
  location: string;
  current?: boolean;
  summaryNote?: string;
  highlights?: string[];
  stack?: string[];
  subRoles?: SubRole[];
}

export type ProjectCategory = "AI & Personal" | "Enterprise Systems";

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  period: string;
  context: string;
  impactBadge: string;
  description: string;
  highlights: string[];
  architecture?: string[];
  stack: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  skills: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  year: string;
}

export const portfolio = {
  profile: {
    name: "Shanikiran Nimbalkar",
    initials: "SN.",
    title: "Java Full Stack Developer",
    tagline: "Spring Boot · Angular · React · Microservices",
    location: "Pune, Maharashtra, India",
    availability: "Deployed at NIC, Pune · Open to connect",
    experienceYears: "4+",
    email: "shanikirannimbalkar@gmail.com",
    phone: "+91 7507439761",
    linkedin: "https://www.linkedin.com/in/shanikiran-g-nimbalkar-230937225",
    github: "https://github.com/Shanikiran",
    /**
     * To enable a Resume Download button across the portfolio,
     * place your PDF at `public/resume.pdf` and set this to `"/resume.pdf"`.
     */
    resumeUrl: "",
    heroSummary:
      "I engineer scalable enterprise platforms with Java 8/17, Spring Boot, Angular, React, and Kafka CDC pipelines—delivering zero-downtime cloud migrations, compliant fintech payments, and AI-assisted workflows.",
    aboutParagraphs: [
      "I'm a full-stack software developer based in Pune with 4 years of experience designing, shipping, and hardening mission-critical enterprise and civic-scale platforms. My work spans Java/Spring Boot microservices, event-driven data pipelines with Kafka and Debezium, and responsive Angular and React interfaces.",
      "Across government infrastructure at the National Informatics Centre (NIC) and financial platforms at The Techlead Group, I've focused on measurable reliability—slashing search times across multi-terabyte databases, achieving PCI DSS compliance with 3DS2 flows, and executing zero-downtime migrations from Java 8 to 17 and across cloud providers.",
      "I also embrace modern AI-assisted development daily—using Claude, ChatGPT, GitHub Copilot, Cursor, and Codex for rapid prototyping, automated test coverage, and thoughtful code reviews—while building personal AI products with React and RAG.",
    ],
  },

  metrics: [
    {
      value: "~80%",
      label: "Faster Search",
      detail: "6 TB PostgreSQL · 12 Cr+ records",
    },
    {
      value: "50K+",
      label: "Citizen Registrations",
      detail: "First 10 days after launch",
    },
    {
      value: "99.9%",
      label: "Platform Uptime",
      detail: "10,000+ concurrent users",
    },
    {
      value: "0",
      label: "Downtime & Data Loss",
      detail: "Cloud & Java 8 → 17 migrations",
    },
  ] satisfies Metric[],

  pipelines: [
    {
      id: "cdc",
      label: "eFerfar CDC",
      tag: "Data Pipeline",
      title: "Real-Time Land Record Search",
      subtitle: "6 TB PostgreSQL · 12 Crore+ Records",
      stages: [
        { name: "PostgreSQL", role: "WAL Stream" },
        { name: "Debezium", role: "CDC Capture" },
        { name: "Kafka Connect", role: "Async Bus" },
        { name: "Elasticsearch", role: "Indexed Search" },
      ],
      metrics: [
        { label: "Latency", value: "2–3m → 30–40s" },
        { label: "Speedup", value: "~80% faster" },
      ],
      stack: ["Debezium", "Kafka Connect", "Elasticsearch", "PostgreSQL"],
    },
    {
      id: "fintech",
      label: "KRegistry",
      tag: "Fintech Core",
      title: "Compliant Payments & Identity",
      subtitle: "PCI DSS · 3DS2 · PKI Signing",
      stages: [
        { name: "Client App", role: "OAuth2 / MFA" },
        { name: "Spring Gateway", role: "JWT + Rate Limit" },
        { name: "PowerTranz", role: "3DS2 Payments" },
        { name: "Kafka Workers", role: "Docs & PKI Sign" },
      ],
      metrics: [
        { label: "Payment Failures", value: "-35%" },
        { label: "Monthly Users", value: "40,000+" },
      ],
      stack: ["Spring Security", "Redis", "Kafka", "Docker", "Kubernetes"],
    },
    {
      id: "grievance",
      label: "Grievance App",
      tag: "Civic Scale",
      title: "End-to-End Citizen Portal",
      subtitle: "Spring Boot Microservices · Azure",
      stages: [
        { name: "React UI", role: "Citizen Intake" },
        { name: "Microservices", role: "Java / Spring" },
        { name: "Azure DevOps", role: "CI/CD Pipeline" },
        { name: "App Service", role: "Production" },
      ],
      metrics: [
        { label: "10-Day Launch", value: "50,000+ filings" },
        { label: "Cloud Cutover", value: "2 days · 0 loss" },
      ],
      stack: ["Java 17", "Spring Boot", "React", "Azure DevOps"],
    },
  ] satisfies PipelineTab[],

  capabilities: [
    {
      title: "Distributed Backend & CDC",
      description:
        "High-throughput Java 8/17 and Spring Boot microservices paired with Apache Kafka, Kafka Connect, Debezium CDC, Redis caching, and Elasticsearch indexing.",
      highlights: ["Spring Boot & JPA", "Kafka & Debezium", "PostgreSQL & SQL Server"],
    },
    {
      title: "Security, Fintech & Compliance",
      description:
        "Hardened payment and identity flows built with 3DS2, PCI DSS, KYC/AML screening, OAuth2, JWT, MFA, AES-256 encryption, and PKI digital signatures.",
      highlights: ["OAuth2 / JWT / MFA", "3DS2 & PCI DSS", "PKI Certificates"],
    },
    {
      title: "Full-Stack & Cloud Delivery",
      description:
        "Polished Angular and React frontends delivered via containerized Docker and Kubernetes deployments with Helm, GitHub Actions, GitLab CI/CD, and Azure DevOps.",
      highlights: ["Angular & React", "Docker, K8s & Helm", "Multi-Cloud CI/CD"],
    },
  ],

  experiences: [
    {
      id: "nic",
      role: "Software Developer",
      organization: "NIC (via Vidya Online Services Pvt Ltd)",
      subtitle: "Deployed to National Informatics Centre, Pune",
      period: "Jul 2026 – Present",
      location: "Pune, Maharashtra",
      current: true,
      highlights: [
        "Cut eFerfar search time by ~80% (2–3 min down to 30–40 sec) across 6 TB PostgreSQL and 12 crore+ land records by building a Debezium, Kafka Connect, and Elasticsearch CDC pipeline (chosen over Logstash).",
        "Drove 50,000+ citizen grievance registrations in the first 10 days of launch by building the Grievance Management application end to end with Java Spring Boot microservices, React, Azure App Service, and Azure DevOps CI/CD.",
        "Designed the Panand Rasta architecture, Java Spring Boot microservices, and database schema, delivered through GitLab CI/CD to Kubernetes with Helm.",
        "Led a production cloud migration from Azure to ESDS Cloud with zero downtime and zero data loss in two days.",
        "Use AI agents (GitHub Copilot, Claude, ChatGPT, Codex) daily for code generation, unit tests, and code reviews.",
        "Proposed and led the migration of unversioned codebases to self-hosted Gitea on NIC servers for security and privacy—setting up Gitea, guiding teams, and migrating most of the codebase.",
      ],
      stack: [
        "Java 17",
        "Spring Boot",
        "React",
        "Debezium",
        "Kafka Connect",
        "Elasticsearch",
        "PostgreSQL",
        "Kubernetes",
        "Helm",
        "Azure DevOps",
        "GitLab CI/CD",
        "Gitea",
      ],
    },
    {
      id: "techlead-group",
      role: "Software Developer",
      organization: "The Techlead Group",
      subtitle:
        "Continuous full-stack tenure across sister companies — Techlead Software Engineering, Montezuma Pvt. Ltd., and Versatalia Labs",
      period: "Nov 2022 – Jun 2026",
      location: "Pune, Maharashtra",
      summaryNote:
        "Same management, office, and project continuity throughout; only the payroll entity changed. Listed separately below exactly as on payroll.",
      subRoles: [
        {
          company: "Techlead Software Engineering Pvt Ltd",
          period: "Nov 2025 – Jun 2026",
          project: "KRegistry — Financial Services Platform",
          location: "Pune, Maharashtra",
          highlights: [
            "Reduced payment failures by 35% and achieved PCI DSS compliance by integrating the PowerTranz payment gateway with 3DS2 flows.",
            "Sustained 99.9% uptime for 10,000+ concurrent users using Spring Security, OAuth2, JWT, MFA, AES-256 encryption, Redis caching, and KYC/AML screening via the World Check API.",
            "Upgraded a live Spring Boot platform from Java 8 to Java 17 with zero downtime, removing 23 deprecated dependencies.",
            "Decoupled document generation with Kafka-based event processing so creation, verification, and downstream workflows scale independently.",
            "Delivered zero-downtime rolling deployments for 40,000+ monthly users with Docker, Kubernetes, and Jenkins CI/CD.",
            "Modernized a PKI digital signing utility and certificate validation for legally compliant e-signatures across all citizen modules; managed SQL Server databases with SSMS.",
          ],
          stack: [
            "Java 17",
            "Spring Boot",
            "Spring Security",
            "OAuth2",
            "JWT",
            "Kafka",
            "Redis",
            "SQL Server",
            "Docker",
            "Kubernetes",
            "Jenkins",
            "PKI",
          ],
        },
        {
          company: "Montezuma Pvt. Ltd.",
          period: "Apr 2024 – Oct 2025",
          project: "Forms Management System & Attendance System",
          location: "Pune, Maharashtra",
          highlights: [
            "Shortened approval time by 25% and passed a formal security audit with zero findings by architecting a real-time Forms Management System on REST APIs with Kafka document generation.",
            "Trimmed manual release effort by 70% by automating build, test, and deploy pipelines with GitHub Actions CI/CD.",
            "Cut environment defects by 60% by standardizing Docker and Kubernetes deployments with Helm, Ingress, and autoscaling.",
            "Lifted ingestion throughput by 40% for 500+ employees by rebuilding a legacy attendance pipeline as a multithreaded backend with real-time socket communication.",
            "Managed and optimized MySQL databases.",
          ],
          stack: [
            "Java",
            "Spring Boot",
            "REST APIs",
            "Kafka",
            "Multithreading",
            "Sockets",
            "MySQL",
            "GitHub Actions",
            "Docker",
            "Kubernetes",
            "Helm",
          ],
        },
        {
          company: "Versatalia Labs",
          period: "Nov 2022 – Mar 2024",
          project: "Bhumi Abhilekh, LARS & PingoCard",
          location: "Pune, Maharashtra",
          highlights: [
            "Automated 70% of manual workflows and processed 150,000+ applications in 2 months by developing the Bhumi Abhilekh Public Data Entry System with Entity Framework Core and PostgreSQL.",
            "Shortened onboarding time by 30% and lifted engagement by 20% by building PingoCard microservices and its Angular frontend with end-to-end REST API integration.",
            "Boosted data retrieval speed by 40% by migrating the LARS Audit Reporting System from a monolith to a resilient service.",
            "Lowered integration bugs by 45% by containerizing three platforms with Docker.",
          ],
          stack: [
            "Angular",
            "TypeScript",
            "Microservices",
            "C#",
            ".NET Core",
            "EF Core",
            "PostgreSQL",
            "Docker",
          ],
        },
      ],
    },
  ] satisfies ExperienceItem[],

  projects: [
    {
      id: "hireos",
      title: "HireOS",
      tagline: "AI-powered job hunting command center",
      category: "AI & Personal",
      period: "Personal Project",
      context: "React · AI Workflows",
      impactBadge: "AI Web App",
      description:
        "An AI-powered job hunting web application built with React that streamlines the entire application pipeline—from resume tailoring to outreach and interview preparation.",
      highlights: [
        "Dynamic resume tailoring matched directly against target job descriptions.",
        "Guided email outreach workflows designed to improve response quality and speed.",
        "Interview intelligence workspace to organize prep notes, role briefs, and talking points.",
      ],
      architecture: [
        "React SPA",
        "Prompt Orchestration",
        "Resume Tailoring Engine",
        "Outreach & Prep Modules",
      ],
      stack: ["React", "TypeScript", "AI APIs", "Tailwind CSS"],
      githubUrl: "https://github.com/Shanikiran",
    },
    {
      id: "govsearch-rag",
      title: "GovSearch RAG",
      tagline: "Retrieval-augmented search for public records & policy",
      category: "AI & Personal",
      period: "Personal Project",
      context: "AI Engineering · RAG",
      impactBadge: "RAG System",
      description:
        "An AI engineering portfolio project applying retrieval-augmented generation (RAG) to make dense government documentation and civic information accurately searchable and grounded.",
      highlights: [
        "Grounded answers over structured and unstructured government information using retrieval-augmented generation.",
        "Focused on precision and verifiability—inspired by real civic search challenges faced at NIC.",
        "Designed for fast semantic querying over policy documents and citizen guidance.",
      ],
      architecture: [
        "Document Ingestion",
        "Embeddings & Indexing",
        "Retriever",
        "Grounded Generation",
      ],
      stack: ["RAG", "Embeddings", "Vector Search", "LLMs", "REST APIs"],
      githubUrl: "https://github.com/Shanikiran",
    },
    {
      id: "smartform-ai",
      title: "SmartForm AI",
      tagline: "Intelligent AI-assisted form workflows",
      category: "AI & Personal",
      period: "Personal Project",
      context: "AI Engineering · UX",
      impactBadge: "AI Utility",
      description:
        "An AI-assisted form application exploring how intelligent field assistance, validation, and structured drafting can remove friction from complex data-entry workflows.",
      highlights: [
        "AI-assisted completion and guidance to reduce manual errors in multi-step forms.",
        "Informed by enterprise forms automation experience serving thousands of real users.",
        "Clean structured output ready for downstream APIs and document generation.",
      ],
      architecture: [
        "Guided Form UI",
        "AI Assist Layer",
        "Schema Validation",
        "Structured Payload",
      ],
      stack: ["React", "TypeScript", "AI APIs", "Form Validation"],
      githubUrl: "https://github.com/Shanikiran",
    },
    {
      id: "eferfar-cdc",
      title: "eFerfar CDC Search Pipeline",
      tagline: "Sub-minute search across 6 TB PostgreSQL & 12 Cr+ land records",
      category: "Enterprise Systems",
      period: "2026",
      context: "NIC, Pune",
      impactBadge: "~80% faster",
      description:
        "Designed and implemented a Change Data Capture pipeline replacing slow database queries with near-real-time Elasticsearch indexing across massive civic land-record tables.",
      highlights: [
        "Cut query times from 2–3 minutes down to 30–40 seconds (~80% reduction).",
        "Evaluated and selected Debezium + Kafka Connect over Logstash for resilient CDC streaming.",
        "Processed changes reliably across a 6 TB PostgreSQL database housing 12 crore+ records.",
      ],
      architecture: ["PostgreSQL (6 TB)", "Debezium CDC", "Kafka Connect", "Elasticsearch"],
      stack: ["PostgreSQL", "Debezium", "Kafka Connect", "Elasticsearch"],
    },
    {
      id: "kregistry",
      title: "KRegistry Fintech Platform",
      tagline: "PCI DSS compliant payments, KYC/AML & PKI e-signing",
      category: "Enterprise Systems",
      period: "2025 – 2026",
      context: "Techlead Software Engineering",
      impactBadge: "-35% payment failures",
      description:
        "Core financial services platform serving 40,000+ monthly users with hardened 3DS2 payment flows, real-time identity screening, event-driven documents, and zero-downtime releases.",
      highlights: [
        "Integrated PowerTranz with 3DS2 flows, cutting payment failures by 35% and achieving PCI DSS compliance.",
        "Sustained 99.9% uptime for 10,000+ concurrent users with OAuth2, JWT, MFA, AES-256, Redis, and World Check KYC/AML.",
        "Upgraded production Spring Boot from Java 8 to Java 17 with zero downtime, removing 23 deprecated dependencies.",
        "Modernized PKI digital signing and decoupled document generation onto Kafka workers.",
      ],
      architecture: [
        "Spring Security / OAuth2",
        "PowerTranz 3DS2",
        "Redis + World Check",
        "Kafka + PKI Utility",
      ],
      stack: [
        "Java 17",
        "Spring Boot",
        "Spring Security",
        "Kafka",
        "Redis",
        "SQL Server",
        "Docker",
        "Kubernetes",
      ],
    },
    {
      id: "grievance-portal",
      title: "Citizen Grievance Management",
      tagline: "End-to-end civic platform handling 50K+ filings in 10 days",
      category: "Enterprise Systems",
      period: "2026",
      context: "NIC, Pune",
      impactBadge: "50K+ in 10 days",
      description:
        "Built and launched an end-to-end citizen grievance management application on Java Spring Boot microservices and React, later migrated seamlessly from Azure to ESDS Cloud.",
      highlights: [
        "Handled 50,000+ citizen grievance registrations in the first 10 days after launch.",
        "Automated delivery using Azure DevOps CI/CD to Azure App Service.",
        "Executed production migration from Azure to ESDS Cloud in 2 days with zero downtime and zero data loss.",
      ],
      architecture: [
        "React Citizen Portal",
        "Spring Boot Microservices",
        "Azure DevOps CI/CD",
        "ESDS Cloud Production",
      ],
      stack: ["Java", "Spring Boot", "React", "Azure App Service", "Azure DevOps"],
    },
    {
      id: "forms-attendance",
      title: "Forms & Attendance Systems",
      tagline: "Audit-clean workflow automation & multithreaded ingestion",
      category: "Enterprise Systems",
      period: "2024 – 2025",
      context: "Montezuma Pvt. Ltd.",
      impactBadge: "0 audit findings",
      description:
        "Two high-reliability enterprise systems combining real-time REST + Kafka document workflows, standardized Kubernetes deployments, and a multithreaded socket ingestion engine.",
      highlights: [
        "Shortened approval times by 25% and passed formal security audit with zero findings.",
        "Cut manual release effort by 70% with GitHub Actions and environment defects by 60% via Helm & autoscaling.",
        "Boosted attendance ingestion throughput by 40% for 500+ employees using multithreaded socket I/O.",
      ],
      architecture: [
        "REST APIs + Kafka",
        "Multithreaded Sockets",
        "GitHub Actions CI/CD",
        "K8s + Helm + Autoscaling",
      ],
      stack: ["Java", "Spring Boot", "Kafka", "MySQL", "GitHub Actions", "Kubernetes", "Helm"],
    },
  ] satisfies ProjectItem[],

  skillGroups: [
    {
      id: "backend",
      title: "Backend",
      description: "Enterprise services & concurrency",
      skills: [
        "Java 8/17",
        "Spring Boot",
        "Spring MVC",
        "Spring Security",
        "Hibernate / JPA",
        "Maven",
        "RESTful APIs",
        "Microservices",
        "Multithreading",
      ],
    },
    {
      id: "frontend",
      title: "Frontend",
      description: "Modern typed web interfaces",
      skills: [
        "Angular",
        "React.js",
        "TypeScript",
        "JavaScript",
        "RxJS",
        "NgRx",
        "Angular Material",
        "Reactive Forms",
        "HTML5",
        "CSS3",
      ],
    },
    {
      id: "messaging",
      title: "Messaging & CDC",
      description: "Event-driven & streaming pipelines",
      skills: ["Apache Kafka", "Kafka Connect", "Debezium (CDC)"],
    },
    {
      id: "security",
      title: "Security & Compliance",
      description: "Fintech & civic hardening",
      skills: [
        "OAuth2",
        "JWT",
        "MFA",
        "AES-256 Encryption",
        "PKI Certificates",
        "3DS2",
        "PCI DSS",
        "KYC / AML",
      ],
    },
    {
      id: "cloud",
      title: "Cloud & DevOps",
      description: "Containers, orchestration & CI/CD",
      skills: [
        "Docker",
        "Kubernetes",
        "Helm",
        "Azure App Service",
        "Azure Blob Storage",
        "GitHub Actions",
        "GitLab CI/CD",
        "Azure DevOps",
        "Jenkins",
        "Git",
        "Gitea",
      ],
    },
    {
      id: "data",
      title: "Databases & Search",
      description: "Relational tuning & indexing",
      skills: [
        "PostgreSQL",
        "MySQL",
        "MS SQL Server",
        "Query Optimization",
        "Redis",
        "Elasticsearch",
        "Logstash",
      ],
    },
    {
      id: "ai",
      title: "AI Engineering & Tools",
      description: "Daily AI-assisted delivery & RAG",
      skills: [
        "Claude",
        "ChatGPT",
        "GitHub Copilot",
        "Cursor",
        "Codex",
        "RAG",
      ],
    },
    {
      id: "testing",
      title: "Testing & Ecosystem",
      description: "Quality & cross-stack experience",
      skills: [
        "JUnit",
        "Unit Testing",
        "Integration Testing",
        "xUnit",
        "NUnit",
        "Postman",
        "Code Review",
        "C#",
        ".NET Core",
        "ASP.NET Core",
        "Agile / Scrum",
      ],
    },
  ] satisfies SkillGroup[],

  education: [
    {
      degree: "Master of Computer Applications (MCA)",
      institution: "Yashoda Technical Campus",
      location: "Satara, Maharashtra",
      period: "2023 – 2025",
    },
    {
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "Mudhoji College",
      location: "Phaltan, Maharashtra",
      period: "2019 – 2022",
    },
  ] satisfies EducationItem[],

  certifications: [
    {
      title: "Advanced Software Engineering — Job Simulation",
      issuer: "Forage (Walmart USA)",
      year: "2024",
    },
    {
      title: "Java Certification Course",
      issuer: "Simplilearn",
      year: "2022",
    },
    {
      title: "SQL and Relational Databases",
      issuer: "Cognitive Class",
      year: "2022",
    },
  ] satisfies CertificationItem[],
};
