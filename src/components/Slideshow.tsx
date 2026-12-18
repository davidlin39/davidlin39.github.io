import { useCallback, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FigureFrame } from './FigureFrame';

interface Slide {
  src: string;
  alt: string;
}

/**
 * Framed image slideshow — arrows, keyboard navigation, and a
 * mono counter/caption bar underneath.
 */
export function Slideshow({ images }: { images: Slide[] }) {
  const [index, setIndex] = useState(0);
  const go = useCallback(
    (d: number) => setIndex((i) => (i + d + images.length) % images.length),
    [images.length],
  );
  const slide = images[index];

  return (
    <div
      tabIndex={0}
      role="group"
      aria-label="Image slideshow"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft') go(-1);
        if (e.key === 'ArrowRight') go(1);
      }}
      className="outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
    >
      <FigureFrame className="relative">
        <div className="relative aspect-[4/3]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 h-full w-full object-contain"
            />
          </AnimatePresence>
          <button
            onClick={() => go(-1)}
            aria-label="Previous image"
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-line bg-bg/85 p-2.5 text-muted backdrop-blur-sm transition-colors hover:border-fg hover:text-fg"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={() => go(1)}
            aria-label="Next image"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-line bg-bg/85 p-2.5 text-muted backdrop-blur-sm transition-colors hover:border-fg hover:text-fg"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </FigureFrame>
      <div className="mt-4 flex items-baseline justify-between gap-6 text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
        <span className="shrink-0">
          {String(index + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
        </span>
        <span className="text-right">{slide.alt}</span>
      </div>
    </div>
  );
}
