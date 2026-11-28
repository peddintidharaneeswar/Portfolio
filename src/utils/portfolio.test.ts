import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS } from '../data/portfolioData';
import {
  calculateReadingProgress,
  clampVelocityOffset,
  DEFAULT_SECTION_CARD_ORDER,
  detectScrollDirection,
  filterProjects,
  formatAcademicStanding,
  formatMilestoneCounter,
  getCardAnimationProfile,
  getNextTheme,
  getProjectCategoryCounts,
  getThemeGradientBackground,
  moveSectionCard,
  parseStoredTheme,
  reorderSectionCards,
  stepMilestoneIndex,
  validateContactForm,
} from './portfolio';

test('filterProjects returns all projects when category is All', () => {
  const result = filterProjects(PROJECTS, 'All');
  assert.equal(result.length, PROJECTS.length);
});

test('filterProjects narrows down projects by specific category', () => {
  const webProjects = filterProjects(PROJECTS, 'Web');
  assert.equal(webProjects.length, 1);
  assert.equal(webProjects[0].id, 'minimal-study-notes');

  const systemsProjects = filterProjects(PROJECTS, 'Systems & C');
  assert.equal(systemsProjects.length, 2);
  assert.ok(systemsProjects.every((p) => p.category === 'Systems & C'));
});

test('getProjectCategoryCounts computes accurate category totals', () => {
  const counts = getProjectCategoryCounts(PROJECTS);
  assert.equal(counts.All, 4);
  assert.equal(counts['Systems & C'], 2);
  assert.equal(counts.Web, 1);
  assert.equal(counts.Coursework, 1);
});

test('validateContactForm rejects empty or invalid inputs', () => {
  const invalid = validateContactForm({
    name: ' ',
    email: 'not-an-email',
    message: 'hi',
  });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.email);
  assert.ok(invalid.errors.message);
});

test('validateContactForm accepts well-formed inquiry input', () => {
  const valid = validateContactForm({
    name: 'Ananya Rao',
    email: 'ananya@example.com',
    message: 'Would love to collaborate on a first-year CSE mini project.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('formatAcademicStanding joins year and branch cleanly', () => {
  assert.equal(formatAcademicStanding('1st Year', 'CSE'), '1st Year · CSE');
});

test('theme helpers toggle cleanly and build top-to-bottom ash-to-black gradient', () => {
  assert.equal(getNextTheme('light'), 'ash-black');
  assert.equal(getNextTheme('ash-black'), 'light');
  assert.equal(parseStoredTheme('ash-black'), 'ash-black');
  assert.equal(parseStoredTheme('unknown'), 'light');

  const gradient = getThemeGradientBackground('ash-black');
  assert.ok(gradient.startsWith('linear-gradient(180deg,'));
  assert.ok(gradient.includes('#474A52 0%'));
  assert.ok(gradient.includes('#050507 100%'));
  assert.equal(getThemeGradientBackground('light'), '#FAFAFA');
});

test('calculateReadingProgress clamps scroll ratio cleanly and handles non-scrollable pages', () => {
  assert.equal(calculateReadingProgress(0, 2000, 1000), 0);
  assert.equal(calculateReadingProgress(500, 2000, 1000), 0.5);
  assert.equal(calculateReadingProgress(1000, 2000, 1000), 1);
  assert.equal(calculateReadingProgress(1400, 2000, 1000), 1);
  assert.equal(calculateReadingProgress(-50, 2000, 1000), 0);
  assert.equal(calculateReadingProgress(100, 800, 1000), 0);
});

test('detectScrollDirection identifies upward and downward swipes beyond threshold', () => {
  assert.equal(detectScrollDirection(100, 140), 'down');
  assert.equal(detectScrollDirection(240, 180), 'up');
  assert.equal(detectScrollDirection(100, 103), null);
  assert.equal(detectScrollDirection(100, 98), null);
  assert.equal(detectScrollDirection(100, 106, 6), 'down');
});

test('clampVelocityOffset scales and clamps swipe inertia safely', () => {
  assert.equal(clampVelocityOffset(0, 12, 0.01), 0);
  assert.equal(clampVelocityOffset(500, 12, 0.01), 5);
  assert.equal(clampVelocityOffset(3000, 12, 0.01), 12);
  assert.equal(clampVelocityOffset(-3000, 12, 0.01), -12);
  assert.equal(clampVelocityOffset(Number.NaN, 12, 0.01), 0);
});

test('moveSectionCard and reorderSectionCards update card sequence and respect bounds', () => {
  assert.deepEqual(
    moveSectionCard(DEFAULT_SECTION_CARD_ORDER, 'about', 'up'),
    ['about', 'coursework', 'projects', 'contact'],
  );
  assert.deepEqual(
    moveSectionCard(DEFAULT_SECTION_CARD_ORDER, 'about', 'down'),
    ['coursework', 'about', 'projects', 'contact'],
  );
  assert.deepEqual(
    moveSectionCard(DEFAULT_SECTION_CARD_ORDER, 'contact', 'down'),
    ['about', 'coursework', 'projects', 'contact'],
  );
  assert.deepEqual(
    reorderSectionCards(DEFAULT_SECTION_CARD_ORDER, 3, 1),
    ['about', 'contact', 'coursework', 'projects'],
  );
});

test('getCardAnimationProfile returns distinct unhurried spring motion signatures per ordered slot', () => {
  const profiles = [0, 1, 2, 3].map((idx) => getCardAnimationProfile(idx));
  assert.deepEqual(
    profiles.map((profile) => profile.id),
    ['slide', 'spring-lift', 'depth-scale', 'tilt-glide'],
  );
  for (const profile of profiles) {
    assert.equal(profile.transition.type, 'spring');
    assert.ok(profile.transition.stiffness <= 200);
    assert.ok(profile.transition.damping >= 20);
  }
  assert.equal(getCardAnimationProfile(4).id, 'slide');
});

test('stepMilestoneIndex and formatMilestoneCounter navigate milestone steps within bounds', () => {
  assert.equal(stepMilestoneIndex(0, 5, 'prev'), 0);
  assert.equal(stepMilestoneIndex(0, 5, 'next'), 1);
  assert.equal(stepMilestoneIndex(4, 5, 'next'), 4);
  assert.equal(stepMilestoneIndex(3, 5, 'prev'), 2);
  assert.equal(formatMilestoneCounter(0, 5), '01 / 05');
  assert.equal(formatMilestoneCounter(4, 5), '05 / 05');
  assert.equal(formatMilestoneCounter(0, 0), '00 / 00');
});




