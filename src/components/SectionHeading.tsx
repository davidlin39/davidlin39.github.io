import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  /** Small mono kicker, e.g. "01". */
  index?: string;
  title: string;
  /** Optional right-side slot (filters, links). */
  aside?: ReactNode;
}

/**
 * Section title over a hairline that "draws" across the page and ends in a
 * via-style pad — a subtle PCB-trace motif.
 */
export function SectionHeading({ index, title, aside }: SectionHeadingProps) {
  return (
    <Reveal>
      <div className="mb-8 flex items-end justify-between gap-6 md:mb-10">
        <div>
          {index && (
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.25em] text-accent">
              — {index}
            </p>
          )}
          <h2 className="font-serif text-5xl leading-none tracking-tight md:text-6xl">
            {title}
          </h2>
        </div>
        {aside && <div className="hidden shrink-0 md:block">{aside}</div>}
      </div>
      <div className="mb-12 flex items-center md:mb-16">
        <motion.div
          className="h-px flex-1 origin-left bg-line"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.span
          aria-hidden
          className="size-2 rounded-full border-2 border-accent"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.3, delay: 0.95 }}
        />
      </div>
    </Reveal>
  );
}
