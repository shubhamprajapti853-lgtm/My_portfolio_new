import { Award, Briefcase, Calendar, ExternalLink, MapPin } from 'lucide-react';
import { EditableNoticeBanner } from '@/components/common/EditableNoticeBanner';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeader } from '@/components/common/SectionHeader';
import { SeoHead } from '@/components/common/SeoHead';
import { experienceList } from '@/data';
import { cn } from '@/utils/cn';

export function ExperiencePage() {
  return (
    <>
      <SeoHead
        title="Experience & Internships"
        description="Experience timeline and internship portfolio slots for Shubham Prajapati — B.Tech CSE student actively seeking practical software and AI opportunities."
        path="/experience"
      />

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Career &amp; Internships"
            title="Experience Timeline"
            subtitle="Reflecting my current fresher standing alongside structured internship entries ready for organizations, roles, responsibilities, achievements, and certificate links."
          />
        </Reveal>

        <div className="mt-6">
          <EditableNoticeBanner
            fileHint="src/data/experience.ts"
            description="No company names, internship dates, or metrics have been fabricated. Add your real internship organizations, responsibilities, and certificate URLs in the centralized data file."
          />
        </div>

        <div className="relative mt-12 space-y-8 pl-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-px before:bg-white/15 sm:pl-10 sm:before:left-4">
          {experienceList.map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 0.06}>
              <article
                className={cn(
                  'bento-card relative rounded-3xl p-6 sm:p-8',
                  exp.isPlaceholder ? 'border-white/10' : 'border-lime-neon/30',
                )}
              >
                {/* Timeline dot */}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute -left-[22px] top-8 h-3.5 w-3.5 rounded-full border-2 border-obsidian-950 sm:-left-[30px]',
                    exp.isPlaceholder ? 'bg-purple-neon' : 'bg-lime-neon',
                  )}
                />

                {/* Top header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div
                      className={cn(
                        'flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border font-display text-sm font-bold',
                        exp.isPlaceholder
                          ? 'border-purple-neon/30 bg-purple-neon/10 text-purple-200'
                          : 'border-lime-neon/35 bg-lime-neon/10 text-lime-neon',
                      )}
                    >
                      {exp.logoInitials}
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="font-display text-xl font-semibold text-white">
                          {exp.position}
                        </h2>
                        {exp.isPlaceholder && (
                          <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                            Editable Slot
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 text-sm font-medium text-zinc-300">{exp.company}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-zinc-400">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-lime-neon" aria-hidden="true" />
                          {exp.startDate} — {exp.endDate}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-cyan-neon" aria-hidden="true" />
                          {exp.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-white/10 bg-obsidian-950 px-3 py-1 font-mono text-xs text-zinc-300">
                    <Briefcase className="h-3.5 w-3.5 text-lime-neon" aria-hidden="true" />
                    {exp.employmentType}
                  </span>
                </div>

                <p className="mt-5 text-sm leading-relaxed text-zinc-300">{exp.summary}</p>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                      Responsibilities
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-zinc-400">
                      {exp.responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-neon" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                      Achievements &amp; Outcomes
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-zinc-400">
                      {exp.achievements.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <Award
                            className="mt-0.5 h-4 w-4 shrink-0 text-purple-300"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Skills & Certificate */}
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {exp.skillsLearned.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/10 bg-obsidian-950 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  {exp.certificateUrl ? (
                    <a
                      href={exp.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-xl border border-lime-neon/35 bg-lime-neon/10 px-3.5 py-1.5 text-xs font-semibold text-lime-neon transition-colors hover:bg-lime-neon hover:text-obsidian-950"
                    >
                      View Certificate
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    exp.isPlaceholder && (
                      <span className="font-mono text-[11px] text-zinc-500">
                        Certificate Link: Add URL when ready
                      </span>
                    )
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
