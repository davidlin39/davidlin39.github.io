import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { Tag } from '../components/Tag';
import { visibleExperience } from '../data/experience';

/** Numbered editorial timeline. Renders nothing when there's no real data. */
export function Experience() {
  if (visibleExperience.length === 0) return null;

  return (
    <section id="experience" className="mx-auto max-w-6xl px-6 py-24 md:px-10 md:py-32">
      <SectionHeading index="01" title="Experience" />
      <div>
        {visibleExperience.map((entry, i) => (
          <Reveal key={`${entry.org}-${entry.role}`} delay={i * 0.06}>
            <div className="grid gap-4 border-t border-line py-10 last:border-b md:grid-cols-12 md:gap-8">
              <div className="flex items-baseline gap-3 font-mono text-sm text-muted md:col-span-1">
                <span>{String(i + 1).padStart(2, '0')}</span>
                <span aria-hidden className="hidden w-5 border-t border-line md:inline-block" />
              </div>
              <div className="md:col-span-4">
                <h3 className="font-serif text-2xl leading-tight md:text-3xl">
                  {entry.orgUrl ? (
                    <a
                      href={entry.orgUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="underline-offset-4 hover:underline"
                    >
                      {entry.org}
                    </a>
                  ) : (
                    entry.org
                  )}
                </h3>
                <p className="mt-1.5 text-[15px]">{entry.role}</p>
                <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
                  {entry.dates}
                  {entry.location ? ` · ${entry.location}` : ''}
                </p>
              </div>
              <div className="md:col-span-7">
                <p className="max-w-xl text-[15px] leading-relaxed text-muted">
                  {entry.summary}
                </p>
                {entry.tags && entry.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {entry.tags.map((t) => (
                      <Tag key={t} label={t} />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
