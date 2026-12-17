// ─────────────────────────────────────────────────────────────────────────────
// EXPERIENCE — the numbered timeline on the home page.
//
// HOW TO EDIT: add one object per role, most recent first. Remove the
// placeholder entries once you add real ones.
//
// Entries with `placeholder: true` are example entries: they render while you
// develop (`npm run dev`) but are automatically excluded from production
// builds so placeholder content can never ship by accident.
// ─────────────────────────────────────────────────────────────────────────────

export interface ExperienceEntry {
  /** Company, lab, or team name. */
  org: string;
  /** Optional link for the org name. */
  orgUrl?: string;
  /** Job title / role. */
  role: string;
  /** Display string, e.g. "Jun 2026 — Aug 2026". */
  dates: string;
  location?: string;
  /** Prose description of technical contributions (right column). */
  summary: string;
  /** Technologies used — rendered as mono tags. */
  tags?: string[];
  /** Dev-only example entry; hidden in production builds. */
  placeholder?: boolean;
}

export const experience: ExperienceEntry[] = [
  {
    org: 'Example Organization',
    role: 'Software Engineering Intern',
    dates: 'Jun 2026 — Aug 2026',
    location: 'Ithaca, NY',
    summary:
      'Describe your technical contributions here: what you built, the systems you worked on, and measurable outcomes. Keep it to two or three sentences.',
    tags: ['TypeScript', 'React'],
    placeholder: true,
  },
];

/** Entries actually rendered — placeholders are dev-only. */
export const visibleExperience = experience.filter(
  (entry) => !entry.placeholder || import.meta.env.DEV,
);
