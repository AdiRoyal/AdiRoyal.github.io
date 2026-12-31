import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { getActiveSectionId, type ThemeMode } from '../utils/portfolioHelpers';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 34,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      if (y < 220) {
        setActiveSection('');
        return;
      }

      const nearBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveSection(portfolio.navLinks[portfolio.navLinks.length - 1].id);
        return;
      }

      const offsets = portfolio.navLinks
        .map((link) => {
          const el = document.getElementById(link.id);
          return el ? { id: link.id, top: el.offsetTop } : null;
        })
        .filter((item): item is { id: string; top: number } => item !== null);

      setActiveSection(getActiveSectionId(offsets, y, 180));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!drawerOpen) {
      return;
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const isDark = theme === 'dark';

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          scrolled
            ? 'bg-white/85 dark:bg-[#0d0d0f]/82 backdrop-blur-md border-b border-zinc-900/10 dark:border-white/[0.12]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        {/* Amber-to-orange scroll progress hairline */}
        <motion.div
          style={{ scaleX: smoothProgress }}
          className="h-[2px] w-full origin-left bg-gradient-to-r from-[#F59E0B] to-[#EA580C]"
          aria-hidden="true"
        />

        <div className="mx-auto max-w-6xl px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          {/* Left: Cursive signature mark */}
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 text-[#18181B] dark:text-[#FAFAFA] hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B] rounded-sm"
            aria-label={portfolio.meta.fullName}
          >
            <span className="font-mono text-sm text-[#D97706] dark:text-[#F59E0B]">&lt;</span>
            <span className="font-signature text-[22px] sm:text-2xl leading-none tracking-wide">
              {portfolio.meta.signature}
            </span>
            <span className="font-mono text-sm text-[#D97706] dark:text-[#F59E0B]">/&gt;</span>
          </a>

          {/* Center/Right: Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {portfolio.navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F59E0B] rounded-sm ${
                    isActive
                      ? 'text-[#D97706] dark:text-[#F59E0B]'
                      : 'text-zinc-600 dark:text-[#A1A1AA] hover:text-[#18181B] dark:hover:text-[#FAFAFA]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-underline"
                      className="absolute inset-x-0 -bottom-[2px] h-[2px] rounded-full bg-gradient-to-r from-[#F59E0B] to-[#EA580C]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Far Right: Pill Theme Switch + Mobile Drawer Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              role="switch"
              aria-checked={isDark}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              onClick={onToggleTheme}
              className="relative w-14 h-8 rounded-full p-1 inline-flex items-center border border-zinc-900/20 dark:border-white/20 bg-zinc-200 dark:bg-white/[0.08] hover:border-[#D97706] dark:hover:border-[#F59E0B] transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
            >
              <Sun
                className={`w-3.5 h-3.5 ml-0.5 transition-opacity ${
                  isDark ? 'text-zinc-500 opacity-50' : 'text-[#D97706] opacity-100'
                }`}
                aria-hidden="true"
              />
              <Moon
                className={`w-3.5 h-3.5 ml-auto mr-0.5 transition-opacity ${
                  isDark ? 'text-[#F59E0B] opacity-100' : 'text-zinc-400 opacity-50'
                }`}
                aria-hidden="true"
              />
              <motion.span
                layout
                transition={{ type: 'spring', stiffness: 460, damping: 32 }}
                className={`absolute top-1 w-6 h-6 rounded-full shadow-sm inline-flex items-center justify-center ${
                  isDark
                    ? 'right-1 bg-[#F59E0B] text-[#0A0A0A]'
                    : 'left-1 bg-[#18181B] text-[#FAFAFA]'
                }`}
                aria-hidden="true"
              >
                {isDark ? <Moon className="w-3.5 h-3.5" /> : <Sun className="w-3.5 h-3.5" />}
              </motion.span>
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden w-10 h-10 rounded-lg inline-flex items-center justify-center border border-zinc-900/15 dark:border-white/20 bg-white/80 dark:bg-white/[0.04] text-[#18181B] dark:text-[#FAFAFA] hover:border-[#D97706] dark:hover:border-white transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Slide-Over Mobile Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <div className="fixed inset-0 z-[70] lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setDrawerOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-xs"
              aria-hidden="true"
            />

            <motion.aside
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 360, damping: 36 }}
              className="absolute top-0 right-0 bottom-0 w-[82vw] max-w-xs bg-[#F4F4F5] dark:bg-[#121214] border-l border-zinc-900/15 dark:border-white/15 shadow-2xl flex flex-col p-6"
            >
              <div className="flex items-center justify-between pb-6 border-b border-zinc-900/10 dark:border-white/10">
                <div className="inline-flex items-center gap-1.5 text-[#18181B] dark:text-[#FAFAFA]">
                  <span className="font-mono text-sm text-[#D97706] dark:text-[#F59E0B]">&lt;</span>
                  <span className="font-signature text-2xl leading-none">
                    {portfolio.meta.signature}
                  </span>
                  <span className="font-mono text-sm text-[#D97706] dark:text-[#F59E0B]">/&gt;</span>
                </div>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-10 h-10 rounded-lg inline-flex items-center justify-center border border-zinc-900/15 dark:border-white/15 text-[#18181B] dark:text-[#FAFAFA] hover:border-[#D97706] dark:hover:border-[#F59E0B] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav aria-label="Mobile links" className="flex flex-col gap-1.5 py-6">
                {portfolio.navLinks.map((link) => {
                  const isActive = activeSection === link.id;
                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={() => setDrawerOpen(false)}
                      className={`px-4 py-3.5 rounded-xl text-[15px] font-medium transition-colors border ${
                        isActive
                          ? 'bg-[#F59E0B]/12 border-[#F59E0B]/40 text-[#D97706] dark:text-[#F59E0B]'
                          : 'border-transparent text-zinc-700 dark:text-[#A1A1AA] hover:text-[#18181B] dark:hover:text-[#FAFAFA] hover:bg-zinc-900/5 dark:hover:bg-white/[0.04]'
                      }`}
                    >
                      {link.label}
                    </a>
                  );
                })}
              </nav>

              <div className="mt-auto pt-5 border-t border-zinc-900/10 dark:border-white/10 text-xs font-mono text-zinc-500 dark:text-[#71717A]">
                {portfolio.meta.locationShort}
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
