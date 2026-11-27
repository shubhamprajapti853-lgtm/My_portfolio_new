import { Award, BadgeCheck, ExternalLink, Trophy } from 'lucide-react';
import { EditableNoticeBanner } from '@/components/common/EditableNoticeBanner';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeader } from '@/components/common/SectionHeader';
import { SeoHead } from '@/components/common/SeoHead';
import { achievementsList, certificationsList } from '@/data';
import { getAccentStyles } from '@/utils/accent';
import { cn } from '@/utils/cn';

export function CertificationsPage() {
  return (
    <>
      <SeoHead
        title="Certifications & Achievements"
        description="Certifications gallery and technical milestones for Shubham Prajapati."
        path="/certifications"
      />

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Credentials &amp; Milestones"
            title="Certifications &amp; Achievements"
            subtitle="Structured visual gallery for verified certificates, credential IDs, and engineering milestones."
          />
        </Reveal>

        <div className="mt-6">
          <EditableNoticeBanner
            fileHint="src/data/certifications.ts & src/data/achievements.ts"
            description="No fake certifications or fabricated awards are displayed. Replace these templates with your verified certificates and milestones as you earn them."
          />
        </div>

        {/* Certifications Gallery */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certificationsList.map((cert, idx) => {
            const accent = getAccentStyles(cert.accent);
            return (
              <Reveal key={cert.id} delay={idx * 0.05}>
                <article
                  className={cn(
                    'bento-card flex h-full flex-col justify-between rounded-3xl p-6 transition-colors',
                    accent.borderHover,
                  )}
                >
                  <div>
                    {/* Visual Certificate Card Header */}
                    <div className="relative flex aspect-[16/9] flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-obsidian-950 p-4">
                      <div
                        aria-hidden="true"
                        className={cn(
                          'pointer-events-none absolute inset-0 bg-gradient-to-br opacity-80',
                          accent.glow,
                        )}
                      />
                      <div className="relative z-10 flex items-center justify-between">
                        <span
                          className={cn(
                            'inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px]',
                            accent.badge,
                          )}
                        >
                          <BadgeCheck className="h-3 w-3" aria-hidden="true" />
                          Certificate
                        </span>
                        {cert.isPlaceholder && (
                          <span className="font-mono text-[10px] text-zinc-400">Template</span>
                        )}
                      </div>
                      <div className="relative z-10 flex items-end justify-between gap-2">
                        <div>
                          <p className="font-mono text-[11px] text-zinc-400">{cert.organization}</p>
                          <p className="font-display text-sm font-semibold text-white line-clamp-2">
                            {cert.name}
                          </p>
                        </div>
                        <Award className="h-7 w-7 shrink-0 text-white/30" aria-hidden="true" />
                      </div>
                    </div>

                    <h2 className="mt-4 font-display text-lg font-semibold text-white">
                      {cert.name}
                    </h2>
                    <p className="mt-1 text-sm text-zinc-400">{cert.organization}</p>

                    <div className="mt-3 space-y-1 font-mono text-xs text-zinc-400">
                      <p>Issued: {cert.issueDate}</p>
                      <p>Credential ID: {cert.credentialId}</p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {cert.skillsCovered.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-lg border border-white/10 bg-obsidian-950 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 border-t border-white/10 pt-4">
                    {cert.credentialUrl ? (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-lime-neon hover:underline"
                      >
                        Verify Credential
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-mono text-xs text-zinc-500">
                        Credential URL: Pending Verification Link
                      </span>
                    )}
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        {/* Achievements & Milestones */}
        <div className="mt-16 space-y-6">
          <Reveal>
            <SectionHeader
              eyebrow="Milestones"
              title="Achievements &amp; Strengths"
              subtitle="Personal strengths documented on my resume alongside editable slots for hackathons and community milestones."
            />
          </Reveal>

          <div className="grid gap-6 md:grid-cols-3">
            {achievementsList.map((item, idx) => (
              <Reveal key={item.id} delay={idx * 0.05}>
                <div className="bento-card h-full rounded-3xl p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-lime-neon/30 bg-lime-neon/10 px-3 py-1 font-mono text-[11px] text-lime-neon">
                      <Trophy className="h-3 w-3" aria-hidden="true" />
                      {item.category}
                    </span>
                    <span className="font-mono text-xs text-zinc-500">{item.date}</span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
