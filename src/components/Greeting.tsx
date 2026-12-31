import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, FolderGit2, Github, Linkedin, Mail } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { shouldShowSocialLink } from '../utils/portfolioHelpers';

function renderSocialIcon(iconName: string) {
  switch (iconName) {
    case 'github':
      return <Github className="w-[18px] h-[18px]" />;
    case 'linkedin':
      return <Linkedin className="w-[18px] h-[18px]" />;
    case 'mail':
      return <Mail className="w-[18px] h-[18px]" />;
    default:
      return <ArrowRight className="w-[18px] h-[18px]" />;
  }
}

export function Greeting() {
  const roles = portfolio.hero.roles;
  const prefersReducedMotion = useReducedMotion();

  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState(roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      const interval = window.setInterval(() => {
        setRoleIndex((prev) => {
          const next = (prev + 1) % roles.length;
          setDisplayedText(roles[next]);
          return next;
        });
      }, 3200);
      return () => window.clearInterval(interval);
    }

    const currentFull = roles[roleIndex];
    let timeout: number;

    if (!isDeleting && displayedText === currentFull) {
      timeout = window.setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayedText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      const delta = isDeleting ? 28 : 48;
      timeout = window.setTimeout(() => {
        setDisplayedText((prev) =>
          isDeleting
            ? currentFull.slice(0, prev.length - 1)
            : currentFull.slice(0, prev.length + 1)
        );
      }, delta);
    }

    return () => window.clearTimeout(timeout);
  }, [displayedText, isDeleting, prefersReducedMotion, roleIndex, roles]);

  const visibleSocials = portfolio.socialLinks.filter((link) =>
    shouldShowSocialLink(link.url)
  );

  return (
    <section
      id="top"
      className="relative pt-28 sm:pt-32 lg:pt-36 pb-20 sm:pb-24 px-5 sm:px-8"
    >
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Intro, Dynamic Role, Bio, Socials & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-5xl xl:text-[54px] font-bold tracking-tight text-[#18181B] dark:text-[#FAFAFA] leading-[1.12] [text-wrap:balance]">
              {portfolio.hero.greeting}{' '}
              <span className="animate-wave select-none" role="img" aria-label="waving hand">
                {portfolio.hero.waveEmoji}
              </span>
            </h1>

            <div className="h-8 flex items-center font-mono text-base sm:text-lg font-medium text-[#D97706] dark:text-[#F59E0B]">
              <span>{displayedText}</span>
              <span
                className="ml-0.5 inline-block w-[2px] h-5 bg-[#D97706] dark:bg-[#F59E0B]"
                aria-hidden="true"
              />
            </div>

            <p className="max-w-[54ch] text-base sm:text-[17px] leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
              {portfolio.hero.bio}
            </p>
          </div>

          {/* Social Icon Row */}
          {visibleSocials.length > 0 && (
            <div className="flex items-center gap-3 pt-1">
              {visibleSocials.map((social) => {
                const isExternal = social.url.startsWith('http');
                return (
                  <a
                    key={social.id}
                    href={social.url}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={`${social.label} (${social.handle})`}
                    title={`${social.label} · ${social.handle}`}
                    className="group relative w-11 h-11 rounded-full inline-flex items-center justify-center border border-zinc-900/15 dark:border-white/15 bg-white/80 dark:bg-white/[0.04] text-[#18181B] dark:text-[#FAFAFA] hover:text-[#D97706] dark:hover:text-[#F59E0B] hover:border-[#18181B] dark:hover:border-white hover:-translate-y-0.5 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
                  >
                    {renderSocialIcon(social.icon)}
                    <span className="pointer-events-none absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity text-[11px] font-mono whitespace-nowrap px-2 py-0.5 rounded bg-[#18181B] text-[#FAFAFA] dark:bg-[#FAFAFA] dark:text-[#0A0A0A]">
                      {social.label}
                    </span>
                  </a>
                );
              })}
            </div>
          )}

          {/* Primary & Secondary CTAs */}
          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <a
              href={portfolio.hero.primaryCta.href}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-xs sm:text-[13px] font-bold tracking-[0.05em] bg-[#F59E0B] hover:bg-[#EA580C] text-[#0A0A0A] border border-transparent hover:border-white/90 shadow-lg shadow-[#F59E0B]/15 hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
            >
              {portfolio.hero.primaryCta.label}
              <ArrowRight className="w-4 h-4" />
            </a>

            <a
              href={portfolio.hero.secondaryCta.href}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-xs sm:text-[13px] font-bold tracking-[0.05em] bg-transparent border border-[#18181B] dark:border-white text-[#18181B] dark:text-white hover:bg-[#18181B] hover:text-white dark:hover:bg-white dark:hover:text-[#0A0A0A] hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
            >
              <FolderGit2 className="w-4 h-4" />
              {portfolio.hero.secondaryCta.label}
            </a>
          </div>
        </motion.div>

        {/* Right Column: Looping Animated Geometric Vector Scene */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6"
        >
          <div className="card-surface dot-pattern rounded-2xl p-6 sm:p-8 flex items-center justify-center">
            <svg
              viewBox="0 0 420 340"
              className="w-full max-w-[440px] h-auto"
              role="img"
              aria-label="Animated geometric rings connecting Python, T-SQL, and GitHub"
            >
              <defs>
                <linearGradient id="amberGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#EA580C" />
                </linearGradient>
                <radialGradient id="amberGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.22" />
                  <stop offset="100%" stopColor="#F59E0B" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Soft ambient radial center */}
              <circle cx="210" cy="170" r="130" fill="url(#amberGlow)" />

              {/* Outer dashed orbit ring */}
              <g>
                {!prefersReducedMotion && (
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from="0 210 170"
                    to="360 210 170"
                    dur="36s"
                    repeatCount="indefinite"
                  />
                )}
                <circle
                  cx="210"
                  cy="170"
                  r="128"
                  fill="none"
                  className="stroke-zinc-400/50 dark:stroke-white/20"
                  strokeWidth="1.2"
                  strokeDasharray="6 8"
                />
                <circle cx="210" cy="42" r="5" fill="#F59E0B" />
                <circle cx="338" cy="170" r="3.5" className="fill-zinc-700 dark:fill-white/75" />
                <circle cx="82" cy="170" r="3.5" fill="#EA580C" />
              </g>

              {/* Inner rotating ring */}
              <g>
                {!prefersReducedMotion && (
                  <animateTransform
                    attributeName="transform"
                    type="rotate"
                    from="360 210 170"
                    to="0 210 170"
                    dur="24s"
                    repeatCount="indefinite"
                  />
                )}
                <circle
                  cx="210"
                  cy="170"
                  r="86"
                  fill="none"
                  stroke="url(#amberGrad)"
                  strokeOpacity="0.55"
                  strokeWidth="1.5"
                />
                <rect
                  x="204"
                  y="78"
                  width="12"
                  height="12"
                  rx="2"
                  fill="#F59E0B"
                  transform="rotate(45 210 84)"
                />
              </g>

              {/* Central geometric diamond */}
              <motion.g
                animate={prefersReducedMotion ? undefined : { y: [-5, 5, -5] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              >
                <rect
                  x="166"
                  y="126"
                  width="88"
                  height="88"
                  rx="16"
                  transform="rotate(45 210 170)"
                  className="fill-[#18181B] dark:fill-[#121214]"
                  stroke="url(#amberGrad)"
                  strokeWidth="2.5"
                />
                <rect
                  x="180"
                  y="140"
                  width="60"
                  height="60"
                  rx="10"
                  transform="rotate(45 210 170)"
                  fill="none"
                  className="stroke-white/30"
                  strokeWidth="1"
                />
                <text
                  x="210"
                  y="165"
                  textAnchor="middle"
                  fill="#F59E0B"
                  fontSize="14"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  &lt;A/&gt;
                </text>
                <text
                  x="210"
                  y="185"
                  textAnchor="middle"
                  fill="#FAFAFA"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="0.14em"
                >
                  {portfolio.hero.sceneLabels.centerLabel}
                </text>
              </motion.g>

              {/* Floating Skill Node: Top Right */}
              <motion.g
                animate={prefersReducedMotion ? undefined : { y: [-6, 4, -6] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              >
                <rect
                  x="284"
                  y="54"
                  width="104"
                  height="38"
                  rx="10"
                  className="fill-white dark:fill-[#141416] stroke-zinc-900/20 dark:stroke-white/25"
                  strokeWidth="1.2"
                />
                <text
                  x="336"
                  y="78"
                  textAnchor="middle"
                  className="fill-[#18181B] dark:fill-[#FAFAFA]"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {portfolio.hero.sceneLabels.topBadge}
                </text>
              </motion.g>

              {/* Floating Skill Node: Left */}
              <motion.g
                animate={prefersReducedMotion ? undefined : { y: [5, -5, 5] }}
                transition={{ duration: 4.9, repeat: Infinity, ease: 'easeInOut' }}
              >
                <rect
                  x="28"
                  y="148"
                  width="96"
                  height="38"
                  rx="10"
                  className="fill-white dark:fill-[#141416] stroke-zinc-900/20 dark:stroke-white/25"
                  strokeWidth="1.2"
                />
                <text
                  x="76"
                  y="172"
                  textAnchor="middle"
                  className="fill-[#D97706] dark:fill-[#F59E0B]"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {portfolio.hero.sceneLabels.leftBadge}
                </text>
              </motion.g>

              {/* Floating Skill Node: Bottom Right */}
              <motion.g
                animate={prefersReducedMotion ? undefined : { y: [4, -6, 4] }}
                transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <rect
                  x="282"
                  y="246"
                  width="104"
                  height="38"
                  rx="10"
                  className="fill-white dark:fill-[#141416] stroke-zinc-900/20 dark:stroke-white/25"
                  strokeWidth="1.2"
                />
                <text
                  x="334"
                  y="270"
                  textAnchor="middle"
                  className="fill-[#18181B] dark:fill-[#FAFAFA]"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {portfolio.hero.sceneLabels.bottomBadge}
                </text>
              </motion.g>
            </svg>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
