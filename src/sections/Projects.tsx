import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Users } from 'lucide-react';
import { FigureFrame } from '../components/FigureFrame';
import { SectionHeading } from '../components/SectionHeading';
import { Tag } from '../components/Tag';
import { projects, type Category } from '../data/projects';

type Filter = 'all' | Category;

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'software', label: 'Software' },
  { key: 'hardware', label: 'Hardware' },
];

const count = (f: Filter) =>
  f === 'all' ? projects.length : projects.filter((p) => p.categories.includes(f)).length;

function FilterBar({
  active,
  onChange,
}: {
  active: Filter;
  onChange: (f: Filter) => void;
}) {
  return (
    <div className="flex gap-1" role="tablist" aria-label="Filter projects">
      {FILTERS.map((f) => (
        <button
          key={f.key}
          role="tab"
          aria-selected={active === f.key}
          onClick={() => onChange(f.key)}
          className={`relative rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em] transition-colors ${
            active === f.key ? 'text-bg' : 'text-muted hover:text-fg'
          }`}
        >
          {active === f.key && (
            <motion.span
              layoutId="filter-pill"
              className="absolute inset-0 rounded-full bg-fg"
              transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            />
          )}
          <span className="relative z-10">
            {f.label}
            <span className={active === f.key ? 'text-bg/60' : 'text-muted/60'}>
              {' '}
              {String(count(f.key)).padStart(2, '0')}
            </span>
          </span>
        </button>
      ))}
    </div>
  );
}

export function Projects({ index }: { index: string }) {
  const [filter, setFilter] = useState<Filter>('all');
  const shown = projects.filter(
    (p) => filter === 'all' || p.categories.includes(filter),
  );

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
      <SectionHeading
        index={index}
        title="Projects"
        aside={<FilterBar active={filter} onChange={setFilter} />}
      />
      {/* Filter row for small screens (the aside is hidden there). */}
      <div className="mb-12 md:hidden">
        <FilterBar active={filter} onChange={setFilter} />
      </div>

      <motion.div layout className="grid gap-x-8 gap-y-16 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => {
            const fig = projects.findIndex((q) => q.slug === p.slug) + 1;
            return (
              <motion.a
                layout
                key={p.slug}
                href={`#/project/${p.slug}`}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{
                  duration: 0.4,
                  ease: [0.22, 1, 0.36, 1],
                  layout: { type: 'spring', stiffness: 300, damping: 32 },
                }}
                className="group block"
              >
                <FigureFrame>
                  <img
                    src={p.image.src}
                    alt={p.image.alt}
                    loading="lazy"
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                  />
                </FigureFrame>
                <div className="mt-4 flex items-baseline justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
                  <span>
                    FIG. {String(fig).padStart(2, '0')}
                  </span>
                  <span>{p.categories.join(' + ')}</span>
                </div>
                <div className="mt-3 flex items-start justify-between gap-4">
                  <h3 className="font-serif text-3xl leading-tight tracking-tight decoration-accent decoration-[3px] underline-offset-8 group-hover:underline">
                    {p.title}
                  </h3>
                  <ArrowUpRight
                    size={22}
                    className="mt-1.5 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </div>
                {p.team && (
                  <p className="mt-1.5 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                    <Users size={12} />
                    Team project{p.teamNote ? ` · ${p.teamNote}` : ''}
                  </p>
                )}
                <p className="mt-2.5 max-w-lg text-[15px] leading-relaxed text-muted">
                  {p.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <Tag key={t} label={t} />
                  ))}
                </div>
              </motion.a>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
