import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatRelativeDate,
  getActiveSectionId,
  getInitialTheme,
  getLanguageColor,
  hasOptionalUrl,
  parseCachedRepos,
  serializeCachedRepos,
  shouldShowSocialLink,
  shouldShowSplashOverlay,
  validateContactForm,
} from './portfolioHelpers';

test('getInitialTheme defaults to dark and respects saved preference', () => {
  assert.equal(getInitialTheme(null), 'dark');
  assert.equal(getInitialTheme('unknown'), 'dark');
  assert.equal(getInitialTheme('light'), 'light');
  assert.equal(getInitialTheme('dark'), 'dark');
});

test('shouldShowSplashOverlay respects session flag and reduced motion', () => {
  assert.equal(shouldShowSplashOverlay(null, false), true);
  assert.equal(shouldShowSplashOverlay('1', false), false);
  assert.equal(shouldShowSplashOverlay('true', false), false);
  assert.equal(shouldShowSplashOverlay(null, true), false);
});

test('sessionStorage repo cache parses fresh payloads and rejects stale/corrupt data', () => {
  const now = 1_000_000;
  const ttl = 60_000;
  const serialized = serializeCachedRepos([{ id: 1, name: 'AdiRoyal' }], now);

  assert.deepEqual(parseCachedRepos(serialized, now + 5_000, ttl), [
    { id: 1, name: 'AdiRoyal' },
  ]);
  assert.equal(parseCachedRepos(serialized, now + 120_000, ttl), null);
  assert.equal(parseCachedRepos('{bad-json', now, ttl), null);
  assert.equal(parseCachedRepos(null, now, ttl), null);
});

test('shouldShowSocialLink and hasOptionalUrl hide empty strings', () => {
  assert.equal(shouldShowSocialLink('https://github.com/AdiRoyal'), true);
  assert.equal(hasOptionalUrl('https://payflowai-three.vercel.app'), true);
  assert.equal(hasOptionalUrl(''), false);
  assert.equal(hasOptionalUrl('   '), false);
  assert.equal(hasOptionalUrl(undefined), false);
});

test('getLanguageColor maps known languages and defaults cleanly', () => {
  assert.equal(getLanguageColor('Python'), '#3572A5');
  assert.equal(getLanguageColor(null), '#A1A1AA');
  assert.equal(getLanguageColor('OtherLang'), '#F59E0B');
});

test('formatRelativeDate formats timestamps cleanly', () => {
  const now = new Date('2026-12-31T12:00:00Z');
  assert.equal(formatRelativeDate('2026-12-31T11:59:50Z', now), 'Just now');
  assert.equal(formatRelativeDate('2026-12-31T11:45:00Z', now), '15 mins ago');
  assert.equal(formatRelativeDate('2026-12-31T09:00:00Z', now), '3 hours ago');
  assert.equal(formatRelativeDate('2026-12-29T12:00:00Z', now), '2 days ago');
  assert.equal(formatRelativeDate('bad', now), 'Recently updated');
});

test('validateContactForm enforces name, email, and message rules', () => {
  const empty = validateContactForm({ name: '', email: '', message: '' });
  assert.ok(empty.name && empty.email && empty.message);

  const valid = validateContactForm({
    name: 'Aditya',
    email: 'aditya@example.com',
    message: 'Let us collaborate on a data science project.',
  });
  assert.deepEqual(valid, {});
});

test('getActiveSectionId picks active section for current scroll offset', () => {
  const sections = [
    { id: 'skills', top: 600 },
    { id: 'education', top: 1300 },
    { id: 'projects', top: 1900 },
  ];
  assert.equal(getActiveSectionId(sections, 0), 'skills');
  assert.equal(getActiveSectionId(sections, 1200), 'education');
  assert.equal(getActiveSectionId(sections, 2200), 'projects');
});
