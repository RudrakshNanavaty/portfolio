import type { Transition } from 'motion/react';

/** Critically damped house spring: no overshoot, ~0.35s response. */
export const SPRING: Transition = { type: 'spring', bounce: 0, duration: 0.35 };

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Smooth scrolling is vestibular motion; jump instead when the user asked for less. */
export function scrollBehavior(): ScrollBehavior {
  return prefersReducedMotion() ? 'auto' : 'smooth';
}
