import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';

const TRANSITION_MS = 450;

function persistTheme(dark: boolean) {
  document.documentElement.classList.toggle('dark', dark);
  try {
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  } catch {
    /* private mode — ignore */
  }
}

export function useTheme() {
  const [dark, setDark] = useState<boolean>(() =>
    document.documentElement.classList.contains('dark'),
  );
  const fallbackTimerRef = useRef<number | null>(null);
  const pendingSwitchesRef = useRef(0);

  useEffect(() => {
    persistTheme(dark);
  }, [dark]);

  useEffect(() => {
    return () => {
      if (fallbackTimerRef.current !== null) {
        window.clearTimeout(fallbackTimerRef.current);
      }
    };
  }, []);

  const toggle = useCallback(() => {
    const next = !document.documentElement.classList.contains('dark');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion) {
      persistTheme(next);
      setDark(next);
      return;
    }

    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { ready: Promise<void> };
    };

    if (typeof doc.startViewTransition === 'function') {
      const root = document.documentElement;
      pendingSwitchesRef.current += 1;
      root.classList.add('theme-switching');
      const transition = doc.startViewTransition(() => {
        persistTheme(next);
        flushSync(() => setDark(next));
      });
      transition.ready
        .catch(() => {})
        .finally(() => {
          pendingSwitchesRef.current = Math.max(0, pendingSwitchesRef.current - 1);
          if (pendingSwitchesRef.current === 0) {
            root.classList.remove('theme-switching');
          }
        });
      return;
    }

    const root = document.documentElement;
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
    }
    root.classList.add('theme-transition');
    persistTheme(next);
    setDark(next);
    fallbackTimerRef.current = window.setTimeout(() => {
      root.classList.remove('theme-transition');
      fallbackTimerRef.current = null;
    }, TRANSITION_MS);
  }, []);

  return { dark, toggle };
}
