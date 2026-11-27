import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BrainCircuit,
  Briefcase,
  Cloud,
  Code2,
  GraduationCap,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeader } from '@/components/common/SectionHeader';
import { SeoHead } from '@/components/common/SeoHead';
import { HeroSection } from '@/components/home/HeroSection';
import { InteractiveTerminal } from '@/components/interactive/InteractiveTerminal';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { experienceList, personalInfo, projectsList, skillCategories } from '@/data';
import { getAccentStyles } from '@/utils/accent';
import { cn } from '@/utils/cn';

const CATEGORY_ICONS = {
  Code2,
  BrainCircuit,
  Layers,
  Cloud,
  ShieldCheck,
  Sparkles,
};

export function HomePage() {
  const featuredProjects = projectsList.filter((p) => p.featured).slice(0, 3);
  const previewSkills = skillCategories.slice(0, 4);
  const previewExperience = experienceList.slice(0, 2);

  return (
    <>
      <SeoHead
        title="Shubham Prajapati | Software Developer & AI Engineer"
        description="Personal portfolio of Shubham Prajapati — B.Tech CSE student at Galgotias University exploring Software Development, AI/ML, Generative AI, Cloud, and Cybersecurity."
        path="/"
        includePersonSchema
      />

      <HeroSection />

      {/* Intro + Interactive Terminal */}
      <section id="home-intro" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="space-y-5 lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-neon/25 bg-cyan-neon/10 px-3 py-1 font-mono text-xs text-cyan-300">
              <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
              Galgotias University • Greater Noida
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Curious builder turning fundamentals into intelligent software.
            </h2>
            <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
              {personalInfo.careerObjective}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {personalInfo.careerInterests.map((interest) => (
                <span
                  key={interest}
                  className="rounded-xl border border-white/10 bg-obsidian-900 px-3 py-1.5 text-xs font-medium text-zinc-300"
                >
                  {interest}
                </span>
              ))}
            </div>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-lime-neon hover:underline"
              >
                Read my full story &amp; timeline
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <InteractiveTerminal />
          </Reveal>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="border-t border-white/10 bg-obsidian-900/35 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Selected Showcase"
              title="Featured Projects"
              subtitle="Editable project templates spanning Generative AI, Machine Learning, and Full-Stack Web Engineering."
              action={
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-obsidian-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-lime-neon/40 hover:text-lime-neon"
                >
                  View All Projects
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              }
            />
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, idx) => (
              <Reveal key={project.slug} delay={idx * 0.06}>
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Expertise Preview */}
      <section className="border-t border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Technical Radar"
              title="Skills &amp; Focus Domains"
              subtitle="Organized across core languages, AI/ML, full-stack development, cloud infrastructure, and cybersecurity."
              action={
                <Link
                  to="/skills"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-obsidian-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-lime-neon/40 hover:text-lime-neon"
                >
                  Explore Full Stack
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              }
            />
          </Reveal>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {previewSkills.map((category, idx) => {
              const Icon = CATEGORY_ICONS[category.iconName];
              const accent = getAccentStyles(category.accent);
              return (
                <Reveal key={category.id} delay={idx * 0.05}>
                  <div
                    className={cn(
                      'bento-card flex h-full flex-col justify-between rounded-3xl p-5 transition-colors',
                      accent.borderHover,
                    )}
                  >
                    <div>
                      <div
                        className={cn(
                          'inline-flex h-10 w-10 items-center justify-center rounded-xl border',
                          accent.iconBg,
                        )}
                      >
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                      <h3 className="mt-4 font-display text-lg font-semibold text-white">
                        {category.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                        {category.subtitle}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {category.items.slice(0, 5).map((skill) => (
                        <span
                          key={skill.name}
                          className="rounded-lg border border-white/10 bg-obsidian-950/70 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Experience Preview */}
      <section className="border-t border-white/10 bg-obsidian-900/35 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <SectionHeader
              eyebrow="Journey &amp; Internships"
              title="Experience Overview"
              subtitle="Current fresher standing alongside structured internship slots ready for upcoming roles."
              action={
                <Link
                  to="/experience"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-obsidian-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-lime-neon/40 hover:text-lime-neon"
                >
                  View Experience Timeline
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              }
            />
          </Reveal>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {previewExperience.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.06}>
                <div className="bento-card h-full rounded-3xl p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-lime-neon/30 bg-lime-neon/10 font-display text-sm font-bold text-lime-neon">
                        {item.logoInitials}
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-white">
                          {item.position}
                        </h3>
                        <p className="text-sm text-zinc-400">{item.company}</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-obsidian-950 px-3 py-1 font-mono text-[11px] text-zinc-300">
                      <Briefcase className="h-3 w-3 text-lime-neon" aria-hidden="true" />
                      {item.employmentType}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-400">{item.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.skillsLearned.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/10 bg-obsidian-950/70 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="border-t border-white/10 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bento-card relative overflow-hidden rounded-3xl p-8 text-center sm:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-lime-neon/10 via-cyan-neon/5 to-purple-neon/10"
              />
              <div className="relative z-10 mx-auto max-w-2xl space-y-5">
                <span className="inline-flex items-center gap-2 rounded-full border border-lime-neon/30 bg-lime-neon/10 px-3.5 py-1 font-mono text-xs text-lime-neon">
                  Let&apos;s Collaborate
                </span>
                <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
                  Looking for a driven learner for your next software or AI team?
                </h2>
                <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">
                  I am actively seeking internships, mentorship, and practical engineering projects
                  where I can contribute, learn fast, and grow with a strong team.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-2xl bg-lime-neon px-6 py-3.5 text-sm font-semibold text-obsidian-950 shadow-glow-lime transition-colors hover:bg-lime-soft"
                  >
                    Get in Touch
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/resume"
                    className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-obsidian-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-lime-neon/40 hover:text-lime-neon"
                  >
                    Inspect Resume
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
