import { useCallback, useEffect, useState } from 'react';

export type Route =
  | { name: 'home' }
  | { name: 'project'; slug: string };

function parseHash(hash: string): Route {
  const match = /^#\/project\/([\w-]+)\/?$/.exec(hash);
  if (match) return { name: 'project', slug: match[1] };
  return { name: 'home' };
}

/**
 * Minimal hash router. Hash-based routes need no server rewrites, so case
 * studies survive refresh on GitHub Pages. Plain `#section` anchors still
 * scroll on the home page.
 */
export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() =>
    parseHash(window.location.hash),
  );

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash(window.location.hash));
      // Returning home or switching pages: reset scroll position unless the
      // hash is an on-page section anchor.
      if (!/^#(?!\/)/.test(window.location.hash) || window.location.hash === '#') {
        window.scrollTo(0, 0);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  return route;
}

/** Scroll to a home-page section by id (used by the nav). */
export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ block: 'start' });
}

export function useHomeNav() {
  return useCallback((id: string) => {
    if (window.location.hash.startsWith('#/project/')) {
      // Go home first, then scroll once the section has rendered.
      window.location.hash = '';
      let tries = 0;
      const attempt = () => {
        if (document.getElementById(id)) scrollToSection(id);
        else if (++tries < 20) setTimeout(attempt, 50);
      };
      setTimeout(attempt, 50);
    } else {
      history.replaceState(null, '', `#${id}`);
      scrollToSection(id);
    }
  }, []);
}
