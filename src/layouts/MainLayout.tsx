import { useEffect, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { CustomCursor } from '@/components/common/CustomCursor';
import { Preloader } from '@/components/common/Preloader';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';

interface MainLayoutProps {
  children: ReactNode;
}

export function MainLayout({ children }: MainLayoutProps) {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <div className="relative flex min-h-screen flex-col bg-obsidian-950 text-zinc-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-lg focus:bg-lime-neon focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-obsidian-950"
      >
        Skip to content
      </a>

      <Preloader />
      <CustomCursor />

      {/* Subtle global grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-grid-dark bg-[size:44px_44px] opacity-55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-hero-radial opacity-80"
      />

      <Navbar />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
    </div>
  );
}
