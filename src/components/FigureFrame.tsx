import type { ReactNode } from 'react';

/**
 * A simple bordered figure — the "engineering sheet" framing used
 * across the site.
 */
export function FigureFrame({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="overflow-hidden rounded-xl border border-line bg-subtle">
        {children}
      </div>
    </div>
  );
}
