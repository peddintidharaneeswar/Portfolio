import type { ProjectCategory, ProjectItem } from '../data/portfolioData';

export interface ContactFormInput {
  name: string;
  email: string;
  message: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategory,
): ProjectItem[] {
  if (category === 'All') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function getProjectCategoryCounts(
  projects: ProjectItem[],
): Record<ProjectCategory, number> {
  const counts: Record<ProjectCategory, number> = {
    All: projects.length,
    'Systems & C': 0,
    Web: 0,
    Coursework: 0,
  };

  for (const project of projects) {
    counts[project.category] += 1;
  }

  return counts;
}

export function validateContactForm(
  input: ContactFormInput,
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const message = input.message.trim();

  if (name.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (message.length < 10) {
    errors.message = 'Please write a short message (at least 10 characters).';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatAcademicStanding(year: string, branch: string): string {
  return `${year.trim()} · ${branch.trim()}`;
}

export type PortfolioTheme = 'light' | 'ash-black';

export function getNextTheme(current: PortfolioTheme): PortfolioTheme {
  return current === 'light' ? 'ash-black' : 'light';
}

export function parseStoredTheme(raw: string | null | undefined): PortfolioTheme {
  return raw === 'ash-black' ? 'ash-black' : 'light';
}

export function getThemeGradientBackground(theme: PortfolioTheme): string {
  if (theme === 'ash-black') {
    return 'linear-gradient(180deg, #474A52 0%, #32353B 24%, #1A1C20 58%, #050507 100%)';
  }
  return '#FAFAFA';
}

export function calculateReadingProgress(
  scrollY: number,
  scrollHeight: number,
  innerHeight: number,
): number {
  const scrollableDistance = scrollHeight - innerHeight;
  if (scrollableDistance <= 0) {
    return 0;
  }
  const ratio = scrollY / scrollableDistance;
  return Math.min(1, Math.max(0, ratio));
}

export type ScrollDirection = 'up' | 'down';

export function detectScrollDirection(
  previousY: number,
  currentY: number,
  threshold = 6,
): ScrollDirection | null {
  const delta = currentY - previousY;
  if (Math.abs(delta) < threshold) {
    return null;
  }
  return delta > 0 ? 'down' : 'up';
}

export function clampVelocityOffset(
  velocity: number,
  maxPx = 12,
  sensitivity = 0.01,
): number {
  if (!Number.isFinite(velocity) || maxPx <= 0) {
    return 0;
  }
  const scaled = velocity * sensitivity;
  return Math.max(-maxPx, Math.min(maxPx, scaled));
}

export type SectionCardId = 'about' | 'coursework' | 'projects' | 'contact';

export const DEFAULT_SECTION_CARD_ORDER: readonly SectionCardId[] = [
  'about',
  'coursework',
  'projects',
  'contact',
] as const;

export interface CardAnimationProfile {
  id: 'slide' | 'spring-lift' | 'depth-scale' | 'tilt-glide';
  label: string;
  initial: { opacity: number; x?: number; y?: number; scale?: number; rotate?: number };
  transition: {
    type: 'spring';
    stiffness: number;
    damping: number;
    mass?: number;
  };
}

export const UNHURRIED_SPRING_TRANSITION = {
  type: 'spring' as const,
  stiffness: 165,
  damping: 25,
  mass: 1.05,
};

const CARD_ANIMATION_PROFILES: readonly CardAnimationProfile[] = [
  {
    id: 'slide',
    label: 'Slide In',
    initial: { opacity: 0, x: -24, y: 10, scale: 0.985 },
    transition: { type: 'spring', stiffness: 165, damping: 24, mass: 1.05 },
  },
  {
    id: 'spring-lift',
    label: 'Spring Lift',
    initial: { opacity: 0, y: 28, scale: 0.965 },
    transition: { type: 'spring', stiffness: 175, damping: 24, mass: 1.05 },
  },
  {
    id: 'depth-scale',
    label: 'Depth Scale',
    initial: { opacity: 0, y: 16, scale: 0.945 },
    transition: { type: 'spring', stiffness: 160, damping: 25, mass: 1.05 },
  },
  {
    id: 'tilt-glide',
    label: 'Tilt Glide',
    initial: { opacity: 0, x: 24, y: 12, rotate: 0.7, scale: 0.98 },
    transition: { type: 'spring', stiffness: 170, damping: 24, mass: 1.05 },
  },
];

export function getCardAnimationProfile(orderIndex: number): CardAnimationProfile {
  const normalized =
    ((orderIndex % CARD_ANIMATION_PROFILES.length) + CARD_ANIMATION_PROFILES.length) %
    CARD_ANIMATION_PROFILES.length;
  return CARD_ANIMATION_PROFILES[normalized];
}

export function moveSectionCard(
  order: readonly SectionCardId[],
  id: SectionCardId,
  direction: 'up' | 'down',
): SectionCardId[] {
  const index = order.indexOf(id);
  if (index === -1) return [...order];

  const targetIndex = direction === 'up' ? index - 1 : index + 1;
  if (targetIndex < 0 || targetIndex >= order.length) {
    return [...order];
  }

  return reorderSectionCards(order, index, targetIndex);
}

export function reorderSectionCards(
  order: readonly SectionCardId[],
  fromIndex: number,
  toIndex: number,
): SectionCardId[] {
  if (
    fromIndex < 0 ||
    fromIndex >= order.length ||
    toIndex < 0 ||
    toIndex >= order.length ||
    fromIndex === toIndex
  ) {
    return [...order];
  }

  const next = [...order];
  const [moved] = next.splice(fromIndex, 1);
  next.splice(toIndex, 0, moved);
  return next;
}

export type TimelineOrientation = 'vertical' | 'horizontal';

export function stepMilestoneIndex(
  currentIndex: number,
  total: number,
  direction: 'prev' | 'next',
): number {
  if (total <= 0) return 0;
  const clamped = Math.max(0, Math.min(total - 1, currentIndex));
  if (direction === 'prev') {
    return Math.max(0, clamped - 1);
  }
  return Math.min(total - 1, clamped + 1);
}

export function formatMilestoneCounter(index: number, total: number): string {
  if (total <= 0) return '00 / 00';
  const safeIndex = Math.max(0, Math.min(total - 1, index)) + 1;
  return `${String(safeIndex).padStart(2, '0')} / ${String(total).padStart(2, '0')}`;
}




