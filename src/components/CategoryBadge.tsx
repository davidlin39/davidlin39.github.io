import type { CategoryLabel } from '../data/projects';

const STYLES: Record<CategoryLabel, { dot: string; text: string }> = {
  software: { dot: 'bg-cat-software', text: 'text-cat-software' },
  hardware: { dot: 'bg-cat-hardware', text: 'text-cat-hardware' },
  embedded: { dot: 'bg-cat-embedded', text: 'text-cat-embedded' },
};

/** Small color-coded category marker — square pad + label. */
export function CategoryBadge({ category }: { category: CategoryLabel }) {
  const s = STYLES[category];
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.18em] ${s.text}`}
    >
      <span aria-hidden className={`size-[7px] rounded-[1px] ${s.dot}`} />
      {category}
    </span>
  );
}
