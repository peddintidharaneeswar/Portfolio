import {
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { Code2, GraduationCap, Home, User } from 'lucide-react';
import { STUDENT_PROFILE } from '../data/portfolioData';
import { detectScrollDirection, type ScrollDirection } from '../utils/portfolio';

const FLOATING_DOCK_LINKS = [
  { label: 'Home', href: '#top', icon: Home },
  { label: 'About', href: '#about', icon: User },
  { label: 'Education', href: '#coursework', icon: GraduationCap },
  { label: 'Skills', href: '#toolkit', icon: Code2 },
] as const;

export function Header() {
  const [dockHref, setDockHref] = useState<string>('#top');
  const [isScrubbing, setIsScrubbing] = useState<boolean>(false);
  const [scrollDirection, setScrollDirection] = useState<ScrollDirection>('up');
  const [isScrolledPastHero, setIsScrolledPastHero] = useState<boolean>(false);
  const [pillRect, setPillRect] = useState<{ left: number; width: number } | null>(null);
  const [pillTransitionReady, setPillTransitionReady] = useState<boolean>(false);
  const ignoreScrollUntilRef = useRef<number>(0);
  const lastScrollYRef = useRef<number>(0);
  const suppressClickRef = useRef<boolean>(false);
  const navRef = useRef<HTMLElement | null>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const dragStateRef = useRef<{
    pointerId: number | null;
    startX: number;
    dragging: boolean;
    lastHref: string | null;
  }>({
    pointerId: null,
    startX: 0,
    dragging: false,
    lastHref: null,
  });

  const measureActivePill = useCallback((href: string) => {
    const activeEl = itemRefs.current[href];
    if (!activeEl) return;
    const nextLeft = activeEl.offsetLeft;
    const nextWidth = activeEl.offsetWidth;
    setPillRect((prev) => {
      if (prev && prev.left === nextLeft && prev.width === nextWidth) {
        return prev;
      }
      return { left: nextLeft, width: nextWidth };
    });
  }, []);

  useLayoutEffect(() => {
    measureActivePill(dockHref);
    if (!pillTransitionReady) {
      const frame = window.requestAnimationFrame(() => {
        setPillTransitionReady(true);
      });
      return () => window.cancelAnimationFrame(frame);
    }
  }, [dockHref, measureActivePill, pillTransitionReady]);

  useEffect(() => {
    const navEl = navRef.current;
    if (!navEl || typeof ResizeObserver === 'undefined') return;

    const observer = new ResizeObserver(() => {
      measureActivePill(dockHref);
    });
    observer.observe(navEl);

    let cancelled = false;
    document.fonts?.ready.then(() => {
      if (!cancelled) {
        measureActivePill(dockHref);
      }
    });

    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [dockHref, measureActivePill]);

  useEffect(() => {
    const sectionIds = ['top', 'coursework', 'toolkit', 'about'] as const;
    lastScrollYRef.current = window.scrollY;

    const updateActiveDockOnScroll = () => {
      const scrollY = window.scrollY;
      setIsScrolledPastHero(scrollY > 120);

      if (scrollY <= 48) {
        setScrollDirection('up');
        lastScrollYRef.current = scrollY;
      } else {
        const nextDirection = detectScrollDirection(lastScrollYRef.current, scrollY, 6);
        if (nextDirection) {
          setScrollDirection(nextDirection);
          lastScrollYRef.current = scrollY;
        }
      }

      if (Date.now() < ignoreScrollUntilRef.current) return;

      if (scrollY < 160) {
        setDockHref('#top');
        return;
      }

      const viewportAnchor = scrollY + window.innerHeight * 0.35;
      let bestHref = '#top';
      let bestTop = -Infinity;

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (!element) continue;
        const top = element.getBoundingClientRect().top + scrollY;
        if (viewportAnchor >= top && top > bestTop) {
          bestTop = top;
          bestHref = `#${id}`;
        }
      }

      setDockHref(bestHref);
    };

    window.addEventListener('scroll', updateActiveDockOnScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveDockOnScroll);
  }, []);

  const scrollToHref = (href: string) => {
    ignoreScrollUntilRef.current = Date.now() + 850;
    setDockHref(href);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth';

    if (href === '#top') {
      window.scrollTo({ top: 0, behavior });
    } else {
      const target = document.getElementById(href.slice(1));
      target?.scrollIntoView({ behavior, block: 'start' });
    }

    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', href);
    }
  };

  const getHrefAtClientX = (clientX: number): string | null => {
    let closestHref: string | null = null;
    let closestDistance = Infinity;

    for (const item of FLOATING_DOCK_LINKS) {
      const el = itemRefs.current[item.href];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (clientX >= rect.left && clientX <= rect.right) {
        return item.href;
      }
      const center = rect.left + rect.width / 2;
      const distance = Math.abs(clientX - center);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestHref = item.href;
      }
    }

    return closestHref;
  };

  const handleDockClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    if (suppressClickRef.current) return;
    scrollToHref(href);
  };

  const handleDockPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    dragStateRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      dragging: false,
      lastHref: getHrefAtClientX(event.clientX),
    };
  };

  const handleDockPointerMove = (event: PointerEvent<HTMLElement>) => {
    const state = dragStateRef.current;
    if (state.pointerId !== event.pointerId) return;

    const deltaX = Math.abs(event.clientX - state.startX);
    if (!state.dragging && deltaX > 6) {
      state.dragging = true;
      setIsScrubbing(true);
      ignoreScrollUntilRef.current = Date.now() + 850;
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        // Ignore capture failures on synthetic pointers
      }
    }

    if (state.dragging) {
      const hoveredHref = getHrefAtClientX(event.clientX);
      if (hoveredHref && hoveredHref !== state.lastHref) {
        state.lastHref = hoveredHref;
        setDockHref(hoveredHref);
      }
    }
  };

  const finishDockPointerGesture = (event: PointerEvent<HTMLElement>, canceled = false) => {
    const state = dragStateRef.current;
    if (state.pointerId !== event.pointerId) return;

    if (state.dragging) {
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 60);

      try {
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
      } catch {
        // Ignore capture release errors
      }

      if (!canceled) {
        const targetHref = getHrefAtClientX(event.clientX) ?? state.lastHref;
        if (targetHref) {
          scrollToHref(targetHref);
        }
      }
    }

    dragStateRef.current = {
      pointerId: null,
      startX: 0,
      dragging: false,
      lastHref: null,
    };
    setIsScrubbing(false);
  };

  const handleItemKeyDown = (event: KeyboardEvent<HTMLAnchorElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % FLOATING_DOCK_LINKS.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + FLOATING_DOCK_LINKS.length) % FLOATING_DOCK_LINKS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = FLOATING_DOCK_LINKS.length - 1;
    }

    if (nextIndex === null) return;
    event.preventDefault();
    const nextItem = FLOATING_DOCK_LINKS[nextIndex];
    itemRefs.current[nextItem.href]?.focus();
    scrollToHref(nextItem.href);
  };

  return (
    <header className="contents">
      <div className="launch-header sticky top-0 z-40 w-full bg-[#FAFAFA]/92 dark:bg-[#43464E]/90 backdrop-blur-md border-b border-zinc-200/80 dark:border-white/15 transition-colors duration-200">
        <div className="max-w-[1200px] mx-auto px-6 sm:px-8 h-16 flex items-center justify-between gap-4 sm:gap-8">
          <a
            href="#top"
            onClick={(event) => handleDockClick(event, '#top')}
            className="font-signature italic text-[22px] sm:text-2xl font-semibold tracking-tight text-[#111113] dark:text-zinc-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] rounded-sm"
          >
            {STUDENT_PROFILE.name}
          </a>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-3.5 sm:px-4 py-2 text-xs font-medium text-white dark:text-[#111113] bg-[#111113] dark:bg-zinc-50 hover:bg-[#2563EB] dark:hover:bg-[#60A5FA] dark:hover:text-white rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>

      <div className="launch-dock [animation-delay:300ms] fixed bottom-4 sm:bottom-5 left-0 right-0 mx-auto w-fit z-50 max-w-[calc(100vw-1.5rem)]">
        <nav
          ref={navRef}
          aria-label="Floating bottom navigation"
          data-scroll-dir={scrollDirection}
          onPointerDown={handleDockPointerDown}
          onPointerMove={handleDockPointerMove}
          onPointerUp={(event) => finishDockPointerGesture(event, false)}
          onPointerCancel={(event) => finishDockPointerGesture(event, true)}
          className={`relative flex items-center gap-1 p-1.5 rounded-[22px] select-none touch-pan-y bg-white/30 dark:bg-white/[0.11] backdrop-blur-2xl backdrop-saturate-[1.9] border border-white/75 dark:border-white/25 shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.95),inset_0_-1px_1.5px_rgba(17,17,19,0.06),0_16px_40px_-10px_rgba(17,17,19,0.18),0_4px_12px_-2px_rgba(17,17,19,0.08)] dark:shadow-[inset_0_1px_1.5px_rgba(255,255,255,0.34),inset_0_-1px_1.5px_rgba(0,0,0,0.45),0_20px_44px_-10px_rgba(0,0,0,0.72)] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            scrollDirection === 'down' && isScrolledPastHero && !isScrubbing
              ? 'translate-y-1.5 scale-[0.975]'
              : 'translate-y-0 scale-100'
          }`}
        >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[22px] bg-gradient-to-br from-white/55 via-white/10 to-white/5 dark:from-white/20 dark:via-white/[0.04] dark:to-transparent"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 top-0 h-px bg-gradient-to-r from-transparent via-white/95 to-transparent dark:via-white/55"
        />

        {pillRect && (
          <span
            aria-hidden="true"
            style={{
              width: `${pillRect.width}px`,
              transform: `translate3d(${pillRect.left}px, 0, 0) scale(${isScrubbing ? 1.035 : 1})`,
              transition: pillTransitionReady ? undefined : 'none',
            }}
            className={`liquid-dock-active-pill pointer-events-none absolute top-1.5 bottom-1.5 left-0 z-[1] rounded-[16px] bg-white/92 dark:bg-white/94 backdrop-blur-md border border-white/95 ${
              isScrubbing
                ? 'shadow-[inset_0_1px_0_rgba(255,255,255,1),0_8px_20px_-4px_rgba(17,17,19,0.24),0_2px_6px_rgba(17,17,19,0.1)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,1),0_10px_24px_-4px_rgba(0,0,0,0.55)]'
                : 'shadow-[inset_0_1px_0_rgba(255,255,255,1),0_4px_14px_-4px_rgba(17,17,19,0.16),0_1px_3px_rgba(17,17,19,0.08)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,1),0_6px_16px_-4px_rgba(0,0,0,0.45)]'
            }`}
          />
        )}

        {FLOATING_DOCK_LINKS.map((item, index) => {
          const Icon = item.icon;
          const isActive = dockHref === item.href;
          return (
            <a
              key={item.href}
              ref={(el) => {
                itemRefs.current[item.href] = el;
              }}
              href={item.href}
              draggable={false}
              aria-current={isActive ? 'page' : undefined}
              onClick={(event) => handleDockClick(event, item.href)}
              onKeyDown={(event) => handleItemKeyDown(event, index)}
              className={`relative z-10 flex flex-col items-center justify-center gap-1 min-w-[66px] sm:min-w-[76px] px-3 sm:px-3.5 py-2 rounded-[16px] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
                isActive
                  ? 'text-[#111113]'
                  : 'text-[#111113]/80 dark:text-zinc-100/90 hover:text-[#111113] dark:hover:text-white hover:bg-white/35 dark:hover:bg-white/15'
              } ${!pillRect && isActive ? 'bg-white/92 dark:bg-white/94 border border-white/95' : ''}`}
            >
              <Icon
                className="relative z-10 w-[18px] h-[18px] stroke-[1.9]"
                aria-hidden="true"
              />
              <span className="relative z-10 text-[11px] font-medium leading-none tracking-[0.01em]">
                {item.label}
              </span>
            </a>
          );
        })}
        </nav>
      </div>
    </header>
  );
}


