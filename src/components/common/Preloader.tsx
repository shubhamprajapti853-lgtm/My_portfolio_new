import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

const SESSION_KEY = 'sp_portfolio_intro_seen';

/**
 * Lightweight, brief animated preloader shown once per browser session.
 * Never blocks reduced-motion users or slows down repeat route transitions.
 */
export function Preloader() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return !window.sessionStorage.getItem(SESSION_KEY);
  });

  useEffect(() => {
    if (prefersReduced) {
      setVisible(false);
      return;
    }
    if (!visible) return;

    window.sessionStorage.setItem(SESSION_KEY, '1');
    const timer = window.setTimeout(() => setVisible(false), 520);
    return () => window.clearTimeout(timer);
  }, [visible, prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.28, ease: 'easeOut' }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-obsidian-950"
          aria-hidden="true"
        >
          <div className="flex flex-col items-center gap-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.25 }}
              className="flex h-14 w-14 items-center justify-center rounded-2xl border border-lime-neon/40 bg-obsidian-900 font-display text-xl font-bold text-lime-neon shadow-glow-lime"
            >
              SP
            </motion.div>
            <div className="h-0.5 w-32 overflow-hidden rounded-full bg-obsidian-800">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.45, ease: 'easeInOut' }}
                className="h-full w-full bg-gradient-to-r from-lime-neon via-cyan-neon to-purple-neon"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
