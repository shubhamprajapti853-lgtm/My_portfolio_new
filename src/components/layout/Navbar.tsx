import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FileText, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { personalInfo } from '@/data';
import { cn } from '@/utils/cn';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Skills', to: '/skills' },
  { label: 'Projects', to: '/projects' },
  { label: 'Experience', to: '/experience' },
  { label: 'Certifications', to: '/certifications' },
  { label: 'Contact', to: '/contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        scrolled
          ? 'border-b border-white/10 bg-obsidian-950/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-obsidian-950/40 backdrop-blur-md',
      )}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* Brand */}
        <Link
          to="/"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-neon rounded-lg"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-lime-neon/35 bg-obsidian-900 font-display text-sm font-bold text-lime-neon transition-transform duration-200 group-hover:scale-105">
            SP
          </span>
          <div className="flex flex-col">
            <span className="font-display text-sm font-semibold tracking-tight text-white">
              {personalInfo.name}
            </span>
            <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
              Dev &amp; AI Portfolio
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                cn(
                  'relative rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-neon',
                  isActive ? 'text-lime-neon' : 'text-zinc-300 hover:text-white',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-x-2 -bottom-0.5 h-0.5 rounded-full bg-lime-neon"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </div>

        {/* Resume CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            to="/resume"
            className="hidden items-center gap-2 rounded-xl border border-lime-neon/40 bg-lime-neon/10 px-4 py-2 text-sm font-semibold text-lime-neon transition-all duration-200 hover:bg-lime-neon hover:text-obsidian-950 focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-neon sm:inline-flex"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            Resume
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-obsidian-900 text-zinc-200 transition-colors hover:border-lime-neon/40 hover:text-lime-neon focus:outline-none focus-visible:ring-2 focus-visible:ring-lime-neon lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-white/10 bg-obsidian-950/95 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    cn(
                      'rounded-xl px-4 py-2.5 text-sm font-medium transition-colors',
                      isActive
                        ? 'bg-lime-neon/10 text-lime-neon border border-lime-neon/25'
                        : 'text-zinc-300 hover:bg-white/5 hover:text-white',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <Link
                to="/resume"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-lime-neon px-4 py-2.5 text-sm font-semibold text-obsidian-950"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                View &amp; Download Resume
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
