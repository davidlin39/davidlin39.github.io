import { TagIcon } from './TagIcon';

interface TagProps {
  label: string;
}

/** Small bordered chip used for technology tags. */
export function Tag({ label }: TagProps) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-line px-2.5 py-0.5 text-[11px] font-medium tracking-wide text-muted">
      <TagIcon label={label} />
      {label}
    </span>
  );
}
