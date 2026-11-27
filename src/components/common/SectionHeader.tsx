import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  action?: ReactNode;
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'left',
  action,
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between',
        align === 'center' && 'sm:flex-col sm:items-center text-center',
        className,
      )}
    >
      <div className={cn('space-y-3 max-w-2xl', align === 'center' && 'mx-auto')}>
        <div
          className={cn(
            'inline-flex items-center gap-2 rounded-full border border-lime-neon/25 bg-lime-neon/10 px-3 py-1 font-mono text-xs uppercase tracking-wider text-lime-neon',
          )}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-lime-neon" aria-hidden="true" />
          {eyebrow}
        </div>
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm leading-relaxed text-zinc-400 sm:text-base">{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
