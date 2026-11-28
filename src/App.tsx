/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { MotionConfig, Reorder } from 'motion/react';
import { AboutSection, ContactSection } from './components/AboutContactSection';
import { CourseworkSection } from './components/CourseworkSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsSection } from './components/ProjectsSection';
import { ReadingProgressBar } from './components/ReadingProgressBar';
import { SectionCardShell } from './components/SectionCardShell';
import type { ProjectItem } from './data/portfolioData';
import {
  DEFAULT_SECTION_CARD_ORDER,
  getThemeGradientBackground,
  moveSectionCard,
  parseStoredTheme,
  type PortfolioTheme,
  type SectionCardId,
} from './utils/portfolio';

const THEME_STORAGE_KEY = 'portfolio-surface-theme';

const CARD_META: Record<SectionCardId, string> = {
  about: 'About',
  coursework: 'Coursework & Toolkit',
  projects: 'Projects',
  contact: 'Contact',
};

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [cardOrder, setCardOrder] = useState<SectionCardId[]>(() => [
    ...DEFAULT_SECTION_CARD_ORDER,
  ]);
  const [moveCounts, setMoveCounts] = useState<Record<SectionCardId, number>>({
    about: 0,
    coursework: 0,
    projects: 0,
    contact: 0,
  });
  const [theme, setTheme] = useState<PortfolioTheme>(() => {
    if (typeof window === 'undefined') return 'light';
    return parseStoredTheme(window.localStorage.getItem(THEME_STORAGE_KEY));
  });

  useEffect(() => {
    const isDark = theme === 'ash-black';
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [theme]);

  const applyNextOrder = useCallback(
    (nextOrder: SectionCardId[]) => {
      setCardOrder((prevOrder) => {
        const changedIds = nextOrder.filter(
          (id, idx) => prevOrder.indexOf(id) !== idx,
        );
        if (changedIds.length === 0) return prevOrder;

        setMoveCounts((prevCounts) => {
          const updated = { ...prevCounts };
          for (const id of changedIds) {
            updated[id] += 1;
          }
          return updated;
        });

        return nextOrder;
      });
    },
    [],
  );

  const handleMoveCard = useCallback(
    (id: SectionCardId, direction: 'up' | 'down') => {
      applyNextOrder(moveSectionCard(cardOrder, id, direction));
    },
    [applyNextOrder, cardOrder],
  );

  const renderCardContent = (id: SectionCardId) => {
    switch (id) {
      case 'about':
        return <AboutSection />;
      case 'coursework':
        return <CourseworkSection />;
      case 'projects':
        return <ProjectsSection onSelectProject={setSelectedProject} />;
      case 'contact':
        return <ContactSection />;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        style={{ background: getThemeGradientBackground(theme) }}
        className="min-h-screen text-[#111113] dark:text-zinc-100 flex flex-col transition-colors duration-200"
      >
        <ReadingProgressBar />
        <Header />

        <main className="flex-1">
          <Hero theme={theme} onSelectTheme={setTheme} />

          <Reorder.Group
            as="div"
            axis="y"
            values={cardOrder}
            onReorder={applyNextOrder}
            aria-label="Ordered portfolio cards"
            className="space-y-8 sm:space-y-10 pb-16 sm:pb-20"
          >
            {cardOrder.map((cardId, orderIndex) => (
              <SectionCardShell
                key={cardId}
                id={cardId}
                title={CARD_META[cardId]}
                orderIndex={orderIndex}
                totalCards={cardOrder.length}
                cardMoveCount={moveCounts[cardId]}
                onMove={handleMoveCard}
              >
                {renderCardContent(cardId)}
              </SectionCardShell>
            ))}
          </Reorder.Group>
        </main>

        <Footer />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      </div>
    </MotionConfig>
  );
}
