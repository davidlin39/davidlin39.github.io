import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { profile } from '../data/profile';
import { visibleExperience } from '../data/experience';
import { useHomeNav, type Route } from '../hooks/useHashRoute';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { useTheme } from '../hooks/useTheme';

interface NavProps {
  route: Route;
}

export function Nav({ route }: NavProps) {
  const onHome = route.name === 'home';
  const onInteractive = route.name === 'interactive';
  const { dark, toggle } = useTheme();
  const goTo = useHomeNav();
  const [open, setOpen] = useState(false);

  const items: { label: string; target: string; show: boolean }[] = useMemo(
    () => [
      { label: 'About', target: 'about', show: true },
      { label: 'Experience', target: 'experience', show: visibleExperience.length > 0 },
      { label: 'Projects', target: 'projects', show: true },
    ],
    [],
  );
  const spyIds = useMemo(() => items.filter((i) => i.show).map((i) => i.target), [items]);
  const active = useScrollSpy(spyIds);

  const handleSection = (id: string) => {
    setOpen(false);
    if (onInteractive) {
      window.location.hash = `#/interactive/${id}`;
    } else {
      goTo(id);
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/95 backdrop-blur-sm">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:px-10">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            setOpen(false);
            if (onHome) handleSection('top');
            else window.location.hash = '';
          }}
          className="font-script text-3xl font-semibold tracking-normal"
        >
          David Lin
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {items
            .filter((i) => i.show)
            .map((i) => (
              <a
                key={i.target}
                href={onInteractive ? `#/interactive/${i.target}` : `#${i.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSection(i.target);
                }}
                className={`relative text-xs font-medium uppercase tracking-[0.16em] transition-colors hover:text-fg ${
                  (onHome && active === i.target) ||
                  (onInteractive && route.section === i.target)
                    ? 'text-fg'
                    : 'text-muted'
                }`}
              >
                {i.label}
              </a>
            ))}
          {profile.links.resume && (
            <a
              href={profile.links.resume}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-medium uppercase tracking-[0.16em] text-muted transition-colors hover:text-fg"
            >
              Resume
            </a>
          )}
          <a
            href={onInteractive ? '#' : '#/interactive'}
            onClick={(e) => {
              e.preventDefault();
              setOpen(false);
              window.location.hash = onInteractive ? '' : '#/interactive';
            }}
            className="inline-flex items-center rounded-full bg-accent px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-accent-fg shadow-[0_2px_10px_-2px_var(--accent)] transition-all hover:-translate-y-0.5 hover:shadow-[0_4px_14px_-2px_var(--accent)]"
          >
            {onInteractive ? 'Text Version' : 'Interactive'}
          </a>
          <button
            onClick={toggle}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="rounded-full border border-line p-2 text-muted transition-colors hover:border-fg hover:text-fg"
          >
            {dark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={toggle}
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="rounded-full border border-line p-2 text-muted transition-colors hover:text-fg"
          >
            {dark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="rounded-full border border-line p-2 text-muted transition-colors hover:text-fg"
          >
            {open ? <X size={15} /> : <Menu size={15} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="overflow-hidden border-t border-line bg-bg md:hidden"
          >
            <div className="flex flex-col px-6 py-4">
              {items
                .filter((i) => i.show)
                .map((i) => (
                  <a
                    key={i.target}
                    href={onInteractive ? `#/interactive/${i.target}` : `#${i.target}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSection(i.target);
                    }}
                    className={`border-b border-line py-3 text-xs font-medium uppercase tracking-[0.16em] last:border-0 ${
                      onInteractive && route.section === i.target
                        ? 'text-fg'
                        : 'text-muted'
                    }`}
                  >
                    {i.label}
                  </a>
                ))}
              {profile.links.resume && (
                <a
                  href={profile.links.resume}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                  className="border-b border-line py-3 text-xs font-medium uppercase tracking-[0.16em] text-muted"
                >
                  Resume
                </a>
              )}
              <a
                href={onInteractive ? '#' : '#/interactive'}
                onClick={(e) => {
                  e.preventDefault();
                  setOpen(false);
                  window.location.hash = onInteractive ? '' : '#/interactive';
                }}
                className="mt-2 inline-flex w-fit items-center rounded-full bg-accent px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent-fg shadow-[0_2px_10px_-2px_var(--accent)]"
              >
                {onInteractive ? 'Text Version' : 'Interactive'}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
