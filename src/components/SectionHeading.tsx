import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionHeadingProps {
  title: string;
  /** Optional right-side slot (filters, links). */
  aside?: ReactNode;
}

/**
 * Section title over a hairline that "draws" across the page and ends in a
 * via-style pad — a subtle PCB-trace motif.
 */
export function SectionHeading({ title, aside }: SectionHeadingProps) {
  return (
    <Reveal>
      <div className="mb-8 flex items-end justify-between gap-6 md:mb-10">
        <h2 className="text-4xl font-semibold leading-none tracking-tight md:text-5xl">
          {title}
        </h2>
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
