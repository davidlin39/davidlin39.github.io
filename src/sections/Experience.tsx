import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { Tag } from '../components/Tag';
import { visibleExperience } from '../data/experience';

/** Editorial timeline. Renders nothing when there's no real data. */
export function Experience() {
  if (visibleExperience.length === 0) return null;

  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-14 md:px-10 md:py-20">
      <SectionHeading title="Experience" />
      <div>
        {visibleExperience.map((entry, i) => {
          const hasDetails = Boolean(entry.summary) || Boolean(entry.tags && entry.tags.length > 0);
          return (
            <Reveal key={`${entry.org}-${entry.role}`} delay={i * 0.06}>
              <div className="grid gap-1.5 border-t border-line py-4 last:border-b md:grid-cols-12 md:gap-8 md:py-5">
                <div className={hasDetails ? 'md:col-span-5' : 'md:col-span-8'}>
                  <h3 className="text-lg font-medium leading-snug tracking-tight md:text-xl">
                    {entry.orgUrl ? (
                      <a
                        href={entry.orgUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-baseline gap-1.5 underline-offset-4 transition-colors hover:text-accent hover:underline"
                      >
                        {entry.org}
                        <ArrowUpRight
                          size={16}
                          className="shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        />
                      </a>
                    ) : (
                      entry.org
                    )}
                  </h3>
                  <p className="mt-0.5 text-sm text-muted">{entry.role}</p>
                  {hasDetails && (
                    <p className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
                      {entry.dates}
                      {entry.location ? ` · ${entry.location}` : ''}
                    </p>
                  )}
                </div>
                {hasDetails ? (
                  <div className="md:col-span-7">
                    {entry.summary && (
                      <p className="max-w-xl text-sm leading-relaxed text-muted">
                        {entry.summary}
                      </p>
                    )}
                    {entry.tags && entry.tags.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {entry.tags.map((t) => (
                          <Tag key={t} label={t} />
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted md:col-span-4 md:self-center md:text-right">
                    {entry.dates}
                    {entry.location ? ` · ${entry.location}` : ''}
                  </div>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
