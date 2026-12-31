import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { portfolio } from './data/portfolio';
import { getInitialTheme, type ThemeMode } from './utils/portfolioHelpers';
import { ScrollBackdrop } from './components/ScrollBackdrop';
import { SplashScreen } from './components/SplashScreen';
import { Navbar } from './components/Navbar';
import { Greeting } from './components/Greeting';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { Projects } from './components/Projects';
import { OpenSource } from './components/OpenSource';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = window.localStorage.getItem(portfolio.theme.storageKey);
      return getInitialTheme(saved, portfolio.theme.defaultMode as ThemeMode);
    } catch {
      return portfolio.theme.defaultMode as ThemeMode;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(portfolio.theme.storageKey, theme);
    } catch {
      // Ignore restricted storage environments
    }
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <MotionConfig reducedMotion="user">
      {/* GPU-composited vertical charcoal-to-black scroll backdrop */}
      <ScrollBackdrop />

      {/* Full portfolio mounts immediately underneath so splash never blocks first paint */}
      <div className="relative z-10 min-h-screen text-[#18181B] dark:text-[#FAFAFA] overflow-x-clip">
        <Navbar theme={theme} onToggleTheme={handleToggleTheme} />
        <main>
          <Greeting />
          <Skills />
          <Education />
          <Projects />
          <OpenSource />
          <Certifications />
          <Contact />
        </main>
      </div>

      {/* Non-blocking, session-gated splash screen */}
      <SplashScreen />
    </MotionConfig>
  );
}
