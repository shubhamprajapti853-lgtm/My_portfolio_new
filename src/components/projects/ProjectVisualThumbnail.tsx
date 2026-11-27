import type { AccentTone, ProjectCategory } from '@/types/portfolio';
import { getAccentStyles } from '@/utils/accent';
import { cn } from '@/utils/cn';

interface ProjectVisualThumbnailProps {
  title: string;
  category: ProjectCategory;
  accent: AccentTone;
  subtitle?: string;
  className?: string;
}

export function ProjectVisualThumbnail({
  title,
  category,
  accent,
  subtitle,
  className,
}: ProjectVisualThumbnailProps) {
  const styles = getAccentStyles(accent);

  return (
    <div
      className={cn(
        'relative flex aspect-[16/9] w-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-obsidian-900 p-5',
        className,
      )}
    >
      {/* Subtle architectural radial glow */}
      <div
        aria-hidden="true"
        className={cn('pointer-events-none absolute inset-0 bg-gradient-to-br opacity-80', styles.glow)}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-dark bg-[size:22px_22px] opacity-40"
      />

      {/* Top mock bar */}
      <div className="relative z-10 flex items-center justify-between">
        <span
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px]',
            styles.badge,
          )}
        >
          <span className={cn('h-1.5 w-1.5 rounded-full', styles.dot)} aria-hidden="true" />
          {category}
        </span>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="h-2 w-2 rounded-full bg-white/20" />
        </div>
      </div>

      {/* Visual Nodes */}
      <div className="relative z-10 my-auto flex items-center justify-between gap-4 py-3">
        <div className="space-y-1.5">
          <p className="font-display text-base font-semibold leading-snug text-white line-clamp-2 sm:text-lg">
            {title}
          </p>
          {subtitle && <p className="text-xs text-zinc-400 line-clamp-1">{subtitle}</p>}
        </div>
        <svg
          width="54"
          height="54"
          viewBox="0 0 54 54"
          fill="none"
          aria-hidden="true"
          className="shrink-0 opacity-75"
        >
          <rect x="2" y="2" width="50" height="50" rx="12" stroke="currentColor" strokeOpacity="0.18" />
          <circle cx="17" cy="20" r="4" fill="#a3ff12" fillOpacity="0.85" />
          <circle cx="37" cy="18" r="4" fill="#22d3ee" fillOpacity="0.85" />
          <circle cx="28" cy="36" r="4" fill="#a855f7" fillOpacity="0.85" />
          <path d="M20.5 19.5L33 18.5M19 23.5L26 32.5M35 21.5L30 32.5" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.4" />
        </svg>
      </div>

      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-zinc-400">
        <span>Architecture Preview</span>
        <span>v1.0</span>
      </div>
    </div>
  );
}
