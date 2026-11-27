import type { ProjectItem } from '@/types/portfolio';

/**
 * PROJECTS DATA (EDITABLE TEMPLATES)
 * ---------------------------------------------------------------------------
 * These are clearly marked starter placeholders spanning your target domains.
 * Replace each project's title, descriptions, techStack, screenshots, GitHub URL,
 * and Live Demo URL as you build and ship your real repositories.
 */
export const projectsList: ProjectItem[] = [
  {
    slug: 'ai-knowledge-assistant-rag',
    title: 'DocuMind — RAG Knowledge Assistant',
    category: 'Generative AI',
    shortDescription:
      'Template showcase for a Retrieval-Augmented Generation assistant that answers questions grounded in uploaded PDFs and technical notes.',
    overview:
      'Starter project template demonstrating how a Python + LLM + Vector Search pipeline can index study notes or technical documentation and return cited answers.',
    problemStatement:
      'Students and developers often spend significant time searching across scattered PDFs, lecture notes, and documentation without quick contextual synthesis.',
    solution:
      'Combine document chunking, semantic embeddings, and prompt-grounded LLM responses with source citations inside a clean React interface.',
    techStack: ['Python', 'LLMs', 'RAG', 'React', 'TypeScript', 'Tailwind CSS'],
    keyFeatures: [
      'Document ingestion pipeline with chunking & metadata tagging',
      'Semantic similarity search with source snippet citations',
      'Clean conversational interface with prompt history',
      'Configurable model backend without exposing client secrets',
    ],
    screenshots: [
      {
        title: 'Query & Citation Workspace',
        caption: 'Editable architecture preview — replace with actual app screenshot.',
        accent: 'lime',
      },
      {
        title: 'Document Indexing Pipeline',
        caption: 'Chunking, embedding generation, and retrieval flow preview.',
        accent: 'cyan',
      },
    ],
    githubUrl: 'https://github.com/',
    liveUrl: '',
    featured: true,
    accent: 'lime',
    isPlaceholder: true,
  },
  {
    slug: 'ml-predictive-analytics-lab',
    title: 'PulseML — Classification & Metrics Workbench',
    category: 'AI / ML',
    shortDescription:
      'Template showcase for an end-to-end supervised Machine Learning workflow with clean preprocessing, model evaluation, and interactive inference.',
    overview:
      'Starter project template designed for showcasing tabular or NLP Machine Learning experiments, data cleaning steps, and reproducible evaluation.',
    problemStatement:
      'Moving from exploratory Jupyter notebooks to an interactive, inspectable demo makes ML work much easier for recruiters and teammates to evaluate.',
    solution:
      'Package feature preprocessing, model training scripts, and an inference API alongside a lightweight web dashboard.',
    techStack: ['Python', 'Machine Learning', 'NLP', 'REST APIs', 'React'],
    keyFeatures: [
      'Reproducible training & preprocessing pipeline',
      'Clear feature importance and evaluation breakdown',
      'Interactive prediction form for live testing',
      'Structured JSON API response schema',
    ],
    screenshots: [
      {
        title: 'Inference Playground',
        caption: 'Replace with screenshot of your trained ML model dashboard.',
        accent: 'purple',
      },
    ],
    githubUrl: 'https://github.com/',
    liveUrl: '',
    featured: true,
    accent: 'purple',
    isPlaceholder: true,
  },
  {
    slug: 'fullstack-developer-workspace',
    title: 'DevTrack — Full-Stack Task & Study Hub',
    category: 'Web Development',
    shortDescription:
      'Template showcase for a modern full-stack web application built with React, TypeScript, Node.js, Express, and SQL.',
    overview:
      'Starter full-stack web engineering template highlighting REST API design, modular TypeScript components, and responsive dark-mode UI.',
    problemStatement:
      'Tracking coding goals, coursework deadlines, and project milestones across multiple tools creates friction for engineering students.',
    solution:
      'Build a unified, keyboard-friendly web app with structured REST endpoints, form validation, and fast client-side filtering.',
    techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'SQL', 'Tailwind CSS'],
    keyFeatures: [
      'Modular RESTful API architecture with input validation',
      'Responsive Bento-style dashboard for desktop and mobile',
      'Accessible keyboard navigation and clean empty states',
      'Ready for database persistence and authentication',
    ],
    screenshots: [
      {
        title: 'Bento Task Dashboard',
        caption: 'Replace with a screenshot of your full-stack web project.',
        accent: 'cyan',
      },
    ],
    githubUrl: 'https://github.com/',
    liveUrl: '',
    featured: true,
    accent: 'cyan',
    isPlaceholder: true,
  },
  {
    slug: 'web-security-header-auditor',
    title: 'ShieldCheck — Web Security Header & Posture Scanner',
    category: 'Cybersecurity',
    shortDescription:
      'Template showcase for a defensive security utility that inspects HTTP security headers, TLS posture, and common misconfigurations.',
    overview:
      'Starter cybersecurity project template focused on defensive awareness, OWASP best practices, and automated posture reporting.',
    problemStatement:
      'Many beginner web deployments ship without essential HTTP security headers such as CSP, HSTS, or X-Frame-Options.',
    solution:
      'Provide a read-only diagnostic tool that checks response headers against security checklists and explains actionable remediation steps.',
    techStack: ['Python', 'Cybersecurity', 'Web Security', 'REST APIs', 'Linux'],
    keyFeatures: [
      'Checks CSP, HSTS, Referrer-Policy, and Permissions-Policy headers',
      'Human-readable remediation guidance for developers',
      'Exportable checklist summary',
    ],
    screenshots: [
      {
        title: 'Security Posture Report',
        caption: 'Replace with screenshot of your security audit tool output.',
        accent: 'purple',
      },
    ],
    githubUrl: 'https://github.com/',
    liveUrl: '',
    featured: false,
    accent: 'purple',
    isPlaceholder: true,
  },
  {
    slug: 'cloud-container-ci-blueprint',
    title: 'CloudForge — Containerized Microservice Blueprint',
    category: 'Cloud',
    shortDescription:
      'Template showcase for containerizing a Node/Python service with Docker, Linux scripting, and automated CI/CD checks.',
    overview:
      'Starter Cloud & DevOps template demonstrating reproducible multi-stage Docker builds, health checks, and automated lint/test workflows.',
    problemStatement:
      'Environment mismatches between local development and cloud servers frequently delay deployments and break builds.',
    solution:
      'Standardize builds with multi-stage Dockerfiles, environment configuration templates, and CI pipeline checks.',
    techStack: ['Docker', 'Linux', 'CI/CD', 'AWS', 'Node.js'],
    keyFeatures: [
      'Lightweight multi-stage container image setup',
      'Automated build and typecheck pipeline configuration',
      'Health-check endpoint and structured logging pattern',
    ],
    screenshots: [
      {
        title: 'Container & Pipeline Topology',
        caption: 'Replace with screenshot of your CI/CD pipeline or cloud deployment.',
        accent: 'lime',
      },
    ],
    githubUrl: 'https://github.com/',
    liveUrl: '',
    featured: false,
    accent: 'lime',
    isPlaceholder: true,
  },
];
