import { Link } from 'react-router-dom';
import { ArrowUpRight, ExternalLink, Github, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import type { ProjectItem } from '@/types/portfolio';
import { getAccentStyles } from '@/utils/accent';
import { cn } from '@/utils/cn';
import { ProjectVisualThumbnail } from './ProjectVisualThumbnail';

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  const accent = getAccentStyles(project.accent);

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.22 }}
      className={cn(
        'bento-card group flex flex-col justify-between rounded-3xl p-5 transition-colors duration-300',
        accent.borderHover,
      )}
    >
      <div>
        <Link to={`/projects/${project.slug}`} className="block focus:outline-none">
          <ProjectVisualThumbnail
            title={project.title}
            category={project.category}
            accent={project.accent}
            className="transition-transform duration-300 group-hover:scale-[1.01]"
          />
        </Link>

        {/* Badges */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {project.featured && (
            <span className="inline-flex items-center gap-1 rounded-full border border-lime-neon/35 bg-lime-neon/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-lime-neon">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Featured
            </span>
          )}
          {project.isPlaceholder && (
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-zinc-400">
              Editable Template
            </span>
          )}
        </div>

        <Link
          to={`/projects/${project.slug}`}
          className="mt-3 block focus:outline-none focus-visible:underline"
        >
          <h3 className="font-display text-xl font-semibold text-white transition-colors group-hover:text-lime-neon">
            {project.title}
          </h3>
        </Link>

        <p className="mt-2 text-sm leading-relaxed text-zinc-400">{project.shortDescription}</p>

        {/* Tech stack */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-lg border border-white/10 bg-obsidian-900 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
        <div className="flex items-center gap-2">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-obsidian-900 px-3 py-1.5 text-xs font-medium text-zinc-300 transition-colors hover:border-white/25 hover:text-white"
          >
            <Github className="h-3.5 w-3.5" aria-hidden="true" />
            Code
          </a>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-neon/30 bg-cyan-neon/10 px-3 py-1.5 text-xs font-medium text-cyan-300 transition-colors hover:bg-cyan-neon/20"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              Live
            </a>
          ) : (
            <span className="rounded-xl border border-white/5 bg-obsidian-900/50 px-3 py-1.5 text-xs text-zinc-500">
              Demo Pending
            </span>
          )}
        </div>

        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1 text-xs font-semibold text-lime-neon transition-transform hover:translate-x-0.5"
        >
          Case Study
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>
    </motion.article>
  );
}
