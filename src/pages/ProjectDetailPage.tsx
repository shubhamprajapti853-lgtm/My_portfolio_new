import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ExternalLink, Github, Sparkles } from 'lucide-react';
import { EditableNoticeBanner } from '@/components/common/EditableNoticeBanner';
import { Reveal } from '@/components/common/Reveal';
import { SeoHead } from '@/components/common/SeoHead';
import { ProjectVisualThumbnail } from '@/components/projects/ProjectVisualThumbnail';
import { projectsList } from '@/data';
import { getAccentStyles } from '@/utils/accent';
import { cn } from '@/utils/cn';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = projectsList.find((item) => item.slug === slug);

  if (!project) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
        <SeoHead title="Project Not Found" description="Requested project could not be found." />
        <h1 className="font-display text-3xl font-bold text-white">Project Not Found</h1>
        <p className="mt-3 text-sm text-zinc-400">
          The project you are looking for does not exist or its slug was updated.
        </p>
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-lime-neon px-5 py-2.5 text-sm font-semibold text-obsidian-950"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Projects
        </Link>
      </section>
    );
  }

  const accent = getAccentStyles(project.accent);

  return (
    <>
      <SeoHead
        title={project.title}
        description={project.shortDescription}
        path={`/projects/${project.slug}`}
      />

      <article className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 transition-colors hover:text-lime-neon"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to all projects
        </Link>

        <Reveal className="mt-6 space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className={cn('rounded-full border px-3 py-1 font-mono text-xs', accent.badge)}>
              {project.category}
            </span>
            {project.featured && (
              <span className="inline-flex items-center gap-1 rounded-full border border-lime-neon/35 bg-lime-neon/10 px-3 py-1 font-mono text-xs text-lime-neon">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Featured
              </span>
            )}
            {project.isPlaceholder && (
              <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-zinc-400">
                Editable Template
              </span>
            )}
          </div>

          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {project.title}
          </h1>
          <p className="text-base leading-relaxed text-zinc-300 sm:text-lg">
            {project.shortDescription}
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-lime-neon px-5 py-2.5 text-sm font-semibold text-obsidian-950 transition-colors hover:bg-lime-soft"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub Repository
            </a>
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-neon/40 bg-cyan-neon/10 px-5 py-2.5 text-sm font-semibold text-cyan-200 transition-colors hover:bg-cyan-neon/20"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Live Demo
              </a>
            ) : (
              <span className="inline-flex items-center rounded-xl border border-white/10 bg-obsidian-900 px-5 py-2.5 text-sm text-zinc-400">
                Live Demo URL Pending
              </span>
            )}
          </div>
        </Reveal>

        {project.isPlaceholder && (
          <div className="mt-8">
            <EditableNoticeBanner
              fileHint="src/data/projects.ts"
              description="This case study is a structured starter template. Update overview, problem statement, solution, screenshots, and links once your project is built."
            />
          </div>
        )}

        {/* Overview + Problem + Solution */}
        <div className="mt-10 grid gap-6">
          <Reveal>
            <div className="bento-card rounded-3xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-white">Overview</h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {project.overview}
              </p>
            </div>
          </Reveal>

          <div className="grid gap-6 md:grid-cols-2">
            <Reveal delay={0.05}>
              <div className="bento-card h-full rounded-3xl p-6">
                <h2 className="font-display text-xl font-semibold text-white">
                  Problem Statement
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                  {project.problemStatement}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="bento-card h-full rounded-3xl p-6">
                <h2 className="font-display text-xl font-semibold text-white">Solution</h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                  {project.solution}
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Tech Stack & Key Features */}
        <div className="mt-6 grid gap-6 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <div className="bento-card h-full rounded-3xl p-6">
              <h2 className="font-display text-xl font-semibold text-white">Technology Stack</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-xl border border-white/10 bg-obsidian-950 px-3 py-1.5 font-mono text-xs text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.05} className="md:col-span-7">
            <div className="bento-card h-full rounded-3xl p-6">
              <h2 className="font-display text-xl font-semibold text-white">Key Features</h2>
              <ul className="mt-4 space-y-3">
                {project.keyFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm text-zinc-300">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-lime-neon"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Visual Screenshots / Previews */}
        <Reveal className="mt-10 space-y-4">
          <h2 className="font-display text-2xl font-semibold text-white">
            Screenshots &amp; Architecture Previews
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {project.screenshots.map((shot) => (
              <div key={shot.title} className="space-y-2">
                <ProjectVisualThumbnail
                  title={shot.title}
                  subtitle={shot.caption}
                  category={project.category}
                  accent={shot.accent}
                />
                <p className="text-xs text-zinc-400">{shot.caption}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </article>
    </>
  );
}
