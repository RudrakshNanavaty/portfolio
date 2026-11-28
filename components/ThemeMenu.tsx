'use client';

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type FocusEvent, type KeyboardEvent, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { SPRING, prefersReducedMotion } from '@/lib/motion';
import { SunIcon, MoonIcon, SystemIcon } from './icons';

type ThemeMode = 'light' | 'dark' | 'system';

const THEME_KEY = 'portfolio-theme';
const themeListeners = new Set<() => void>();

function subscribeTheme(onStoreChange: () => void) {
  themeListeners.add(onStoreChange);
  window.addEventListener('storage', onStoreChange);
  return () => {
    themeListeners.delete(onStoreChange);
    window.removeEventListener('storage', onStoreChange);
  };
}

function getThemeSnapshot(): ThemeMode {
  return (localStorage.getItem(THEME_KEY) as ThemeMode) || 'system';
}

function getThemeServerSnapshot(): ThemeMode {
  return 'system';
}

function emitThemeChange() {
  themeListeners.forEach((listener) => listener());
}

function useTheme() {
  const mode = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getThemeServerSnapshot);

  // Applies stored mode and follows OS changes (no view transition for those).
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const dark = mode === 'dark' || (mode === 'system' && mq.matches);
      document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    };
    apply();
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [mode]);

  const setMode = (m: ThemeMode) => {
    const dark = m === 'dark' || (m === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    const commit = () => {
      document.documentElement.dataset.theme = dark ? 'dark' : 'light';
      localStorage.setItem(THEME_KEY, m);
      emitThemeChange();
    };
    if (typeof document.startViewTransition === 'function' && !prefersReducedMotion()) {
      document.startViewTransition(commit);
    } else {
      commit();
    }
  };

  return { mode, setMode };
}

const OPTIONS: { value: ThemeMode; label: string; icon: ReactNode }[] = [
  { value: 'light', label: 'Light', icon: <SunIcon /> },
  { value: 'dark', label: 'Dark', icon: <MoonIcon /> },
  { value: 'system', label: 'System', icon: <SystemIcon /> }
];

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export default function ThemeMenu() {
  const { mode, setMode } = useTheme();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) triggerRef.current?.focus();
  }, []);

  // Focus the checked item on open.
  useEffect(() => {
    if (!open) return;
    const idx = Math.max(0, OPTIONS.findIndex((o) => o.value === mode));
    itemRefs.current[idx]?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Outside pointerdown closes without stealing focus.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [open]);

  const onMenuKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const items = itemRefs.current.filter(Boolean) as HTMLButtonElement[];
    const current = items.indexOf(document.activeElement as HTMLButtonElement);
    let next = -1;
    switch (e.key) {
      case 'ArrowDown':
        next = (current + 1) % items.length;
        break;
      case 'ArrowUp':
        next = (current - 1 + items.length) % items.length;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = items.length - 1;
        break;
      case 'Escape':
        e.preventDefault();
        e.stopPropagation();
        close(true);
        return;
      default:
        return;
    }
    e.preventDefault();
    items[next]?.focus();
  };

  // Tab (or any focus move) out of the widget closes it.
  const onBlur = (e: FocusEvent<HTMLDivElement>) => {
    const to = e.relatedTarget as Node | null;
    if (open && to && !wrapRef.current?.contains(to)) setOpen(false);
  };

  const current = OPTIONS.find((o) => o.value === mode) ?? OPTIONS[2];

  return (
    <div ref={wrapRef} className="absolute top-4 right-4" onBlur={onBlur}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' && !open) {
            e.preventDefault();
            setOpen(true);
          }
        }}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Theme: ${mode}`}
        className="w-9 h-9 flex items-center justify-center rounded-full cursor-pointer border border-border text-text2 transition-[color,background-color,scale] duration-100 hover:bg-pill hover:text-text active:scale-[0.97]"
      >
        {current.icon}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            role="menu"
            aria-label="Theme"
            onKeyDown={onMenuKeyDown}
            initial={{ opacity: 0, scale: 0.96, y: -4 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -4 }}
            transition={SPRING}
            style={{ transformOrigin: 'top right' }}
            className="absolute top-full right-0 mt-2 z-20 min-w-36 p-1 rounded-xl border border-border bg-card shadow-[0_4px_24px_var(--shadow),0_1px_3px_var(--shadow)]"
          >
            {OPTIONS.map((o, i) => {
              const checked = o.value === mode;
              return (
                <button
                  key={o.value}
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  type="button"
                  role="menuitemradio"
                  aria-checked={checked}
                  onClick={() => {
                    setMode(o.value);
                    close(true);
                  }}
                  className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg cursor-pointer text-fs-13 text-left transition-[color,background-color,scale] duration-100 hover:bg-pill focus-visible:bg-pill active:scale-[0.98] ${checked ? 'text-text' : 'text-text2 hover:text-text'}`}
                >
                  {o.icon}
                  <span className="flex-1">{o.label}</span>
                  <span className={checked ? 'opacity-100' : 'opacity-0'} aria-hidden="true">
                    <CheckIcon />
                  </span>
                </button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
