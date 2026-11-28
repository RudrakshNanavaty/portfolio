'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * static  - SSR / first render / already on screen at mount: fully visible, no animation.
 * armed   - offscreen at mount: hidden, waiting to scroll into view.
 * visible - revealed: transitions from armed to its resting state.
 */
export type RevealPhase = 'static' | 'armed' | 'visible';

function isInRevealRange(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  const vh = window.innerHeight;
  return r.bottom > 0 && r.top < vh * 0.92;
}

export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T | null>(null);
  const [phase, setPhase] = useState<RevealPhase>('static');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Above the fold: never animate, never hide.
    if (isInRevealRange(el)) return;

    let raf = 0;
    // Offscreen, so hiding it now causes no flash.
    setPhase('armed');

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          raf = requestAnimationFrame(() => setPhase('visible'));
          observer.disconnect();
        }
      },
      { threshold: 0, rootMargin: '0px 0px -8% 0px' }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return { ref, phase };
}
