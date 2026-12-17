import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  /** Small mono kicker, e.g. "01". */
  index?: string;
  title: string;
  /** Optional right-side slot (filters, links). */
  aside?: ReactNode;
}

export function SectionHeading({ index, title, aside }: SectionHeadingProps) {
  return (
    <Reveal>
      <div className="mb-10 flex items-end justify-between gap-6 md:mb-14">
        <div>
          {index && (
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-accent">
              {index}
            </p>
          )}
          <h2 className="font-serif text-5xl leading-none tracking-tight md:text-6xl">
            {title}
          </h2>
        </div>
        {aside && <div className="hidden shrink-0 md:block">{aside}</div>}
      </div>
      <div className="mb-10 h-px w-full bg-line md:mb-14" />
    </Reveal>
  );
}
