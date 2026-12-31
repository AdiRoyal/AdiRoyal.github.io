import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, ExternalLink, Github, X } from 'lucide-react';
import { portfolio } from '../data/portfolio';
import { hasOptionalUrl } from '../utils/portfolioHelpers';

interface ProjectRecord {
  id: string;
  title: string;
  tagline: string;
  date: string;
  summary: string;
  problem: string;
  architectureHighlights: string[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectRecord | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const items = portfolio.projects.items as ProjectRecord[];

  const openDetails = (project: ProjectRecord, trigger: HTMLElement | null) => {
    lastTriggerRef.current = trigger;
    setSelectedProject(project);
  };

  const closeDetails = () => {
    setSelectedProject(null);
    window.setTimeout(() => {
      lastTriggerRef.current?.focus();
    }, 0);
  };

  useEffect(() => {
    if (!selectedProject) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus close button when dialog opens for keyboard accessibility
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeDetails();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedProject]);

  return (
    <>
      <section id="projects" className="py-20 sm:py-24 px-5 sm:px-8 scroll-mt-20">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B] dark:text-[#FAFAFA] [text-wrap:balance]">
              {portfolio.projects.title}
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 dark:text-[#A1A1AA]">
              {portfolio.projects.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {items.map((project, index) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.42,
                  delay: index * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="card-surface card-surface-hover card-sheen rounded-2xl p-6 sm:p-8 flex flex-col h-full"
              >
                <div className="flex items-center justify-between gap-3 text-xs font-mono text-zinc-500 dark:text-[#71717A] mb-3">
                  <span>{project.tagline}</span>
                  <span className="shrink-0 tabular-nums">{project.date}</span>
                </div>

                <h3 className="text-2xl font-bold tracking-tight text-[#18181B] dark:text-[#FAFAFA]">
                  {project.title}
                </h3>

                <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-zinc-600 dark:text-[#A1A1AA]">
                  {project.summary}
                </p>

                <div className="mt-5 pt-4 border-t border-zinc-900/10 dark:border-white/10 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-zinc-600 dark:text-[#A1A1AA]">
                  {project.stack.map((tech, idx) => (
                    <span key={tech} className="inline-flex items-center gap-2.5">
                      <span>{tech}</span>
                      {idx < project.stack.length - 1 && (
                        <span className="text-zinc-400 dark:text-zinc-600" aria-hidden="true">
                          /
                        </span>
                      )}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={(e) => openDetails(project, e.currentTarget)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-[#F59E0B] hover:bg-[#EA580C] text-[#0A0A0A] border border-transparent hover:border-white/80 hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
                  >
                    {portfolio.projects.detailsButtonLabel}
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>

                  {hasOptionalUrl(project.liveUrl) && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-transparent border border-[#18181B]/70 dark:border-white/70 text-[#18181B] dark:text-[#FAFAFA] hover:bg-[#18181B] hover:text-white dark:hover:bg-white dark:hover:text-[#0A0A0A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
                    >
                      Live Demo
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  )}

                  {hasOptionalUrl(project.repoUrl) && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold bg-transparent border border-zinc-900/20 dark:border-white/25 text-[#18181B] dark:text-[#FAFAFA] hover:border-[#D97706] dark:hover:border-[#F59E0B] hover:text-[#D97706] dark:hover:text-[#F59E0B] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
                    >
                      <Github className="w-4 h-4" />
                      Source Code
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Accessible Project Details Modal (Desktop) / Bottom Drawer (Mobile) */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center p-0 sm:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeDetails}
              className="fixed inset-0 bg-black/75 backdrop-blur-xs"
              aria-hidden="true"
            />

            {/* Dialog / Drawer Panel */}
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              aria-describedby="project-modal-summary"
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 32, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 w-full sm:max-w-2xl max-h-[90vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-[#FAFAFA] dark:bg-[#141416] border-t sm:border border-zinc-900/15 dark:border-white/20 shadow-2xl p-6 sm:p-8 space-y-6"
            >
              {/* Drag indicator for mobile drawer */}
              <div className="sm:hidden mx-auto w-12 h-1 rounded-full bg-zinc-300 dark:bg-white/20 -mt-2 mb-2" aria-hidden="true" />

              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#D97706] dark:text-[#F59E0B]">
                    <span>{selectedProject.tagline}</span>
                    <span className="text-zinc-400 dark:text-[#71717A]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-zinc-500 dark:text-[#71717A] tabular-nums">
                      {selectedProject.date}
                    </span>
                  </div>
                  <h3
                    id="project-modal-title"
                    className="text-2xl sm:text-3xl font-bold tracking-tight text-[#18181B] dark:text-[#FAFAFA]"
                  >
                    {selectedProject.title}
                  </h3>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeDetails}
                  aria-label="Close project details"
                  className="w-10 h-10 rounded-lg inline-flex items-center justify-center border border-zinc-900/15 dark:border-white/20 text-[#18181B] dark:text-[#FAFAFA] hover:border-[#D97706] dark:hover:border-white transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F59E0B]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-5">
                <div className="space-y-2">
                  <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-500 dark:text-[#71717A]">
                    Overview
                  </h4>
                  <p
                    id="project-modal-summary"
                    className="text-sm sm:text-[15px] leading-relaxed text-zinc-700 dark:text-[#A1A1AA]"
                  >
                    {selectedProject.summary}
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-500 dark:text-[#71717A]">
                    Problem &amp; Goal
                  </h4>
                  <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-700 dark:text-[#A1A1AA]">
                    {selectedProject.problem}
                  </p>
                </div>

                <div className="space-y-2.5">
                  <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-500 dark:text-[#71717A]">
                    Architecture Highlights
                  </h4>
                  <ul className="space-y-2">
                    {selectedProject.architectureHighlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-700 dark:text-[#FAFAFA]/90"
                      >
                        <Check
                          className="w-4 h-4 mt-1 text-[#D97706] dark:text-[#F59E0B] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-zinc-900/10 dark:border-white/10 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-mono text-zinc-600 dark:text-[#A1A1AA]">
                  {selectedProject.stack.map((tech, idx) => (
                    <span key={tech} className="inline-flex items-center gap-2.5">
                      <span>{tech}</span>
                      {idx < selectedProject.stack.length - 1 && (
                        <span className="text-zinc-400 dark:text-zinc-600" aria-hidden="true">
                          /
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                {hasOptionalUrl(selectedProject.liveUrl) && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold bg-[#F59E0B] hover:bg-[#EA580C] text-[#0A0A0A] border border-transparent hover:border-white/80 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
                  >
                    Live Demo
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}

                {hasOptionalUrl(selectedProject.repoUrl) && (
                  <a
                    href={selectedProject.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold bg-transparent border border-[#18181B] dark:border-white text-[#18181B] dark:text-white hover:bg-[#18181B] hover:text-white dark:hover:bg-white dark:hover:text-[#0A0A0A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
                  >
                    <Github className="w-4 h-4" />
                    Source Code
                  </a>
                )}

                <button
                  type="button"
                  onClick={closeDetails}
                  className="ml-auto px-4 py-2.5 rounded-lg text-sm font-medium text-zinc-600 dark:text-[#A1A1AA] hover:text-[#18181B] dark:hover:text-[#FAFAFA] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
