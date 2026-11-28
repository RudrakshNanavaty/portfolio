'use client';

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { LayoutGroup, motion } from 'motion/react';
import { SPRING, scrollBehavior } from '@/lib/motion';
import {
  BriefcaseIcon,
  CapIcon,
  ProjectsIcon,
  BlogIcon,
  PublicationIcon,
  SkillsIcon
} from './icons';

type DockItem = {
  id: string;
  label: string;
  icon: ReactNode;
};

const SAME_ROW_PX = 48;

const ITEMS: DockItem[] = [
  { id: 'education', label: 'Education', icon: <CapIcon /> },
  { id: 'experience', label: 'Experience', icon: <BriefcaseIcon /> },
  { id: 'projects', label: 'Projects', icon: <ProjectsIcon /> },
  { id: 'blogs', label: 'Blogs', icon: <BlogIcon /> },
  { id: 'publications', label: 'Papers', icon: <PublicationIcon /> },
  { id: 'skills', label: 'Skills', icon: <SkillsIcon /> }
];

export default function SectionDock() {
  const [active, setActive] = useState('education');
  const [ready, setReady] = useState(false);
  const clicking = useRef(false);
  const releaseLock = useRef<(() => void) | null>(null);
  const activeRef = useRef(active);

  useLayoutEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const ratios = new Map<string, number>();

    const pickActive = () => {
      if (clicking.current) return;

      // At page top, keep the first section active even if a taller section below
      // intersects the focus band more (education is short; experience would win otherwise).
      const firstId = ITEMS[0]?.id;
      if (firstId && window.scrollY < 48) {
        if (activeRef.current !== firstId) setActive(firstId);
        return;
      }

      const focusY = window.innerHeight * 0.28;
      type Candidate = { id: string; top: number; dist: number };
      const candidates: Candidate[] = [];

      for (const item of ITEMS) {
        if (!(ratios.get(item.id)! > 0)) continue;
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        candidates.push({ id: item.id, top, dist: Math.abs(top - focusY) });
      }

      if (!candidates.length) return;

      candidates.sort((a, b) => a.dist - b.dist || a.top - b.top);

      const nearest = candidates[0];
      const sameRow = candidates.filter((c) => Math.abs(c.top - nearest.top) <= SAME_ROW_PX);
      const current = activeRef.current;

      let next = nearest.id;
      if (sameRow.length > 1) {
        // Side-by-side columns: keep current if still in the row; else prefer document order.
        const currentInRow = sameRow.find((c) => c.id === current);
        if (currentInRow) {
          next = currentInRow.id;
        } else {
          const order = ITEMS.map((i) => i.id);
          sameRow.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
          next = sameRow[0].id;
        }
      }

      if (next !== current) setActive(next);
    };

    for (const item of ITEMS) {
      const el = document.getElementById(item.id);
      if (!el) continue;

      const obs = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            ratios.set(item.id, entry.isIntersecting ? entry.intersectionRatio : 0);
          }
          pickActive();
        },
        { rootMargin: '-12% 0px -42% 0px', threshold: [0, 0.15, 0.35, 0.55, 0.75, 1] }
      );
      obs.observe(el);
      observers.push(obs);
    }

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  useEffect(() => () => releaseLock.current?.(), []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;

    releaseLock.current?.();
    clicking.current = true;
    setActive(id);

    let timer: number | undefined;
    const release = () => {
      clicking.current = false;
      window.clearTimeout(timer);
      window.removeEventListener('scrollend', release);
      window.removeEventListener('wheel', release);
      window.removeEventListener('touchstart', release);
      window.removeEventListener('keydown', release);
      releaseLock.current = null;
    };
    releaseLock.current = release;

    const opts = { once: true, passive: true } as const;
    window.addEventListener('wheel', release, opts);
    window.addEventListener('touchstart', release, opts);
    window.addEventListener('keydown', release, { once: true });
    const hasScrollEnd = 'onscrollend' in window;
    if (hasScrollEnd) {
      window.addEventListener('scrollend', release, opts);
    } else {
      timer = window.setTimeout(release, 1000);
    }

    el.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
  };

  return (
    <div className="fixed inset-x-0 bottom-5 z-50 pointer-events-none">
      <div className="w-full max-w-[1440px] mx-auto px-4 min-[860px]:px-0 min-[860px]:grid min-[860px]:grid-cols-[minmax(280px,340px)_minmax(0,1fr)]">
        <div className="min-[860px]:col-start-2 min-[860px]:pl-9 min-[860px]:pr-12 flex justify-center">
          <nav
            className={`section-dock pointer-events-auto w-full min-[860px]:w-auto max-w-full ${ready ? 'is-ready' : ''}`}
            aria-label="Section navigation"
          >
            <LayoutGroup>
              <motion.div
                layout
                transition={SPRING}
                style={{ borderRadius: 9999 }}
                className="no-scrollbar relative flex items-center justify-between min-[860px]:justify-start gap-0.5 p-1.5 w-full overflow-x-auto frosted"
              >
                {ITEMS.map((item) => {
                  const isActive = active === item.id;
                  return (
                    <motion.button
                      key={item.id}
                      layout
                      transition={SPRING}
                      style={{ borderRadius: 9999 }}
                      type="button"
                      onClick={() => scrollTo(item.id)}
                      className={`section-dock-btn relative flex items-center gap-1.5 h-9 px-2.5 cursor-pointer border-0 bg-transparent transition-[color,scale] duration-100 active:scale-[0.97] ${
                        isActive ? 'text-text' : 'text-text2 hover:text-text'
                      }`}
                      aria-label={item.label}
                      aria-current={isActive ? 'true' : undefined}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="dock-pill"
                          className="absolute inset-0 rounded-full bg-pill"
                          style={{ borderRadius: 9999 }}
                          transition={SPRING}
                          aria-hidden
                        />
                      )}
                      <motion.span
                        layout="position"
                        transition={SPRING}
                        className="section-dock-icon relative flex items-center justify-center w-4.5 h-4.5 flex-none -translate-y-0.5"
                      >
                        {item.icon}
                      </motion.span>
                      {/* No exit animation: a fading-out label keeps its width, so fast scrolling
                          stacks several labels, balloons the dock, then snaps it back. Unmounting
                          at once lets the button's layout spring shrink it smoothly instead. */}
                      {isActive && (
                        <motion.span
                          layout="position"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          transition={{ ...SPRING, opacity: { duration: 0.15, ease: 'easeOut' } }}
                          className="relative mr-1 whitespace-nowrap text-fs-13 font-medium leading-none tracking-[0.2px]"
                        >
                          {item.label}
                        </motion.span>
                      )}
                    </motion.button>
                  );
                })}
              </motion.div>
            </LayoutGroup>
          </nav>
        </div>
      </div>
    </div>
  );
}
