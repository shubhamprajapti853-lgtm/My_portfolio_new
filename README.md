# Shubham Prajapati — Personal Developer & AI Portfolio

[![Vercel Deploy](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)](https://vercel.com)
[![React](https://img.shields.io/badge/React-18-blue?logo=react)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-blue?logo=typescript)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-5.4-purple?logo=vite)](https://vitejs.dev)
[![License: MIT](https://img.shields.io/badge/License-MIT-green)](LICENSE)

A modern, dark-themed, responsive personal portfolio built with **React 18**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Framer Motion**. Production-ready and hosted on **Vercel**. Showcases projects, technical skills, academic background, certifications, an interactive terminal, and an embedded/downloadable resume.

---

## Table of Contents

- [Features](#features)
- [Pages & Routes](#pages--routes)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Customizing Portfolio Content](#customizing-portfolio-content)
- [Contact Form Configuration](#contact-form-configuration)
- [Security](#security)
- [Deployment](#deployment)

---

## Features

- **Dark Obsidian & Neon Design System:** Custom Tailwind theme featuring `obsidian` surfaces, `lime-neon`, `purple-neon`, and `cyan-neon` accents.
- **Interactive Portfolio Terminal:** Built-in simulated terminal supporting `help`, `about`, `skills`, `projects`, `experience`, `contact`, and `clear` commands.
- **Code-Split Multi-Page Routing:** React `lazy()` + `Suspense` with skeleton fallbacks across all secondary pages for fast initial load.
- **Motion & Accessibility:** Framer Motion + `<MotionConfig reducedMotion="user">`, skip-to-content link, preloader, and custom cursor.
- **Centralized Content Architecture:** All personal info, projects, skills, and experience live in strongly typed TypeScript modules under `src/data/`.
- **Dedicated Project Case Studies:** Dynamic `/projects/:slug` pages with visual thumbnails and detail cards.
- **Resume Viewer & Download:** Embedded PDF preview with sandboxed iframe and one-click download.
- **Flexible Contact Handling:** Client-side rate limiting, input sanitization, optional `VITE_CONTACT_ENDPOINT` (Formspree/API) with `mailto:` fallback.
- **SEO Ready:** Per-page meta tags via `react-helmet-async`, OpenGraph, Twitter Cards, `robots.txt`, and `sitemap.xml`.
- **Security Hardened:** Strict HTTP security headers via `vercel.json` (HSTS, CSP, X-Frame-Options, Permissions-Policy, etc.).

---

## Pages & Routes

| Route | Component | Description |
| --- | --- | --- |
| `/` | `HomePage` | Hero section, animated role typing, interactive terminal, featured highlights |
| `/about` | `AboutPage` | Personal introduction, journey milestones, strengths, and career goals |
| `/skills` | `SkillsPage` | Categorized technical focus areas and tools |
| `/projects` | `ProjectsPage` | Filterable project showcase cards |
| `/projects/:slug` | `ProjectDetailPage` | Detailed case study for an individual project |
| `/experience` | `ExperiencePage` | Current status, internships, and experience timeline |
| `/certifications` | `CertificationsPage` | Certificates and credential links |
| `/resume` | `ResumePage` | Sandboxed PDF resume preview and download |
| `/contact` | `ContactPage` | Contact form with rate limiting + direct email/social links |
| `*` | `NotFoundPage` | Custom 404 fallback page |

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | React 18 + TypeScript 5.6 |
| Build Tool | Vite 5.4 |
| Styling | Tailwind CSS 3 + PostCSS + Autoprefixer |
| Routing | React Router v6 |
| Animations | Framer Motion |
| Icons | Lucide React |
| SEO | React Helmet Async |
| Deployment | Vercel (zero-config) |

---

## Project Structure

```text
├── public/
│   ├── Shubham_Prajapati_Resume.pdf   # Official downloadable & embeddable PDF resume
│   ├── favicon.svg                    # Site favicon
│   ├── robots.txt                     # Search engine crawl rules
│   └── sitemap.xml                    # XML sitemap for SEO
├── src/
│   ├── assets/                        # Static bundled media (profile photo)
│   ├── components/
│   │   ├── common/                    # CustomCursor, Preloader, Reveal, SeoHead, MagneticButton…
│   │   ├── home/                      # HeroSection
│   │   ├── interactive/               # InteractiveTerminal
│   │   ├── layout/                    # Navbar, Footer
│   │   └── projects/                  # ProjectCard, ProjectVisualThumbnail
│   ├── data/                          # Centralized strongly-typed portfolio content
│   ├── hooks/                         # Custom React hooks (useMediaQuery, useTypingEffect)
│   ├── layouts/                       # MainLayout (Navbar + Footer + global UI)
│   ├── pages/                         # Route page components
│   ├── services/                      # contactService.ts (form submission + rate limiting)
│   ├── styles/                        # Global CSS & Tailwind directives
│   ├── types/                         # TypeScript interfaces (portfolio.ts)
│   ├── utils/                         # Helpers (accent.ts, cn.ts, download.ts)
│   ├── App.tsx                        # Router, lazy routes, MotionConfig & HelmetProvider
│   └── main.tsx                       # Application entry point
├── .env.example                       # Environment variable template
├── index.html                         # Root HTML with full meta tags
├── package.json                       # Dependencies and npm scripts
├── tailwind.config.js                 # Custom Tailwind theme
├── tsconfig.json                      # TypeScript project references
├── vercel.json                        # Security headers + SPA rewrite rules
└── vite.config.ts                     # Vite build & manual chunk splitting
```

---

## Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **npm** (included with Node.js)

### Installation

```bash
# 1. Clone the repo
git clone https://github.com/YOUR_GITHUB_USERNAME/My_portfolioi.git
cd My_portfolioi

# 2. Install dependencies
npm install

# 3. (Optional) Configure environment variables
cp .env.example .env

# 4. Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts Vite dev server with hot module replacement |
| `npm run typecheck` | Runs `tsc --noEmit` without emitting files |
| `npm run build` | Type-checks + builds production bundle into `dist/` |
| `npm run preview` | Serves the production `dist/` build locally |

---

## Customizing Portfolio Content

All content lives in `src/data/` — no UI component editing needed:

| File | What to Edit |
| --- | --- |
| `personal.ts` | Name, bio, availability, roles, strengths |
| `socials.ts` | GitHub, LinkedIn, Instagram, email links |
| `education.ts` | University and school details |
| `skills.ts` | Skill categories and items |
| `projects.ts` | Project cards, tech stacks, case studies, GitHub/live URLs |
| `experience.ts` | Internships and job experience |
| `certifications.ts` | Certificates and credential URLs |
| `achievements.ts` | Milestones and highlights |
| `resume.ts` | Resume PDF path and filename |

> **Resume:** Replace `public/Shubham_Prajapati_Resume.pdf` to update the downloadable PDF.

---

## Contact Form Configuration

By default the contact form opens a pre-filled `mailto:` draft. To enable backend submission:

1. Copy `.env.example` to `.env`
2. Set your Formspree (or custom API) URL:

```env
VITE_CONTACT_ENDPOINT=https://formspree.io/f/your_form_id
VITE_SITE_URL=https://shubhamprajapati.vercel.app
```

The service also includes:
- **Client-side rate limiting** (30 s cooldown between submissions)
- **Input sanitization** (strips `<>` tags, limits length to 2000 chars)
- **Error handling** with user-friendly status messages

---

## Security

The following security headers are configured in `vercel.json` and applied to every response:

| Header | Value / Purpose |
| --- | --- |
| `Strict-Transport-Security` | 2-year HSTS with `includeSubDomains` + `preload` |
| `Content-Security-Policy` | Restricts scripts, styles, images, and connections to trusted origins |
| `X-Frame-Options` | `DENY` — prevents clickjacking |
| `X-Content-Type-Options` | `nosniff` — prevents MIME sniffing |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | Disables camera, microphone, geolocation, payment, USB |
| `Cross-Origin-Opener-Policy` | `same-origin` — prevents cross-origin window access |
| `Cross-Origin-Resource-Policy` | `same-origin` — restricts resource sharing |
| `X-Permitted-Cross-Domain-Policies` | `none` |

Additional security measures:
- No secrets or API keys in the client bundle (all via `VITE_*` env vars, with `mailto:` fallback)
- Resume PDF iframe uses `sandbox="allow-scripts allow-same-origin"` attribute
- All external links use `rel="noopener noreferrer"`
- Form inputs sanitized client-side before submission
- `PHOTO.jpg` and `prompt.txt` excluded from the bundle (`.gitignore`)

---

## Deployment

### Vercel (Recommended)

1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com) → **New Project** → Import your GitHub repo.
3. Vercel auto-detects Vite. Configure:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Environment Variables:** Add `VITE_SITE_URL` (your Vercel URL) and optionally `VITE_CONTACT_ENDPOINT`.
4. Click **Deploy**.

The `vercel.json` already handles SPA routing rewrites and all security headers automatically.

### Other Hosts (Netlify / Cloudflare Pages)

- **Build Command:** `npm run build`
- **Publish Directory:** `dist`
- Configure an SPA fallback: `/* → /index.html` (status `200`)

---

## License

MIT © 2026 Shubham Prajapati
