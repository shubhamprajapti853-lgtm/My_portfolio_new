import { useState } from 'react';
import { Download, Eye, EyeOff, FileText, Mail, MapPin, Phone } from 'lucide-react';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeader } from '@/components/common/SectionHeader';
import { SeoHead } from '@/components/common/SeoHead';
import {
  certificationsList,
  educationList,
  experienceList,
  personalInfo,
  projectsList,
  resumeConfig,
  skillCategories,
} from '@/data';
import { downloadResumePdf } from '@/utils/download';

export function ResumePage() {
  const [showPdfPreview, setShowPdfPreview] = useState(false);

  return (
    <>
      <SeoHead
        title="Resume"
        description="View and download Shubham Prajapati's official PDF resume, education, skills, experience, projects, and certifications."
        path="/resume"
      />

      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="Curriculum Vitae"
            title="Resume"
            subtitle={resumeConfig.note}
            action={
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={downloadResumePdf}
                  className="inline-flex items-center gap-2 rounded-xl bg-lime-neon px-5 py-2.5 text-sm font-semibold text-obsidian-950 shadow-glow-lime transition-colors hover:bg-lime-soft"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume PDF
                </button>
                <a
                  href={resumeConfig.pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-obsidian-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-lime-neon/40 hover:text-lime-neon"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  Open PDF Tab
                </a>
                <button
                  type="button"
                  onClick={() => setShowPdfPreview((prev) => !prev)}
                  className="inline-flex items-center gap-2 rounded-xl border border-cyan-neon/35 bg-cyan-neon/10 px-4 py-2.5 text-sm font-semibold text-cyan-200 transition-colors hover:bg-cyan-neon/20"
                >
                  {showPdfPreview ? (
                    <>
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                      Hide PDF Embed
                    </>
                  ) : (
                    <>
                      <Eye className="h-4 w-4" aria-hidden="true" />
                      View Resume Inline
                    </>
                  )}
                </button>
              </div>
            }
          />
        </Reveal>

        {/* Inline PDF Embed (when toggled) */}
        {showPdfPreview && (
          <div className="bento-card mt-8 overflow-hidden rounded-3xl p-3">
            <iframe
              src={resumeConfig.pdfPath}
              title="Shubham Prajapati Official Resume PDF"
              sandbox="allow-scripts allow-same-origin"
              loading="lazy"
              className="h-[680px] w-full rounded-2xl border border-white/10 bg-white"
            />
          </div>
        )}

        {/* Structured Resume Sheet */}
        <Reveal delay={0.05} className="mt-10">
          <div className="bento-card space-y-8 rounded-3xl p-6 sm:p-10">
            {/* Header */}
            <header className="border-b border-white/10 pb-6">
              <h2 className="font-display text-3xl font-bold text-white">{personalInfo.name}</h2>
              <p className="mt-1 text-base font-medium text-lime-neon">{personalInfo.headline}</p>
              <div className="mt-4 flex flex-wrap gap-4 text-xs text-zinc-300 sm:text-sm">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-cyan-neon" aria-hidden="true" />
                  {personalInfo.location}
                </span>
                <a
                  href={`tel:${personalInfo.phone}`}
                  className="inline-flex items-center gap-1.5 hover:text-lime-neon"
                >
                  <Phone className="h-4 w-4 text-lime-neon" aria-hidden="true" />
                  {personalInfo.phone}
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-lime-neon"
                >
                  <Mail className="h-4 w-4 text-purple-300" aria-hidden="true" />
                  {personalInfo.email}
                </a>
              </div>
            </header>

            {/* Professional Summary */}
            <section className="space-y-2">
              <h3 className="font-mono text-xs uppercase tracking-wider text-lime-neon">
                Professional Summary / Career Objective
              </h3>
              <p className="text-sm leading-relaxed text-zinc-300">{personalInfo.careerObjective}</p>
            </section>

            {/* Education */}
            <section className="space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-wider text-lime-neon">
                Education
              </h3>
              <div className="space-y-3">
                {educationList
                  .filter((e) => !e.isPlaceholder)
                  .map((edu) => (
                    <div
                      key={edu.id}
                      className="rounded-2xl border border-white/10 bg-obsidian-950/70 p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-display text-base font-semibold text-white">
                          {edu.degree}
                        </h4>
                        <span className="font-mono text-xs text-cyan-300">{edu.period}</span>
                      </div>
                      <p className="mt-0.5 text-sm text-zinc-400">
                        {edu.institution} • {edu.location}
                      </p>
                    </div>
                  ))}
              </div>
            </section>

            {/* Skills */}
            <section className="space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-wider text-lime-neon">
                Skills &amp; Focus Areas
              </h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {skillCategories.map((cat) => (
                  <div
                    key={cat.id}
                    className="rounded-2xl border border-white/10 bg-obsidian-950/70 p-4"
                  >
                    <h4 className="text-sm font-semibold text-white">{cat.title}</h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      {cat.items.map((i) => i.name).join(' • ')}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Experience */}
            <section className="space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-wider text-lime-neon">
                Experience
              </h3>
              <div className="space-y-3">
                {experienceList.map((exp) => (
                  <div
                    key={exp.id}
                    className="rounded-2xl border border-white/10 bg-obsidian-950/70 p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-display text-base font-semibold text-white">
                        {exp.position}
                      </h4>
                      <span className="font-mono text-xs text-zinc-400">
                        {exp.startDate} – {exp.endDate}
                      </span>
                    </div>
                    <p className="text-xs text-zinc-400">{exp.company}</p>
                    <p className="mt-2 text-xs leading-relaxed text-zinc-300">{exp.summary}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Projects & Certifications Summary */}
            <div className="grid gap-6 md:grid-cols-2">
              <section className="space-y-3">
                <h3 className="font-mono text-xs uppercase tracking-wider text-lime-neon">
                  Projects ({projectsList.length})
                </h3>
                <ul className="space-y-2 text-xs text-zinc-300">
                  {projectsList.map((proj) => (
                    <li
                      key={proj.slug}
                      className="rounded-xl border border-white/10 bg-obsidian-950/70 p-3"
                    >
                      <span className="font-semibold text-white">{proj.title}</span>{' '}
                      <span className="text-zinc-500">({proj.category})</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="space-y-3">
                <h3 className="font-mono text-xs uppercase tracking-wider text-lime-neon">
                  Certifications ({certificationsList.length})
                </h3>
                <ul className="space-y-2 text-xs text-zinc-300">
                  {certificationsList.map((cert) => (
                    <li
                      key={cert.id}
                      className="rounded-xl border border-white/10 bg-obsidian-950/70 p-3"
                    >
                      <span className="font-semibold text-white">{cert.name}</span>{' '}
                      <span className="text-zinc-500">• {cert.organization}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
