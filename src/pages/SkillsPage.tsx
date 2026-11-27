import { useMemo, useState } from 'react';
import {
  BrainCircuit,
  Cloud,
  Code2,
  Layers,
  Search,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { EditableNoticeBanner } from '@/components/common/EditableNoticeBanner';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeader } from '@/components/common/SectionHeader';
import { SeoHead } from '@/components/common/SeoHead';
import { skillCategories } from '@/data';
import type { SkillCategoryId } from '@/types/portfolio';
import { getAccentStyles } from '@/utils/accent';
import { cn } from '@/utils/cn';

const ICONS = {
  Code2,
  BrainCircuit,
  Layers,
  Cloud,
  ShieldCheck,
  Sparkles,
};

export function SkillsPage() {
  const [activeCategory, setActiveCategory] = useState<'all' | SkillCategoryId>('all');
  const [query, setQuery] = useState('');

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return skillCategories
      .filter((cat) => activeCategory === 'all' || cat.id === activeCategory)
      .map((cat) => ({
        ...cat,
        items: q
          ? cat.items.filter(
              (item) =>
                item.name.toLowerCase().includes(q) || item.tag.toLowerCase().includes(q),
            )
          : cat.items,
      }))
      .filter((cat) => cat.items.length > 0);
  }, [activeCategory, query]);

  return (
    <>
      <SeoHead
        title="Skills & Technologies"
        description="Technical domains and core strengths of Shubham Prajapati — Python, AI/ML, Generative AI, Full-Stack Web Development, Cloud, and Cybersecurity."
        path="/skills"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Capabilities &amp; Learning Stack"
            title="Skills &amp; Technologies"
            subtitle="Structured across my target engineering tracks and verified resume strengths—without artificial proficiency percentages."
          />
        </Reveal>

        <div className="mt-6">
          <EditableNoticeBanner
            fileHint="src/data/skills.ts"
            description="Suggested technical track skills are editable roadmap entries (not inflated proficiency claims). Add, update, or remove items directly in data."
          />
        </div>

        {/* Filter & Search Bar */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Skill category filter">
            <button
              type="button"
              onClick={() => setActiveCategory('all')}
              className={cn(
                'rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm',
                activeCategory === 'all'
                  ? 'border-lime-neon/50 bg-lime-neon/15 text-lime-neon'
                  : 'border-white/10 bg-obsidian-900 text-zinc-300 hover:border-white/25 hover:text-white',
              )}
            >
              All Categories
            </button>
            {skillCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  'rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors sm:text-sm',
                  activeCategory === cat.id
                    ? 'border-lime-neon/50 bg-lime-neon/15 text-lime-neon'
                    : 'border-white/10 bg-obsidian-900 text-zinc-300 hover:border-white/25 hover:text-white',
                )}
              >
                {cat.title}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
              aria-hidden="true"
            />
            <label htmlFor="skill-search" className="sr-only">
              Filter technologies
            </label>
            <input
              id="skill-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter skills (e.g., Python, RAG)..."
              className="w-full rounded-xl border border-white/10 bg-obsidian-900 py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-zinc-500 focus:border-lime-neon/50 focus:outline-none"
            />
          </div>
        </div>

        {/* Category Bento Cards */}
        {filteredCategories.length === 0 ? (
          <div className="bento-card mt-10 rounded-3xl p-10 text-center">
            <p className="text-sm text-zinc-400">No skills matched &quot;{query}&quot;.</p>
          </div>
        ) : (
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {filteredCategories.map((category, idx) => {
              const Icon = ICONS[category.iconName];
              const accent = getAccentStyles(category.accent);

              return (
                <Reveal key={category.id} delay={idx * 0.05}>
                  <div
                    className={cn(
                      'bento-card h-full rounded-3xl p-6 transition-colors duration-300',
                      accent.borderHover,
                    )}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={cn(
                            'inline-flex h-11 w-11 items-center justify-center rounded-2xl border',
                            accent.iconBg,
                          )}
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <h2 className="font-display text-xl font-semibold text-white">
                            {category.title}
                          </h2>
                          <p className="text-xs text-zinc-400 sm:text-sm">{category.subtitle}</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
                      {category.items.map((skill) => (
                        <div
                          key={skill.name}
                          className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-obsidian-950/75 px-3.5 py-2.5 transition-colors hover:border-white/20"
                        >
                          <div className="flex items-center gap-2">
                            <span className={cn('h-1.5 w-1.5 rounded-full', accent.dot)} />
                            <span className="text-sm font-medium text-zinc-200">{skill.name}</span>
                          </div>
                          <span className="rounded-md border border-white/10 bg-obsidian-900 px-2 py-0.5 font-mono text-[10px] text-zinc-400">
                            {skill.tag}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        )}
      </section>
    </>
  );
}
