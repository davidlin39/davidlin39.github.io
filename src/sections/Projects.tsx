import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Trophy, Users } from 'lucide-react';
import { CategoryBadge } from '../components/CategoryBadge';
import { FigureFrame } from '../components/FigureFrame';
import { SectionHeading } from '../components/SectionHeading';
import { Tag } from '../components/Tag';
import { projects, type Category } from '../data/projects';

type Filter = 'all' | Category;

const FILTERS: { key: Filter; label: string; dot: string; activeDot?: string }[] = [
  { key: 'all', label: 'All', dot: 'bg-fg', activeDot: 'bg-bg' },
  { key: 'software', label: 'Software', dot: 'bg-cat-software' },
  { key: 'hardware', label: 'Hardware', dot: 'bg-cat-hardware' },
];

function FilterBar({
  active,
  onChange,
}: {
  active: Filter;
  onChange: (f: Filter) => void;
}) {
  // Both FilterBars (desktop aside + mobile row) are mounted at once; a shared
  // layoutId would make the pill migrate into the display:none instance and
  // leave the active label (text-bg) unreadable. Give each bar its own id.
  const pillId = `${useId()}-filter-pill`;
  return (
    <div className="flex flex-wrap gap-1" role="tablist" aria-label="Filter projects">
      {FILTERS.map((f) => (
        <button
          key={f.key}
          role="tab"
          aria-selected={active === f.key}
          onClick={() => onChange(f.key)}
          className={`relative rounded-full px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.08em] transition-colors sm:px-4 sm:text-xs sm:tracking-[0.16em] ${
            active === f.key ? 'text-bg' : 'text-muted hover:text-fg'
          }`}
        >
          {active === f.key && (
            <motion.span
              layoutId={pillId}
              className="absolute inset-0 rounded-full bg-fg"
              transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            />
          )}
          <span className="relative z-10 inline-flex items-center gap-1.5 sm:gap-2">
            <span
              aria-hidden
              className={`size-[7px] rounded-[1px] transition-colors ${
                active === f.key && f.activeDot ? f.activeDot : f.dot
              }`}
            />
            {f.label}
          </span>
        </button>
      ))}
    </div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState<Filter>('all');
  const shown = projects.filter(
    (p) => filter === 'all' || p.categories.includes(filter),
  );

  return (
    <section id="projects" className="mx-auto max-w-6xl px-6 py-10 md:px-10 md:py-14">
      <SectionHeading
        title="Projects"
        aside={<FilterBar active={filter} onChange={setFilter} />}
      />
      {/* Filter row for small screens (the aside is hidden there). */}
      <div className="mb-8 md:hidden">
        <FilterBar active={filter} onChange={setFilter} />
      </div>

      <motion.div layout className="grid gap-x-8 gap-y-12 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {shown.map((p) => {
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
                  <picture className="block">
                    {p.image.reducedMotionSrc && (
                      <source
                        srcSet={p.image.reducedMotionSrc}
                        media="(prefers-reduced-motion: reduce)"
                      />
                    )}
                    <img
                      src={p.image.src}
                      alt={p.image.alt}
                      loading="lazy"
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                    />
                  </picture>
                </FigureFrame>
                <div className="mt-4 flex items-center gap-4">
                  {(p.categoryBadges ?? p.categories).map((c) => (
                    <CategoryBadge key={c} category={c} />
                  ))}
                </div>
                <div className="mt-3 flex items-start justify-between gap-4">
                  <h3 className="text-2xl font-semibold leading-tight tracking-tight decoration-accent decoration-[3px] underline-offset-8 group-hover:underline">
                    {p.title}
                  </h3>
                  <ArrowUpRight
                    size={22}
                    className="mt-1.5 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </div>
                {(p.team || p.award) && (
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1">
                    {p.team && (
                      <p className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                        <Users size={12} />
                        {p.teamNote || 'Team project'}
                      </p>
                    )}
                    {p.award && (
                      <p className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-award">
                        <Trophy size={12} />
                        {p.award}
                      </p>
                    )}
                  </div>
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
