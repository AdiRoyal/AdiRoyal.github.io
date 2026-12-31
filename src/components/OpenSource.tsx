import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  BookMarked,
  GitFork,
  Github,
  Star,
} from 'lucide-react';
import { portfolio } from '../data/portfolio';
import {
  formatRelativeDate,
  getLanguageColor,
  parseCachedRepos,
  serializeCachedRepos,
} from '../utils/portfolioHelpers';

interface GithubRepo {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

type FetchState =
  | { status: 'loading' }
  | { status: 'ready'; repos: GithubRepo[] }
  | { status: 'error'; message: string };

export function OpenSource() {
  const [state, setState] = useState<FetchState>(() => {
    if (typeof window === 'undefined') {
      return { status: 'loading' };
    }
    try {
      const raw = window.sessionStorage.getItem(portfolio.openSource.cacheKey);
      const cached = parseCachedRepos<GithubRepo>(
        raw,
        Date.now(),
        portfolio.openSource.cacheTtlMs
      );
      if (cached) {
        return { status: 'ready', repos: cached };
      }
    } catch {
      // Ignore storage access errors
    }
    return { status: 'loading' };
  });

  useEffect(() => {
    if (state.status === 'ready') {
      return;
    }

    const controller = new AbortController();

    async function loadRepos() {
      try {
        const response = await fetch(portfolio.openSource.apiUrl, {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' },
        });

        if (!response.ok) {
          const isRateLimit = response.status === 403 || response.status === 429;
          throw new Error(
            isRateLimit
              ? 'GitHub API rate limit reached for this network.'
              : 'Unable to load public repositories right now.'
          );
        }

        const data = (await response.json()) as GithubRepo[];
        const trimmed = Array.isArray(data) ? data.slice(0, 6) : [];

        try {
          window.sessionStorage.setItem(
            portfolio.openSource.cacheKey,
            serializeCachedRepos(trimmed, Date.now())
          );
        } catch {
          // Ignore quota/storage errors
        }

        setState({ status: 'ready', repos: trimmed });
      } catch (err) {
        if ((err as Error).name === 'AbortError') return;
        setState({
          status: 'error',
          message:
            err instanceof Error
              ? err.message
              : 'Unable to fetch GitHub repositories at the moment.',
        });
      }
    }

    loadRepos();
    return () => controller.abort();
  }, [state.status]);

  return (
    <section id="open-source" className="py-20 sm:py-24 px-5 sm:px-8 scroll-mt-20">
      <div className="mx-auto max-w-6xl space-y-10">
        <div className="max-w-2xl space-y-2.5">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#18181B] dark:text-[#FAFAFA] [text-wrap:balance]">
            {portfolio.openSource.title}
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 dark:text-[#A1A1AA]">
            {portfolio.openSource.subtitle}
          </p>
        </div>

        {/* Loading Skeleton */}
        {state.status === 'loading' && (
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
            aria-label="Loading GitHub repositories"
          >
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="card-surface rounded-2xl p-6 space-y-4 animate-pulse"
              >
                <div className="h-5 w-2/3 rounded bg-zinc-200 dark:bg-white/10" />
                <div className="space-y-2">
                  <div className="h-3.5 w-full rounded bg-zinc-200 dark:bg-white/10" />
                  <div className="h-3.5 w-4/5 rounded bg-zinc-200 dark:bg-white/10" />
                </div>
                <div className="pt-3 flex items-center justify-between">
                  <div className="h-3.5 w-20 rounded bg-zinc-200 dark:bg-white/10" />
                  <div className="h-3.5 w-16 rounded bg-zinc-200 dark:bg-white/10" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Fallback UI on Error / Rate Limit */}
        {state.status === 'error' && (
          <div className="card-surface rounded-2xl p-8 sm:p-10 text-center space-y-4 max-w-xl mx-auto">
            <div className="w-12 h-12 rounded-xl mx-auto bg-[#F59E0B]/12 border border-[#F59E0B]/30 text-[#D97706] dark:text-[#F59E0B] inline-flex items-center justify-center">
              <AlertCircle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-semibold text-[#18181B] dark:text-[#FAFAFA]">
              Live GitHub feed temporarily unavailable
            </h3>
            <p className="text-sm text-zinc-600 dark:text-[#A1A1AA]">{state.message}</p>
            <div className="pt-2">
              <a
                href={portfolio.openSource.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold bg-[#F59E0B] hover:bg-[#EA580C] text-[#0A0A0A] transition-colors"
              >
                <Github className="w-4 h-4" />
                Visit github.com/{portfolio.meta.githubUsername}
              </a>
            </div>
          </div>
        )}

        {/* Empty State */}
        {state.status === 'ready' && state.repos.length === 0 && (
          <div className="card-surface rounded-2xl p-8 text-center text-sm text-zinc-600 dark:text-[#A1A1AA]">
            No public repositories found yet. Visit{' '}
            <a
              href={portfolio.openSource.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D97706] dark:text-[#F59E0B] underline underline-offset-4"
            >
              GitHub
            </a>
            .
          </div>
        )}

        {/* Repo Cards Grid */}
        {state.status === 'ready' && state.repos.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
            {state.repos.map((repo, index) => {
              const langColor = getLanguageColor(repo.language);
              return (
                <motion.a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group card-surface card-surface-hover rounded-2xl p-6 flex flex-col h-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <BookMarked
                        className="w-4 h-4 text-[#D97706] dark:text-[#F59E0B] shrink-0"
                        aria-hidden="true"
                      />
                      <h3 className="font-mono text-[15px] font-semibold text-[#18181B] dark:text-[#FAFAFA] group-hover:text-[#D97706] dark:group-hover:text-[#F59E0B] transition-colors truncate">
                        {repo.name}
                      </h3>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-zinc-400 dark:text-[#71717A] group-hover:text-[#D97706] dark:group-hover:text-[#F59E0B] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-[#A1A1AA] line-clamp-3">
                    {repo.description?.trim()
                      ? repo.description
                      : portfolio.openSource.emptyDescriptionFallback}
                  </p>

                  <div className="mt-auto pt-5 flex items-center justify-between gap-3 text-xs text-zinc-500 dark:text-[#71717A]">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span className="inline-flex items-center gap-1.5 min-w-0">
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0"
                          style={{ backgroundColor: langColor }}
                          aria-hidden="true"
                        />
                        <span className="truncate font-mono text-zinc-700 dark:text-[#A1A1AA]">
                          {repo.language ?? 'Code'}
                        </span>
                      </span>

                      <span
                        className="inline-flex items-center gap-1 tabular-nums shrink-0"
                        aria-label={`${repo.stargazers_count} stars`}
                      >
                        <Star className="w-3.5 h-3.5" aria-hidden="true" />
                        {repo.stargazers_count}
                      </span>

                      <span
                        className="inline-flex items-center gap-1 tabular-nums shrink-0"
                        aria-label={`${repo.forks_count} forks`}
                      >
                        <GitFork className="w-3.5 h-3.5" aria-hidden="true" />
                        {repo.forks_count}
                      </span>
                    </div>

                    <span className="whitespace-nowrap shrink-0 tabular-nums text-[11px] font-mono">
                      {formatRelativeDate(repo.updated_at)}
                    </span>
                  </div>
                </motion.a>
              );
            })}
          </div>
        )}

        {/* Centered MORE PROJECTS button */}
        <div className="pt-2 flex justify-center">
          <a
            href={portfolio.openSource.moreReposUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg text-xs sm:text-[13px] font-bold tracking-[0.05em] bg-transparent border border-[#18181B] dark:border-white text-[#18181B] dark:text-white hover:bg-[#18181B] hover:text-white dark:hover:bg-white dark:hover:text-[#0A0A0A] hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
          >
            <Github className="w-4 h-4" />
            {portfolio.openSource.moreButtonLabel}
          </a>
        </div>
      </div>
    </section>
  );
}
