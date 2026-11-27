import { BookOpen, Compass, Cpu, GraduationCap, HeartHandshake, Target } from 'lucide-react';
import profilePhoto from '@/assets/shubham-prajapati.jpg';
import { EditableNoticeBanner } from '@/components/common/EditableNoticeBanner';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeader } from '@/components/common/SectionHeader';
import { SeoHead } from '@/components/common/SeoHead';
import { educationList, journeyMilestones, personalInfo } from '@/data';
import { getAccentStyles } from '@/utils/accent';
import { cn } from '@/utils/cn';

export function AboutPage() {
  return (
    <>
      <SeoHead
        title="About Me"
        description="Learn about Shubham Prajapati — B.Tech CSE student at Galgotias University, learning philosophy, career goals, and engineering journey."
        path="/about"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="About Me"
            title="Engineering mindset, continuous learning, and purposeful craft."
            subtitle={personalInfo.aboutIntro}
          />
        </Reveal>

        {/* Intro + Portrait Bento */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <div className="bento-card overflow-hidden rounded-3xl p-4">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-obsidian-950">
                <img
                  src={profilePhoto}
                  alt="Shubham Prajapati"
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/90 via-transparent to-transparent"
                />
                <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/10 bg-obsidian-950/85 p-3 backdrop-blur-md">
                  <p className="font-display text-sm font-semibold text-white">
                    {personalInfo.name}
                  </p>
                  <p className="text-xs text-zinc-400">{personalInfo.location}</p>
                </div>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            <Reveal delay={0.05}>
              <div className="bento-card h-full rounded-3xl p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-lime-neon/30 bg-lime-neon/10 text-lime-neon">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  Professional Journey
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {personalInfo.journeySummary}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="bento-card h-full rounded-3xl p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-purple-neon/30 bg-purple-neon/10 text-purple-300">
                  <Cpu className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  Software &amp; AI Interests
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {personalInfo.aiEngineeringInterest}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="bento-card h-full rounded-3xl p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-neon/30 bg-cyan-neon/10 text-cyan-300">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  Learning Philosophy
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {personalInfo.learningPhilosophy}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="bento-card h-full rounded-3xl p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-lime-neon/30 bg-lime-neon/10 text-lime-neon">
                  <Target className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">
                  Career Goals
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {personalInfo.careerGoals}
                </p>
              </div>
            </Reveal>
          </div>
        </div>

        {/* Strengths & Career Interests */}
        <Reveal delay={0.1} className="mt-10">
          <div className="bento-card rounded-3xl p-6 sm:p-8">
            <div className="grid gap-8 md:grid-cols-2">
              <div>
                <div className="flex items-center gap-2 text-lime-neon">
                  <HeartHandshake className="h-4 w-4" aria-hidden="true" />
                  <h3 className="font-display text-lg font-semibold text-white">
                    Core Strengths
                  </h3>
                </div>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {personalInfo.strengths.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 rounded-xl border border-white/10 bg-obsidian-950/70 px-3.5 py-2.5 text-sm text-zinc-300"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-lime-neon" aria-hidden="true" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  Primary Technical Domains
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {personalInfo.primaryDomains.map((domain) => (
                    <span
                      key={domain}
                      className="rounded-xl border border-white/10 bg-obsidian-950/70 px-3 py-1.5 font-mono text-xs text-zinc-300"
                    >
                      {domain}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Education Section */}
        <div className="mt-16 space-y-6">
          <Reveal>
            <SectionHeader
              eyebrow="Academic Background"
              title="Education"
              subtitle="Current undergraduate studies alongside an editable template for prior schooling."
            />
          </Reveal>

          <EditableNoticeBanner
            fileHint="src/data/education.ts"
            description="Your Galgotias University B.Tech CSE details are synced from your resume. You can customize or add prior schooling entries anytime."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {educationList.map((edu, idx) => (
              <Reveal key={edu.id} delay={idx * 0.06}>
                <div className="bento-card h-full rounded-3xl p-6">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-neon/30 bg-cyan-neon/10 text-cyan-300">
                      <GraduationCap className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span
                      className={cn(
                        'rounded-full border px-3 py-1 font-mono text-[11px]',
                        edu.isPlaceholder
                          ? 'border-white/15 bg-white/5 text-zinc-400'
                          : 'border-lime-neon/30 bg-lime-neon/10 text-lime-neon',
                      )}
                    >
                      {edu.status}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-white">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-zinc-300">{edu.institution}</p>
                  <p className="mt-0.5 font-mono text-xs text-zinc-500">
                    {edu.location} • {edu.period}
                  </p>

                  <ul className="mt-4 space-y-2 text-sm text-zinc-400">
                    {edu.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-neon" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Visual Journey Timeline */}
        <div className="mt-16 space-y-8">
          <Reveal>
            <SectionHeader
              eyebrow="Timeline"
              title="Learning &amp; Growth Roadmap"
              subtitle="A visual timeline of my academic milestones and upcoming engineering chapters."
            />
          </Reveal>

          <div className="relative space-y-6 pl-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-px before:bg-white/15 sm:pl-10 sm:before:left-4">
            {journeyMilestones.map((item, idx) => {
              const accent = getAccentStyles(item.accent);
              return (
                <Reveal key={item.title} delay={idx * 0.06}>
                  <div className="bento-card relative rounded-3xl p-6">
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute -left-[22px] top-7 h-3.5 w-3.5 rounded-full border-2 border-obsidian-950 sm:-left-[30px]',
                        accent.dot,
                      )}
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={cn(
                          'rounded-full border px-3 py-0.5 font-mono text-xs',
                          accent.badge,
                        )}
                      >
                        {item.phase}
                      </span>
                      {item.isPlaceholder && (
                        <span className="font-mono text-[11px] text-zinc-500">
                          Editable Milestone
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 font-display text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
