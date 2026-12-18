import { ArrowUpRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { Tag } from '../components/Tag';
import { visibleExperience } from '../data/experience';

/** Numbered editorial timeline. Renders nothing when there's no real data. */
export function Experience() {
  if (visibleExperience.length === 0) return null;

  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
      <SectionHeading title="Experience" />
      <div>
        {visibleExperience.map((entry, i) => {
          const hasDetails = Boolean(entry.summary) || Boolean(entry.tags && entry.tags.length > 0);
          return (
            <Reveal key={`${entry.org}-${entry.role}`} delay={i * 0.06}>
              <div className="grid gap-4 border-t border-line py-8 last:border-b md:grid-cols-12 md:gap-8">
                <div className="font-mono text-sm text-muted md:col-span-1 md:pt-1">
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className={hasDetails ? 'md:col-span-4' : 'md:col-span-7'}>
                  <h3 className="font-serif text-2xl leading-tight md:text-3xl">
                    {entry.orgUrl ? (
                      <a
                        href={entry.orgUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-baseline gap-1.5 underline-offset-4 transition-colors hover:text-accent hover:underline"
                      >
                        {entry.org}
                        <ArrowUpRight
                          size={18}
                          className="shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        />
                      </a>
                    ) : (
                      entry.org
                    )}
                  </h3>
                  <p className="mt-1.5 text-[15px] text-muted">{entry.role}</p>
                  {hasDetails && (
                    <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                      {entry.dates}
                      {entry.location ? ` · ${entry.location}` : ''}
                    </p>
                  )}
                </div>
                {hasDetails ? (
                  <div className="md:col-span-7">
                    {entry.summary && (
                      <p className="max-w-xl text-[15px] leading-relaxed text-muted">
                        {entry.summary}
                      </p>
                    )}
                    {entry.tags && entry.tags.length > 0 && (
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {entry.tags.map((t) => (
                          <Tag key={t} label={t} />
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted md:col-span-4 md:self-center md:text-right">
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
