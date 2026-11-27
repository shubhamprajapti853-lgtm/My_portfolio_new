import { Info } from 'lucide-react';

interface EditableNoticeBannerProps {
  fileHint: string;
  description: string;
}

export function EditableNoticeBanner({ fileHint, description }: EditableNoticeBannerProps) {
  return (
    <div className="flex items-start gap-3 rounded-2xl border border-cyan-neon/25 bg-cyan-neon/5 px-4 py-3 text-xs text-zinc-300 sm:text-sm">
      <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-neon" aria-hidden="true" />
      <p className="leading-relaxed">
        {description}{' '}
        <span className="font-mono text-xs text-cyan-300">({fileHint})</span>
      </p>
    </div>
  );
}
