import { motion } from 'motion/react';
import { ArrowDown, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { useHomeNav } from '../hooks/useHashRoute';
import { FigureFrame } from '../components/FigureFrame';

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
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
      <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-36 md:px-10 md:pb-32 md:pt-44">
        <div className="grid items-start gap-14 md:grid-cols-[1.25fr_1fr] md:gap-10">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
              className="mb-8 flex flex-wrap items-center gap-3"
            >
              <p className="inline-flex items-center gap-2 rounded-full border border-line px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
                <span className="size-1.5 rounded-full bg-accent" />
                {profile.eyebrow}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted/70">
                42.45°N · 76.47°W
              </p>
            </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.08, ease }}
            className="font-serif text-[clamp(3.5rem,9vw,7.5rem)] leading-[0.95] tracking-tight"
          >
            David Lin<span className="text-accent">.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.16, ease }}
            className="mt-6 font-serif text-xl leading-snug text-muted md:text-2xl"
          >
            {profile.subtitle.map((line, i) => (
              <span key={i} className={`block ${i === 1 ? 'italic' : ''}`}>
                {line}
              </span>
            ))}
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.24, ease }}
            className="mt-8 max-w-md text-[15px] leading-relaxed text-muted"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32, ease }}
            className="mt-10 flex flex-wrap items-center gap-3"
          >
            <button
              onClick={() => goTo('projects')}
              className="group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-bg transition-colors hover:bg-accent"
            >
              Projects
              <ArrowDown size={14} className="transition-transform group-hover:translate-y-0.5" />
            </button>
            {links.resume && (
              <a
                href={links.resume}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-fg px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] transition-colors hover:border-accent hover:text-accent"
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
            initial={{ opacity: 0, y: 32, rotate: 2 }}
            animate={{ opacity: 1, y: 0, rotate: 1.5 }}
            transition={{ duration: 0.8, delay: 0.3, ease }}
            className="mx-auto w-full max-w-sm md:justify-self-end"
          >
            <FigureFrame>
              <img
                src={profile.portrait.src}
                alt={profile.portrait.alt}
                className="aspect-[4/5] w-full object-cover"
              />
            </FigureFrame>
            <figcaption className="mt-4 flex justify-between font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
              <span>FIG. 00</span>
              <span>{profile.portrait.caption}</span>
            </figcaption>
          </motion.figure>
        </div>
      </div>
    </section>
  );
}
