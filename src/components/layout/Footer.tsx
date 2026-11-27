import { Link } from 'react-router-dom';
import { Github, Instagram, Linkedin, Mail, MapPin } from 'lucide-react';
import { personalInfo, socialLinks } from '@/data';

const ICON_MAP = {
  email: Mail,
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-obsidian-950/90">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Identity */}
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-lime-neon/35 bg-obsidian-900 font-display text-xs font-bold text-lime-neon">
                SP
              </span>
              <span className="font-display text-base font-semibold text-white">
                {personalInfo.name}
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
              {personalInfo.headline}. Building strong engineering foundations across Python, AI/ML,
              Generative AI, Web Development, Cloud, and Cybersecurity.
            </p>
            <div className="inline-flex items-center gap-2 text-xs text-zinc-400">
              <MapPin className="h-3.5 w-3.5 text-lime-neon" aria-hidden="true" />
              <span>{personalInfo.location}</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="grid grid-cols-2 gap-6 text-sm">
            <div className="space-y-2.5">
              <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">Explore</h3>
              <ul className="space-y-2 text-zinc-300">
                <li>
                  <Link to="/" className="hover:text-lime-neon transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="hover:text-lime-neon transition-colors">
                    About Me
                  </Link>
                </li>
                <li>
                  <Link to="/skills" className="hover:text-lime-neon transition-colors">
                    Skills &amp; Tech
                  </Link>
                </li>
                <li>
                  <Link to="/projects" className="hover:text-lime-neon transition-colors">
                    Projects
                  </Link>
                </li>
              </ul>
            </div>
            <div className="space-y-2.5">
              <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">More</h3>
              <ul className="space-y-2 text-zinc-300">
                <li>
                  <Link to="/experience" className="hover:text-lime-neon transition-colors">
                    Experience
                  </Link>
                </li>
                <li>
                  <Link to="/certifications" className="hover:text-lime-neon transition-colors">
                    Certifications
                  </Link>
                </li>
                <li>
                  <Link to="/resume" className="hover:text-lime-neon transition-colors">
                    Resume
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="hover:text-lime-neon transition-colors">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Connect */}
          <div className="space-y-3">
            <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">Connect</h3>
            <div className="flex flex-wrap gap-2.5">
              {socialLinks.map((social) => {
                const Icon = ICON_MAP[social.id];
                const isExternal = social.url.startsWith('http');
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={social.label}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-obsidian-900 px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-lime-neon/40 hover:text-lime-neon"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{social.label}</span>
                  </a>
                );
              })}
            </div>
            <p className="text-xs text-zinc-500">
              Status:{' '}
              <span className="text-lime-neon">{personalInfo.availability.label}</span>
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row">
          <p>
            © {year} {personalInfo.name}. Crafted with React, TypeScript &amp; Tailwind CSS.
          </p>
          <p className="font-mono text-[11px]">
            Galgotias University • Greater Noida
          </p>
        </div>
      </div>
    </footer>
  );
}
