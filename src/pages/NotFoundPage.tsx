import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { SeoHead } from '@/components/common/SeoHead';

export function NotFoundPage() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-28 text-center sm:px-6">
      <SeoHead title="Page Not Found" description="The requested portfolio route was not found." />
      <p className="font-mono text-sm text-lime-neon">404</p>
      <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">
        Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm text-zinc-400">
        The route you visited does not exist. Let&apos;s head back to the portfolio home page.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-lime-neon px-6 py-3 text-sm font-semibold text-obsidian-950 transition-colors hover:bg-lime-soft"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Home
      </Link>
    </section>
  );
}
