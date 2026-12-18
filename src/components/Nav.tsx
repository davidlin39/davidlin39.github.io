import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { profile } from '../data/profile';
import { visibleExperience } from '../data/experience';
import { useHomeNav } from '../hooks/useHashRoute';
import { useScrollSpy } from '../hooks/useScrollSpy';
import { useTheme } from '../hooks/useTheme';

interface NavProps {
  /** Rendered on project pages — links always navigate home first. */
  onHome: boolean;
}

export function Nav({ onHome }: NavProps) {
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
    goTo(id);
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
          David Lin<span className="text-accent">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {items
            .filter((i) => i.show)
            .map((i) => (
              <a
                key={i.target}
                href={`#${i.target}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleSection(i.target);
                }}
                className={`relative font-mono text-xs uppercase tracking-[0.2em] transition-colors hover:text-fg ${
                  onHome && active === i.target ? 'text-fg' : 'text-muted'
                }`}
              >
                {onHome && active === i.target && (
                  <motion.span
                    layoutId="nav-dot"
                    className="absolute -left-3.5 top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-accent"
                  />
                )}
                {i.label}
              </a>
            ))}
          {profile.links.resume && (
            <a
              href={profile.links.resume}
              target="_blank"
              rel="noreferrer"
              className="font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-fg"
            >
              Resume
            </a>
          )}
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
                    href={`#${i.target}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleSection(i.target);
                    }}
                    className="border-b border-line py-3 font-mono text-xs uppercase tracking-[0.2em] text-muted last:border-0"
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
                  className="py-3 font-mono text-xs uppercase tracking-[0.2em] text-muted"
                >
                  Resume
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
