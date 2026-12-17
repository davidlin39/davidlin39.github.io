import type { ReactNode } from 'react';

const MARK = 9;

/**
 * A bordered figure with camera-style crop/registration marks in the
 * corners — the "engineering sheet" framing used across the site.
 */
export function FigureFrame({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
}) {
  const corners = [
    { top: -MARK - 6, left: -MARK - 6 },
    { top: -MARK - 6, right: -MARK - 6 },
    { bottom: -MARK - 6, left: -MARK - 6 },
    { bottom: -MARK - 6, right: -MARK - 6 },
  ];
  return (
    <div className={`relative ${className}`}>
      {corners.map((pos, i) => (
        <svg
          key={i}
          aria-hidden
          width={MARK}
          height={MARK}
          viewBox="0 0 9 9"
          className="pointer-events-none absolute z-10 text-muted"
          style={{ ...pos, opacity: 0.7 }}
        >
          <path d="M4.5 0 V9 M0 4.5 H9" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      ))}
      <div className="overflow-hidden border border-line bg-subtle">
        {children}
      </div>
    </div>
  );
}
