export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export type ThemeMode = 'dark' | 'light';

export interface CachedPayload<T> {
  savedAt: number;
  data: T;
}

export function getInitialTheme(
  storedValue: string | null | undefined,
  fallback: ThemeMode = 'dark'
): ThemeMode {
  if (storedValue === 'light' || storedValue === 'dark') {
    return storedValue;
  }
  return fallback;
}

export function shouldShowSocialLink(url: string | null | undefined): boolean {
  return typeof url === 'string' && url.trim().length > 0;
}

export function hasOptionalUrl(url: string | null | undefined): boolean {
  return typeof url === 'string' && url.trim().length > 0;
}

export function shouldShowSplashOverlay(
  seenFlag: string | null | undefined,
  prefersReducedMotion: boolean
): boolean {
  if (prefersReducedMotion) {
    return false;
  }
  return seenFlag !== '1' && seenFlag !== 'true';
}

export function parseCachedRepos<T>(
  rawJson: string | null | undefined,
  nowMs: number,
  ttlMs: number
): T[] | null {
  if (!rawJson) {
    return null;
  }
  try {
    const parsed = JSON.parse(rawJson) as CachedPayload<T[]>;
    if (
      !parsed ||
      typeof parsed.savedAt !== 'number' ||
      !Array.isArray(parsed.data)
    ) {
      return null;
    }
    if (nowMs - parsed.savedAt > ttlMs) {
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

export function serializeCachedRepos<T>(data: T[], nowMs: number): string {
  const payload: CachedPayload<T[]> = { savedAt: nowMs, data };
  return JSON.stringify(payload);
}

const LANGUAGE_COLOR_MAP: Record<string, string> = {
  Python: '#3572A5',
  TypeScript: '#3178C6',
  JavaScript: '#F1E05A',
  HTML: '#E34C26',
  CSS: '#563D7C',
  Java: '#B07219',
  C: '#78716C',
  'C++': '#F34B7D',
  R: '#198CE7',
  SQL: '#F59E0B',
  TSQL: '#EA580C',
  Shell: '#89E051',
  'Jupyter Notebook': '#DA5B0B',
};

export function getLanguageColor(language: string | null | undefined): string {
  if (!language) {
    return '#A1A1AA';
  }
  return LANGUAGE_COLOR_MAP[language] ?? '#F59E0B';
}

export function formatRelativeDate(
  isoDate: string | null | undefined,
  now: Date = new Date()
): string {
  if (!isoDate) {
    return 'Recently updated';
  }
  const updated = new Date(isoDate);
  if (Number.isNaN(updated.getTime())) {
    return 'Recently updated';
  }

  const diffMs = Math.max(0, now.getTime() - updated.getTime());
  const diffMinutes = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMinutes < 1) {
    return 'Just now';
  }
  if (diffMinutes < 60) {
    return diffMinutes === 1 ? '1 min ago' : `${diffMinutes} mins ago`;
  }
  if (diffHours < 24) {
    return diffHours === 1 ? '1 hour ago' : `${diffHours} hours ago`;
  }
  if (diffDays < 30) {
    return diffDays === 1 ? '1 day ago' : `${diffDays} days ago`;
  }

  const diffMonths = Math.floor(diffDays / 30);
  if (diffMonths < 12) {
    return diffMonths === 1 ? '1 month ago' : `${diffMonths} months ago`;
  }

  const diffYears = Math.floor(diffDays / 365);
  return diffYears === 1 ? '1 year ago' : `${diffYears} years ago`;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please write a short message (at least 10 characters).';
  }

  return errors;
}

export function getActiveSectionId(
  offsets: Array<{ id: string; top: number }>,
  scrollY: number,
  viewportOffset: number = 180
): string {
  if (offsets.length === 0) {
    return '';
  }
  const probe = scrollY + viewportOffset;
  let current = offsets[0].id;
  for (const section of offsets) {
    if (section.top <= probe) {
      current = section.id;
    }
  }
  return current;
}
