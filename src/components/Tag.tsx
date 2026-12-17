interface TagProps {
  label: string;
}

/** Small bordered mono chip used for technology tags. */
export function Tag({ label }: TagProps) {
  return (
    <span className="inline-block rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] tracking-wide text-muted">
      {label}
    </span>
  );
}
