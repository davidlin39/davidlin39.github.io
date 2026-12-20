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
      <div className="mb-5 flex items-end justify-between gap-6 md:mb-6">
        <h2 className="text-4xl font-semibold leading-none tracking-tight md:text-5xl">
          {title}
        </h2>
        {aside && <div className="hidden shrink-0 md:block">{aside}</div>}
      </div>
      <div className="mb-8 flex items-center md:mb-10">
        <svg
          viewBox="0 0 1000 20"
          preserveAspectRatio="none"
          className="h-5 flex-1 overflow-visible"
          aria-hidden="true"
        >
          <motion.path
            d="M 0 10 H 956 L 966 4 H 1000"
            fill="none"
            stroke="color-mix(in srgb, var(--muted) 50%, var(--line))"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>
        <motion.span
          aria-hidden
          className="relative -mt-3 flex size-3.5 shrink-0 items-center justify-center rounded-full border-2 border-accent bg-bg"
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.3, delay: 0.95 }}
        >
          <span className="size-1 rounded-full bg-accent" />
        </motion.span>
      </div>
    </Reveal>
  );
}
