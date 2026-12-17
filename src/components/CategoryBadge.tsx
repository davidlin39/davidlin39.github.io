import type { Category } from '../data/projects';

const STYLES: Record<Category, { dot: string; text: string }> = {
  software: { dot: 'bg-cat-software', text: 'text-cat-software' },
  hardware: { dot: 'bg-cat-hardware', text: 'text-cat-hardware' },
};

/** Small color-coded category marker — square pad + mono label. */
export function CategoryBadge({ category }: { category: Category }) {
  const s = STYLES[category];
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.25em] ${s.text}`}
    >
      <span aria-hidden className={`size-[7px] rounded-[1px] ${s.dot}`} />
      {category}
    </span>
  );
}
