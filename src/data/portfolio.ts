export interface ExperienceItem {
  role: string;
  type: string;
  company: string;
  period: string;
  location: string;
  progression?: string;
  highlights: string[];
  technologies: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  metric: string;
  metricLabel: string;
  summary: string;
  details: string[];
  stack: string[];
}

export interface SkillGroup {
  id: string;
  label: string;
  description: string;
  items: string[];
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  period: string;
  score: string;
}

export interface CapabilityItem {
  title: string;
  description: string;
  tags: string[];
  icon: "layers" | "sparkles" | "server";
}

export const profile = {
  name: "Jay Kumar",
  initials: "JK",
  role: "Senior Software Engineer",
  specialization: "Frontend & AI Systems",
  headline: "Architecting scalable web platforms & real-time Agentic AI interfaces.",
  summary:
    "Senior Frontend & AI Software Engineer with 5+ years of progressive experience architecting scalable web applications, design systems, and real-time Agentic AI interfaces using Next.js, React, and TypeScript. Proven track record of cutting Largest Contentful Paint (LCP) by 50%, refactoring 70%+ of legacy enterprise UIs, and orchestrating production RAG and LangGraph workflows with sub-millisecond search. Recognized for cross-functional technical leadership—aligning product, design, and backend teams around shared API contracts and high-velocity delivery.",
  location: "Raipur, India",
  email: "jaykumar1999k@gmail.com",
  handle: "LinkedIn",
  profileUrl: "https://www.linkedin.com/in/dev-jaykumar/",
  availability: "Open to senior engineering roles & advisory",
  spokenLanguages: ["English", "Hindi"],
} as const;

export const metrics = [
  {
    value: "5+",
    label: "Years Experience",
    detail: "Design Analyst to Senior Engineer",
  },
  {
    value: "50%",
    label: "Faster LCP",
    detail: "Core Web Vitals optimization",
  },
  {
    value: "70%+",
    label: "Legacy UI Refactored",
    detail: "Enterprise Accubate overhaul",
  },
  {
    value: "<1ms",
    label: "Search Latency",
    detail: "Meilisearch & RAG pipelines",
  },
] as const;

export const capabilities: CapabilityItem[] = [
  {
    title: "Frontend Architecture & Design Systems",
    description:
      "Designing high-speed Next.js and React applications with resilient state management, strict TypeScript contracts, and measurable Core Web Vitals gains.",
    tags: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
    icon: "layers",
  },
  {
    title: "Agentic AI & RAG Workflows",
    description:
      "Orchestrating production LLM inference pipelines on AWS using LangChain and LangGraph, paired with real-time streaming interfaces and sub-millisecond search.",
    tags: ["LangChain", "LangGraph", "RAG", "Meilisearch"],
    icon: "sparkles",
  },
  {
    title: "Full-Stack B2B Delivery & Leadership",
    description:
      "Shipping end-to-end enterprise products from schema design to authentication, aligning product, design, and backend teams around shared API contracts.",
    tags: ["Node.js", "PostgreSQL", "AWS", "Technical Leadership"],
    icon: "server",
  },
];

export const experiences: ExperienceItem[] = [
  {
    role: "Senior Software Engineer",
    type: "Full-time",
    company: "Cunomial Technologies",
    period: "May 2022 – May 2026",
    location: "Remote · Raipur",
    progression: "Promoted from Design Analyst → Senior Software Engineer",
    highlights: [
      "Spearheaded enterprise-scale AI integration, search infrastructure, and full-stack web application development across core business platforms.",
      "Orchestrated production-ready agentic AWS workflows, optimizing LLM inference and architecting high-performance user interfaces.",
      "Overhauled more than 70% of the core Accubate web application infrastructure, drastically minimizing user-facing latency, enhancing frontend performance, and optimizing core funding workflows.",
      "Drove end-to-end full-stack development of enterprise B2B platforms, including Kataalyst (a comprehensive CSR management system) and Oblic (a targeted email marketing software utilizing NextAuth.js).",
      "Managed collaborative codebases using Git, Bitbucket, and Jira in an agile environment to align cross-functional engineering metrics with strict release timelines.",
    ],
    technologies: [
      "Next.js",
      "React.js",
      "Tailwind CSS",
      "TypeScript",
      "Node.js",
      "LangChain",
      "LangGraph",
      "AWS",
      "GCP",
      "Azure",
    ],
  },
  {
    role: "Data Analyst",
    type: "Full-time",
    company: "ANM Consultants",
    period: "Oct 2021 – Apr 2022",
    location: "On-site · Raipur",
    highlights: [
      "Led data analytics initiatives, cloud infrastructure management, and web application development to optimize the firm's digital ecosystem.",
      "Executed data-driven Search Engine Optimization (SEO) strategies that significantly increased organic search visibility and drove traffic growth by 18%.",
    ],
    technologies: ["GCP", "New Relic", "Azure", "SEO Analytics"],
  },
  {
    role: "Freelance Developer",
    type: "Freelancing",
    company: "Self Employed",
    period: "Jan 2018 - Sep 2021",
    location: "Remote",
    highlights: [
      "Developed custom websites for local businesses and organizations.",
      "Implemented SEO strategies to increase organic search visibility.",
    ],
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "WordPress"],

  }
];

export const projects: ProjectItem[] = [
  {
    id: "accubate",
    title: "Accubate Platform Overhaul",
    category: "Frontend Architecture",
    metric: "70%+",
    metricLabel: "UI refactored",
    summary:
      "Modernized the core web application infrastructure for an enterprise funding platform, eliminating bottlenecks across critical user journeys.",
    details: [
      "Refactored legacy React codebases to modular, type-safe architectures",
      "Drastically reduced user-facing latency and cut LCP by up to 50%",
      "Streamlined core funding and evaluation workflows for enterprise users",
    ],
    stack: ["Next.js", "React.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "agentic-ai",
    title: "Agentic AI & Search Infrastructure",
    category: "AI Systems",
    metric: "<1ms",
    metricLabel: "search latency",
    summary:
      "Production-grade RAG and LangGraph orchestration on AWS paired with real-time AI interfaces and ultra-fast Meilisearch indexing.",
    details: [
      "Orchestrated multi-step agentic workflows optimizing LLM inference",
      "Built responsive, streaming interfaces for complex AI operations",
      "Integrated sub-millisecond search across enterprise knowledge bases",
    ],
    stack: ["LangChain", "LangGraph", "AWS", "Meilisearch", "TypeScript"],
  },
  {
    id: "kataalyst",
    title: "Kataalyst",
    category: "Enterprise B2B SaaS",
    metric: "E2E",
    metricLabel: "full-stack build",
    summary:
      "A comprehensive Corporate Social Responsibility (CSR) management platform built end-to-end for enterprise tracking and impact reporting.",
    details: [
      "Owned frontend architecture, backend APIs, and relational data modeling",
      "Aligned product, design, and engineering around shared API contracts",
      "Delivered role-based workflows supporting high-velocity agile releases",
    ],
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL", "Tailwind CSS"],
  },
  {
    id: "oblic",
    title: "Oblic",
    category: "Marketing Automation",
    metric: "B2B",
    metricLabel: "targeted outreach",
    summary:
      "Targeted email marketing software engineered for campaign orchestration, secure session management, and clean operator workflows.",
    details: [
      "Implemented secure authentication and session flows with NextAuth.js",
      "Built intuitive campaign creation and audience targeting interfaces",
      "Engineered scalable state management and schema validation",
    ],
    stack: ["Next.js", "NextAuth.js", "TypeScript", "Zod", "Zustand"],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    id: "frameworks",
    label: "Frameworks & AI",
    description: "Modern web UI, state, validation, search & agentic orchestration",
    items: [
      "Next.js",
      "React.js",
      "Tailwind CSS",
      "LangChain",
      "LangGraph",
      "Meilisearch",
      "Zod",
      "Zustand",
      "NextAuth.js",
      "Node.js",
    ],
  },
  {
    id: "languages",
    label: "Programming",
    description: "Primary languages across frontend, backend & AI tooling",
    items: ["TypeScript", "JavaScript", "Java", "Python"],
  },
  {
    id: "cloud",
    label: "Cloud & Tools",
    description: "Infrastructure, observability, containers & agile collaboration",
    items: ["AWS", "Azure", "GCP", "Docker", "New Relic", "Git", "Bitbucket", "Jira"],
  },
  {
    id: "databases",
    label: "Databases",
    description: "Relational data modeling and managed cloud database systems",
    items: ["PostgreSQL", "MySQL", "Amazon RDS"],
  },
  {
    id: "leadership",
    label: "Leadership",
    description: "How I collaborate with product, design & engineering teams",
    items: [
      "Cross-Functional Collaboration",
      "Technical Leadership",
      "Ownership & Execution",
      "API Contract Design",
      "Agile Delivery",
    ],
  },
];

export const education: EducationItem[] = [
  {
    institution: "International Institute of Information Technology (IIIT)",
    location: "Naya Raipur, CG",
    degree: "B.Tech",
    period: "2021",
    score: "CGPA: 8.17",
  },
  {
    institution: "Nalanda Academy",
    location: "Kota, RJ",
    degree: "Class XII",
    period: "2017",
    score: "Score: 91.2%",
  },
  {
    institution: "Holy Hearts Educational Academy",
    location: "Raipur, CG",
    degree: "Class X",
    period: "2015",
    score: "Score: 89.5%",
  },
];
