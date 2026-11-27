# Shubham Prajapati — Personal Developer & AI Portfolio

A modern, dark-themed, responsive personal portfolio built with **React 18**, **TypeScript**, **Vite**, **Tailwind CSS**, and **Framer Motion**. Designed to showcase projects, technical skills, academic background, certifications, an interactive terminal, and an embedded/downloadable resume.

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
- [Deployment](#deployment)

---

## Features

- **Dark Obsidian & Neon Design System:** Custom Tailwind theme featuring `obsidian` surfaces, `lime-neon`, `purple-neon`, and `cyan-neon` accents, subtle background grid/radial gradients, and `Space Grotesk`, `Inter`, and `JetBrains Mono` typography.
- **Interactive Portfolio Terminal:** Built-in simulated terminal (`InteractiveTerminal`) supporting `help`, `about`, `skills`, `projects`, `experience`, `contact`, and `clear` commands, plus quick-command buttons.
- **Code-Split Multi-Page Routing:** Uses React `lazy()` + `Suspense` with skeleton fallbacks across all secondary pages for fast initial load times.
- **Motion & Accessibility:** Powered by Framer Motion wrapped in `<MotionConfig reducedMotion="user">`, complete with a skip-to-content link, preloader, and custom cursor (`CustomCursor`).
- **Centralized Content Architecture:** All personal details, projects, skills, experience, education, certifications, achievements, social links, and resume metadata live in strongly typed TypeScript modules under `src/data/`.
- **Dedicated Project Case Studies:** Dynamic `/projects/:slug` pages with visual thumbnails (`ProjectVisualThumbnail`) and detail cards.
- **Resume Viewer & Download:** Dedicated `/resume` page with embedded PDF preview and one-click download of `public/Shubham_Prajapati_Resume.pdf`.
- **Flexible Contact Handling:** Validates form inputs and either POSTs JSON to an optional `VITE_CONTACT_ENDPOINT` (e.g., Formspree or custom API) or falls back cleanly to a pre-filled `mailto:` draft—requiring zero secret keys in the frontend.
- **SEO Ready:** Per-page meta tags via `react-helmet-async` (`SeoHead`), `public/robots.txt`, and `public/sitemap.xml`.

---

## Pages & Routes

| Route | Component | Description |
| --- | --- | --- |
| `/` | `HomePage` | Hero section, animated role typing, interactive terminal, and featured highlights |
| `/about` | `AboutPage` | Personal introduction, journey milestones, strengths, and career goals |
| `/skills` | `SkillsPage` | Categorized technical focus areas and tools |
| `/projects` | `ProjectsPage` | Filterable/organized project showcase cards |
| `/projects/:slug` | `ProjectDetailPage` | Detailed view for an individual project |
| `/experience` | `ExperiencePage` | Current status, internships, and experience timeline |
| `/certifications` | `CertificationsPage` | Certificates and credential links |
| `/resume` | `ResumePage` | Embedded PDF resume preview and download action |
| `/contact` | `ContactPage` | Contact form and direct communication channels |
| `*` | `NotFoundPage` | Custom 404 fallback page |

---

## Tech Stack

- **Framework:** [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Build Tool:** [Vite 5](https://vitejs.dev/)
- **Styling:** [Tailwind CSS 3](https://tailwindcss.com/) + PostCSS + Autoprefixer
- **Routing:** [React Router v6](https://reactrouter.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **SEO / Head Management:** [React Helmet Async](https://github.com/staylor/react-helmet-async)

---

## Project Structure

```text
├── public/
│   ├── Shubham_Prajapati_Resume.pdf   # Official downloadable & embeddable PDF resume
│   ├── favicon.svg                    # Site favicon
│   ├── robots.txt                     # Search engine crawl rules
│   └── sitemap.xml                    # XML sitemap
├── src/
│   ├── assets/                        # Static bundled media (e.g. profile photo)
│   ├── components/
│   │   ├── common/                    # CustomCursor, Preloader, Reveal, SeoHead, MagneticButton, SectionHeader, EditableNoticeBanner
│   │   ├── home/                      # HeroSection
│   │   ├── interactive/               # InteractiveTerminal
│   │   ├── layout/                    # Navbar, Footer
│   │   └── projects/                  # ProjectCard, ProjectVisualThumbnail
│   ├── data/                          # Strongly typed centralized portfolio content
│   │   ├── achievements.ts
│   │   ├── certifications.ts
│   │   ├── education.ts
│   │   ├── experience.ts
│   │   ├── index.ts
│   │   ├── personal.ts
│   │   ├── projects.ts
│   │   ├── resume.ts
│   │   ├── skills.ts
│   │   └── socials.ts
│   ├── hooks/                         # Custom React hooks (useMediaQuery, useTypingEffect)
│   ├── layouts/                       # MainLayout wrapper (Navbar, Footer, global grid/cursor)
│   ├── pages/                         # Route page components
│   ├── services/                      # Contact submission service (endpoint + mailto fallback)
│   ├── styles/                        # Global styles and Tailwind directives
│   ├── types/                         # TypeScript interfaces (portfolio.ts)
│   ├── utils/                         # Helpers (accent.ts, cn.ts, download.ts)
│   ├── App.tsx                        # Router, lazy routes, MotionConfig & HelmetProvider
│   └── main.tsx                       # Application entry point
├── .env.example                       # Optional environment variables template
├── index.html                         # Root HTML template
├── package.json                       # Dependencies and npm scripts
├── tailwind.config.js                 # Custom theme colors, fonts, shadows, and animations
├── tsconfig.json                      # TypeScript project references
├── vercel.json                        # SPA rewrite configuration for Vercel
└── vite.config.ts                     # Vite build & manual chunk splitting configuration
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18 or higher recommended)
- **npm** (included with Node.js)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/shubhamprajapti853-lgtm/My_portfolio_new.git
   cd My_portfolio_new
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables (optional):**
   ```bash
   cp .env.example .env
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Open the local URL printed by Vite in your browser (typically `http://localhost:5173`).

---

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Vite development server with hot module replacement |
| `npm run typecheck` | Runs TypeScript compiler type-checking (`tsc --noEmit`) without emitting files |
| `npm run build` | Type-checks with `tsc -b` and builds the production bundle into `dist/` |
| `npm run preview` | Serves the production `dist/` build locally for verification |

---

## Customizing Portfolio Content

You do not need to edit UI components to update portfolio information. Edit the TypeScript modules in `src/data/`:

- `src/data/personal.ts` — Name, bio, availability badge, animated roles, strengths, and timeline milestones
- `src/data/socials.ts` — Email, GitHub, LinkedIn, and Instagram links
- `src/data/education.ts` — University and schooling details
- `src/data/skills.ts` — Categorized skills and focus areas
- `src/data/projects.ts` — Project cards, tech stacks, links, and case study details
- `src/data/experience.ts` — Internships and current status
- `src/data/certifications.ts` — Certificates and credential URLs
- `src/data/achievements.ts` — Milestones and highlights
- `src/data/resume.ts` — Resume file path and download filename

To replace the resume PDF, overwrite `public/Shubham_Prajapati_Resume.pdf` (keeping the filename or updating `src/data/resume.ts`).

---

## Contact Form Configuration

By default, submitting the form on `/contact` validates the fields and opens a pre-filled `mailto:` draft to `shubhamprajapti853@gmail.com` via `src/services/contactService.ts`.

To send form submissions to a backend or third-party form handler (such as Formspree):

1. Copy `.env.example` to `.env`.
2. Set `VITE_CONTACT_ENDPOINT`:
   ```env
   VITE_CONTACT_ENDPOINT=https://formspree.io/f/your_form_id
   VITE_SITE_URL=https://shubhamprajapati.dev
   ```

---

## Deployment

This project builds to static files in `dist/` and uses client-side routing via React Router.

### Vercel
A `vercel.json` rewrite rule is already included so all routes resolve to `/index.html`:
- **Build Command:** `npm run build`
- **Output Directory:** `dist`

### Netlify / Cloudflare Pages / GitHub Pages
- **Build Command:** `npm run build`
- **Publish / Output Directory:** `dist`
- Configure an SPA fallback rewrite (`/* -> /index.html`, status `200`) so direct visits to nested routes like `/projects` or `/resume` work properly.
