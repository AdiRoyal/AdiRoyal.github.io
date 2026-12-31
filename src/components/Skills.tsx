import { motion, useReducedMotion } from 'framer-motion';
import {
  CheckCircle2,
  Code2,
  Compass,
  Database,
  FileSpreadsheet,
  GitBranch,
  Globe,
  Layers,
  Sparkles,
  Terminal,
} from 'lucide-react';
import { portfolio } from '../data/portfolio';

function getGroupIcon(groupId: string) {
  if (groupId === 'core') {
    return <Terminal className="w-4 h-4 text-[#D97706] dark:text-[#F59E0B]" aria-hidden="true" />;
  }
  return <Compass className="w-4 h-4 text-[#D97706] dark:text-[#F59E0B]" aria-hidden="true" />;
}

function getSkillIcon(skill: string) {
  const lower = skill.toLowerCase();
  if (lower.includes('sql')) return <Database className="w-3.5 h-3.5" />;
  if (lower.includes('excel')) return <FileSpreadsheet className="w-3.5 h-3.5" />;
  if (lower.includes('git')) return <GitBranch className="w-3.5 h-3.5" />;
  if (lower.includes('html') || lower.includes('css')) return <Globe className="w-3.5 h-3.5" />;
  if (lower.includes('python') || lower.includes('java') || lower === 'c') {
    return <Code2 className="w-3.5 h-3.5" />;
  }
  if (lower.includes('google')) return <Sparkles className="w-3.5 h-3.5" />;
  return <Layers className="w-3.5 h-3.5" />;
}

export function Skills() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="skills" className="py-20 sm:py-24 px-5 sm:px-8 scroll-mt-20">
      <div className="mx-auto max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Animated Floating Laptop & Code Vector Scene */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 order-2 lg:order-1"
        >
          <div className="card-surface dot-pattern rounded-2xl p-6 sm:p-8">
            <svg
              viewBox="0 0 380 280"
              className="w-full h-auto"
              role="img"
              aria-label="Animated floating laptop showing structured code and query blocks"
            >
              <defs>
                <linearGradient id="screenAccent" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#EA580C" />
                </linearGradient>
              </defs>

              {/* Ground shadow ellipse */}
              <ellipse
                cx="190"
                cy="242"
                rx="112"
                ry="12"
                className="fill-zinc-900/10 dark:fill-black/50"
              />

              {/* Floating Laptop Assembly */}
              <motion.g
                animate={prefersReducedMotion ? undefined : { y: [-5, 5, -5] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                {/* Screen bezel */}
                <rect
                  x="62"
                  y="48"
                  width="256"
                  height="156"
                  rx="14"
                  className="fill-[#18181B] dark:fill-[#141416] stroke-zinc-900/30 dark:stroke-white/30"
                  strokeWidth="1.5"
                />
                {/* Screen inner surface */}
                <rect
                  x="76"
                  y="62"
                  width="228"
                  height="128"
                  rx="8"
                  fill="#0A0A0C"
                  className="stroke-white/10"
                  strokeWidth="1"
                />

                {/* Window control bar */}
                <rect x="88" y="74" width="38" height="4" rx="2" fill="#F59E0B" />
                <rect x="132" y="74" width="24" height="4" rx="2" fill="#52525B" />

                {/* Code lines */}
                <rect x="88" y="96" width="64" height="6" rx="3" fill="#F59E0B" fillOpacity="0.9" />
                <rect x="160" y="96" width="88" height="6" rx="3" fill="#A1A1AA" fillOpacity="0.55" />

                <rect x="104" y="114" width="96" height="6" rx="3" fill="#FAFAFA" fillOpacity="0.7" />
                <rect x="208" y="114" width="54" height="6" rx="3" fill="#EA580C" fillOpacity="0.85" />

                <rect x="104" y="132" width="44" height="6" rx="3" fill="#F59E0B" fillOpacity="0.7" />
                <rect x="156" y="132" width="110" height="6" rx="3" fill="#A1A1AA" fillOpacity="0.45" />

                <rect x="88" y="150" width="82" height="6" rx="3" fill="#FAFAFA" fillOpacity="0.55" />
                <rect x="178" y="150" width="64" height="6" rx="3" fill="#F59E0B" fillOpacity="0.8" />

                {/* Mini bar chart accent bottom-right of screen */}
                <rect x="256" y="166" width="8" height="14" rx="2" fill="#EA580C" fillOpacity="0.75" />
                <rect x="268" y="158" width="8" height="22" rx="2" fill="#F59E0B" />
                <rect x="280" y="162" width="8" height="18" rx="2" fill="#FAFAFA" fillOpacity="0.65" />

                {/* Laptop base */}
                <path
                  d="M42 204 H338 L322 222 H58 Z"
                  className="fill-zinc-300 dark:fill-[#1F1F22] stroke-zinc-900/20 dark:stroke-white/25"
                  strokeWidth="1.2"
                />
                <rect x="154" y="209" width="72" height="5" rx="2.5" fill="url(#screenAccent)" />
              </motion.g>

              {/* Floating code card top-left */}
              <motion.g
                animate={prefersReducedMotion ? undefined : { y: [4, -6, 4] }}
                transition={{ duration: 4.3, repeat: Infinity, ease: 'easeInOut' }}
              >
                <rect
                  x="18"
                  y="24"
                  width="86"
                  height="34"
                  rx="8"
                  className="fill-white dark:fill-[#141416] stroke-zinc-900/20 dark:stroke-white/25"
                  strokeWidth="1.2"
                />
                <text
                  x="61"
                  y="45"
                  textAnchor="middle"
                  className="fill-[#D97706] dark:fill-[#F59E0B]"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="JetBrains Mono, monospace"
                >
                  SELECT *
                </text>
              </motion.g>

              {/* Floating code card bottom-right */}
              <motion.g
                animate={prefersReducedMotion ? undefined : { y: [-4, 6, -4] }}
                transition={{ duration: 4.7, repeat: Infinity, ease: 'easeInOut' }}
              >
                <rect
                  x="276"
                  y="19"
                  width="86"
                  height="34"
                  rx="8"
                  className="fill-white dark:fill-[#141416] stroke-zinc-900/20 dark:stroke-white/25"
                  strokeWidth="1.2"
                />
                <text
                  x="319"
                  y="40"
                  textAnchor="middle"
                  className="fill-[#18181B] dark:fill-[#FAFAFA]"
                  fontSize="11"
                  fontWeight="600"
                  fontFamily="JetBrains Mono, monospace"
                >
                  def run():
                </text>
              </motion.g>
            </svg>

            <div className="mt-5 pt-4 border-t border-zinc-900/10 dark:border-white/10 flex items-center justify-between text-xs font-mono text-zinc-600 dark:text-[#A1A1AA]">
              <span>Practical Foundations</span>
              <span className="text-[#D97706] dark:text-[#F59E0B]">
                {portfolio.skills.sceneCaption}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Cleanly Grouped Skill Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 order-1 lg:order-2 space-y-7"
        >
          <div className="space-y-2.5">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B] dark:text-[#FAFAFA] [text-wrap:balance]">
              {portfolio.skills.title}
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-[#A1A1AA]">
              {portfolio.skills.subtitle}
            </p>
          </div>

          <div className="space-y-6">
            {portfolio.skills.groups.map((group) => (
              <div key={group.id} className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#18181B] dark:text-[#FAFAFA]">
                    {getGroupIcon(group.id)}
                    <span>{group.title}</span>
                  </div>
                  <span className="text-xs text-zinc-500 dark:text-[#71717A]">
                    {group.description}
                  </span>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-mono font-medium bg-white/85 dark:bg-white/[0.03] border border-zinc-900/15 dark:border-white/[0.14] text-[#18181B] dark:text-[#FAFAFA] hover:border-[#D97706] dark:hover:border-white hover:text-[#D97706] dark:hover:text-[#F59E0B] transition-colors"
                    >
                      <span className="text-[#D97706] dark:text-[#F59E0B]" aria-hidden="true">
                        {getSkillIcon(skill)}
                      </span>
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <ul className="space-y-3 pt-4 border-t border-zinc-900/10 dark:border-white/10">
            {portfolio.skills.highlights.map((highlight) => (
              <li
                key={highlight}
                className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-zinc-700 dark:text-[#A1A1AA]"
              >
                <CheckCircle2
                  className="w-4 h-4 mt-1 text-[#D97706] dark:text-[#F59E0B] shrink-0"
                  aria-hidden="true"
                />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
