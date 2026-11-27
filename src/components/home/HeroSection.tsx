import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Download, Mail, Sparkles } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import profilePhoto from '@/assets/shubham-prajapati.jpg';
import { MagneticWrap } from '@/components/common/MagneticButton';
import { personalInfo } from '@/data';
import { useTypingEffect } from '@/hooks/useTypingEffect';
import { downloadResumePdf } from '@/utils/download';

export function HeroSection() {
  const prefersReduced = useReducedMotion();
  const [spotlight, setSpotlight] = useState({ x: 50, y: 35 });
  const typedRole = useTypingEffect({ words: personalInfo.animatedRoles });

  const handleMouseMove = (event: React.MouseEvent<HTMLElement>) => {
    if (prefersReduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden border-b border-white/10 pt-10 pb-16 sm:pt-16 sm:pb-24"
    >
      {/* Interactive cursor-reactive subtle background highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-500"
        style={{
          background: `radial-gradient(650px circle at ${spotlight.x}% ${spotlight.y}%, rgba(163, 255, 18, 0.08), transparent 45%)`,
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left Copy Column */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6 lg:col-span-7"
        >
          {/* Availability Pill */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-obsidian-900/90 px-3.5 py-1.5 text-xs font-medium text-zinc-200 shadow-card">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              {personalInfo.availability.isOpen && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-neon opacity-70" />
              )}
              <span
                className={`relative inline-flex h-2.5 w-2.5 rounded-full ${
                  personalInfo.availability.isOpen ? 'bg-lime-neon' : 'bg-zinc-500'
                }`}
              />
            </span>
            <span>{personalInfo.availability.label}</span>
          </div>

          <div className="space-y-3">
            <p className="font-mono text-sm font-medium text-lime-neon sm:text-base">
              {personalInfo.greeting}
            </p>
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Building <span className="text-gradient-brand">Intelligent Digital</span> Experiences.
            </h1>
          </div>

          {/* Animated Role Line */}
          <div className="flex flex-wrap items-center gap-2 font-mono text-sm text-zinc-300 sm:text-base">
            <span className="text-zinc-500">&gt;_</span>
            <span>Aspiring</span>
            <span className="inline-flex min-w-[180px] items-center rounded-lg border border-purple-neon/30 bg-purple-neon/10 px-3 py-1 font-semibold text-purple-200">
              {typedRole}
              <span className="ml-1 inline-block h-4 w-0.5 animate-pulse bg-lime-neon" aria-hidden="true" />
            </span>
          </div>

          <p className="max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            {personalInfo.heroSubheading}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <MagneticWrap>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-2xl bg-lime-neon px-6 py-3.5 text-sm font-semibold text-obsidian-950 shadow-glow-lime transition-transform duration-200 hover:bg-lime-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-neon"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </MagneticWrap>

            <MagneticWrap>
              <button
                type="button"
                onClick={downloadResumePdf}
                className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-obsidian-900 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:border-lime-neon/50 hover:text-lime-neon focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-neon"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download Resume
              </button>
            </MagneticWrap>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-2xl border border-purple-neon/35 bg-purple-neon/10 px-5 py-3.5 text-sm font-semibold text-purple-200 transition-colors hover:bg-purple-neon/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-neon"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Let&apos;s Connect
            </Link>
          </div>
        </motion.div>

        {/* Right Portrait + Floating Tech Labels */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="relative mx-auto w-full max-w-md lg:col-span-5"
        >
          <div className="relative rounded-3xl border border-white/15 bg-obsidian-900/90 p-3 shadow-card">
            {/* Subtle glow behind portrait card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-2 -z-10 rounded-[2rem] bg-gradient-to-tr from-lime-neon/20 via-cyan-neon/15 to-purple-neon/20 blur-2xl"
            />

            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-obsidian-950">
              <img
                src={profilePhoto}
                alt="Portrait of Shubham Prajapati"
                width={360}
                height={450}
                loading="eager"
                className="h-full w-full object-cover object-top"
              />
              {/* Dark vignette overlay to integrate portrait smoothly into dark studio theme */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/15 to-transparent"
              />

              {/* Bottom caption inside frame */}
              <div className="absolute inset-x-3 bottom-3 rounded-xl border border-white/10 bg-obsidian-950/80 p-3 backdrop-blur-md">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-display text-sm font-semibold text-white">
                      {personalInfo.name}
                    </p>
                    <p className="text-xs text-zinc-400">
                      B.Tech CSE • Galgotias University
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full border border-lime-neon/35 bg-lime-neon/10 px-2.5 py-0.5 font-mono text-[10px] text-lime-neon">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    1st Year
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Technology Labels */}
          <div className="mt-4 flex flex-wrap justify-center gap-2 lg:mt-5">
            {personalInfo.floatingLabels.map((label, index) => (
              <span
                key={label}
                style={{ animationDelay: `${index * 0.4}s` }}
                className="rounded-xl border border-white/10 bg-obsidian-900/90 px-3 py-1.5 font-mono text-xs text-zinc-300 shadow-sm transition-colors hover:border-lime-neon/40 hover:text-lime-neon"
              >
                {label}
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <div className="mt-12 flex justify-center">
        <a
          href="#home-intro"
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-obsidian-900/70 px-4 py-1.5 font-mono text-[11px] uppercase tracking-widest text-zinc-400 transition-colors hover:border-lime-neon/40 hover:text-lime-neon"
        >
          <span>Scroll to explore</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
