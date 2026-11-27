import { useMemo, useState } from 'react';
import { EditableNoticeBanner } from '@/components/common/EditableNoticeBanner';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeader } from '@/components/common/SectionHeader';
import { SeoHead } from '@/components/common/SeoHead';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { projectsList } from '@/data';
import type { ProjectCategory } from '@/types/portfolio';
import { cn } from '@/utils/cn';

const CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'AI / ML',
  'Generative AI',
  'Web Development',
  'Cybersecurity',
  'Cloud',
];

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');

  const visibleProjects = useMemo(() => {
    if (selectedCategory === 'All') return projectsList;
    return projectsList.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <>
      <SeoHead
        title="Projects"
        description="Explore software engineering, AI/ML, Generative AI, Cloud, and Cybersecurity projects by Shubham Prajapati."
        path="/projects"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Portfolio Showcase"
            title="Projects &amp; Case Studies"
            subtitle="Filter across AI/ML, Generative AI, Web Development, Cybersecurity, and Cloud architectures."
          />
        </Reveal>

        <div className="mt-6">
          <EditableNoticeBanner
            fileHint="src/data/projects.ts"
            description="Starter template projects are shown below so no fake work is claimed. Replace them with your real repositories, screenshots, and live links as you build."
          />
        </div>

        {/* Category Filter Tabs */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter projects by category"
        >
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={cn(
                'rounded-xl border px-4 py-2 text-xs font-medium transition-colors sm:text-sm',
                selectedCategory === category
                  ? 'border-lime-neon/50 bg-lime-neon/15 text-lime-neon'
                  : 'border-white/10 bg-obsidian-900 text-zinc-300 hover:border-white/25 hover:text-white',
              )}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.05}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
