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
  /** Optional prose description of technical contributions (right column). */
  summary?: string;
  /** Technologies used — rendered as mono tags. */
  tags?: string[];
  /** Dev-only example entry; hidden in production builds. */
  placeholder?: boolean;
}

export const experience: ExperienceEntry[] = [
  {
    org: 'Power Integrations, Inc.',
    orgUrl: 'https://www.power.com/',
    role: 'Failure Analysis Intern',
    dates: 'Jun 2026 — Aug 2026',
    summary:
      'Investigated failures in customer returns and built a database of failure modes to support future investigations.',
  },
  {
    org: 'Zhang Research Group',
    orgUrl: 'https://zhang.ece.cornell.edu/',
    role: 'Research Assistant',
    dates: 'Jan 2026 — May 2026',
    summary:
      'Deployed the first complete, numerically verified SmolVLA inference pipeline to run on an AMD XDNA1 NPU.',
  },
  {
    org: 'ECE 2100, Introduction to Circuits',
    role: 'Teaching Assistant',
    dates: 'Jan 2026 — May 2026',
    summary: 'Led 6 labs and supported 100+ students.',
  },
];

/** Entries actually rendered — placeholders are dev-only. */
export const visibleExperience = experience.filter(
  (entry) => !entry.placeholder || import.meta.env.DEV,
);
