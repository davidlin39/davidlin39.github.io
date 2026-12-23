import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, FileText, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { profile } from '../data/profile';
import { useHomeNav } from '../hooks/useHashRoute';
import { FigureFrame } from '../components/FigureFrame';

const ease = [0.22, 1, 0.36, 1] as const;
const GREETING_PREFIX = "Hey, I'm ";
const GREETING_NAME = 'David';
const GREETING = GREETING_PREFIX + GREETING_NAME;

function TypedGreeting() {
  const prefersReducedMotion = useReducedMotion();
  const [count, setCount] = useState(() => (prefersReducedMotion ? GREETING.length : 0));
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;

    if (!deleting) {
      if (count >= GREETING.length) {
        const id = window.setTimeout(() => setDeleting(true), 4800);
        return () => window.clearTimeout(id);
      }
      const prevChar = count > 0 ? GREETING[count - 1] : '';
      const delay = count === 0 ? 350 : prevChar === ',' ? 240 : 75;
      const id = window.setTimeout(() => setCount((c) => c + 1), delay);
      return () => window.clearTimeout(id);
    }

    if (count <= 0) {
      const id = window.setTimeout(() => setDeleting(false), 450);
      return () => window.clearTimeout(id);
    }

    const id = window.setTimeout(() => setCount((c) => c - 1), 75);
    return () => window.clearTimeout(id);
  }, [count, deleting, prefersReducedMotion]);

  const visibleCount = prefersReducedMotion ? GREETING.length : count;
  const typed = GREETING.slice(0, visibleCount);
  const typedPrefix = typed.slice(0, GREETING_PREFIX.length);
  const typedName = typed.slice(GREETING_PREFIX.length);
  const done = visibleCount >= GREETING.length;
  const paused = (!deleting && done) || (deleting && visibleCount === 0);

  return (
    <motion.h1
      aria-label={GREETING}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.08, ease }}
      className="relative font-script text-[clamp(3.25rem,7.5vw,6rem)] font-semibold leading-[1.15] tracking-normal"
    >
      <span aria-hidden="true" className="invisible">
        {GREETING}
      </span>
      <span aria-hidden="true" className="absolute inset-0">
        {typedPrefix}
        {typedName && <span className="text-accent">{typedName}</span>}
        {!prefersReducedMotion && (
          <span
            className={`ml-1 inline-block h-[0.78em] w-[2px] align-[-0.06em] bg-accent ${
              paused ? 'typing-cursor' : ''
            }`}
          />
        )}
      </span>
    </motion.h1>
  );
}

export function Hero({ interactive = false }: { interactive?: boolean }) {
  const goTo = useHomeNav();
  const { links } = profile;

  const iconLinks = [
    { href: links.github, label: 'GitHub', icon: Github },
    { href: links.linkedin, label: 'LinkedIn', icon: Linkedin },
    { href: links.email ? `mailto:${links.email}` : null, label: 'Email', icon: Mail },
  ].filter((l): l is { href: string; label: string; icon: typeof Github } => Boolean(l.href));

  return (
    <section id="about" className="relative overflow-hidden">
      <div aria-hidden className="dotgrid pointer-events-none absolute right-0 top-24 hidden h-[560px] w-[42%] lg:block" />
      <div
        className={`relative mx-auto max-w-6xl px-6 md:px-10 ${
          interactive ? 'py-10 md:py-14' : 'pb-12 pt-28 md:pb-16 md:pt-32'
        }`}
      >
        <div className="grid items-start gap-14 md:grid-cols-[1.25fr_1fr] md:gap-10">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="mb-8 flex flex-wrap items-center gap-3"
            >
              <p className="inline-flex items-center gap-1.5 rounded-full border border-line px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                <MapPin size={12} aria-hidden="true" className="shrink-0 text-accent" />
                {profile.eyebrow}
              </p>
            </motion.div>

          <TypedGreeting />

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease }}
            className="mt-6 text-lg leading-snug text-muted text-balance md:text-xl"
          >
            {profile.subtitle.map((line, i) => (
              <span key={i} className={i === 1 ? 'italic md:block' : 'md:block'}>
                {i > 0 && <span className="md:hidden"> </span>}
                {line}
              </span>
            ))}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease }}
            className="mt-8 max-w-md space-y-4 text-[15px] leading-relaxed text-muted"
          >
            {profile.intro.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <button
              onClick={() => {
                if (interactive) {
                  window.location.hash = '#/interactive/projects';
                } else {
                  goTo('projects');
                }
              }}
              className="group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] text-bg transition-colors hover:bg-accent"
            >
              Projects
              <ArrowDown size={14} className="transition-transform group-hover:translate-y-0.5" />
            </button>
            {links.resume && (
              <a
                href={links.resume}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-fg px-6 py-3 text-xs font-medium uppercase tracking-[0.16em] transition-colors hover:border-accent hover:text-accent"
              >
                <FileText size={14} />
                Resume
              </a>
            )}
            <div className="flex items-center gap-2">
              {iconLinks.map(({ href, label, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('mailto:') ? undefined : '_blank'}
                  rel="noreferrer"
                  aria-label={label}
                  className="rounded-full border border-line p-3 text-muted transition-colors hover:border-fg hover:text-fg"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

          <motion.figure
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            className="mx-auto w-full max-w-sm md:justify-self-end"
          >
            <FigureFrame className="md:rotate-[1.5deg]">
              <img
                src={profile.portrait.src}
                alt={profile.portrait.alt}
                className="aspect-[4/5] w-full object-cover"
              />
            </FigureFrame>
            {profile.portrait.caption && (
              <figcaption className="mt-4 text-right text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                {profile.portrait.caption}
              </figcaption>
            )}
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
