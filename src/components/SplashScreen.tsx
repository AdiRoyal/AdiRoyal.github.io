import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { portfolio } from '../data/portfolio';
import { shouldShowSplashOverlay } from '../utils/portfolioHelpers';

/**
 * Non-blocking SplashScreen overlay rendered above the already-mounted app.
 * Uses Framer Motion for a crisp white rotating/pulsing diamond centerpiece
 * above `< AdityaRoyal />` with an amber-orange (#F59E0B) accent dot and
 * underline. Plays once per session, dismisses on click/Escape, and skips
 * automatically when `prefers-reduced-motion` is enabled.
 */
export function SplashScreen() {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') {
      return false;
    }
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seen: string | null = null;
    try {
      seen = window.sessionStorage.getItem('adiroyal_splash_seen');
    } catch {
      seen = null;
    }
    return shouldShowSplashOverlay(seen, reducedMotion);
  });

  useEffect(() => {
    if (!visible) {
      return;
    }

    try {
      window.sessionStorage.setItem('adiroyal_splash_seen', 'true');
    } catch {
      // Ignore storage restrictions
    }

    const timer = window.setTimeout(() => {
      setVisible(false);
    }, portfolio.theme.splashDurationMs);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setVisible(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Welcome splash screen"
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          onClick={() => setVisible(false)}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1C1C1E] px-6 cursor-pointer select-none"
        >
          {/* Crisp white rotating & pulsing geometric diamond / cube (Framer Motion) */}
          <motion.div
            aria-hidden="true"
            initial={{ rotate: 45, scale: 0.9, opacity: 0.85 }}
            animate={{
              rotate: [45, 225, 405],
              scale: [0.92, 1.08, 0.92],
              opacity: [0.9, 1, 0.9],
            }}
            transition={{
              duration: 1.4,
              ease: 'easeInOut',
              repeat: Infinity,
            }}
            className="relative mb-8 flex h-12 w-12 items-center justify-center rounded-md border-2 border-white bg-white/[0.04] shadow-[0_0_24px_rgba(255,255,255,0.12)]"
          >
            <div className="h-4 w-4 rounded-[2px] border border-white/80 bg-white/90" />
          </motion.div>

          {/* Cursive signature mark with #F59E0B amber-orange accent dot & underline */}
          <div className="flex flex-col items-center gap-2.5 text-center">
            <div className="flex items-center justify-center gap-2 text-white">
              <span className="font-mono text-lg text-[#F59E0B]">&lt;</span>
              <span className="font-signature text-3xl sm:text-4xl tracking-wide leading-none">
                {portfolio.meta.signature}
              </span>
              <span className="font-mono text-lg text-[#F59E0B]">/&gt;</span>
              <span
                className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-[#F59E0B]"
                aria-hidden="true"
              />
            </div>
            <div className="h-[2px] w-24 rounded-full bg-gradient-to-r from-transparent via-[#F59E0B] to-transparent" />
          </div>

          <p className="mt-8 font-mono text-xs text-zinc-500 tracking-wide">
            Click anywhere to skip
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
