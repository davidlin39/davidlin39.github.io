export interface ExperienceEntry {
  org: string;
  orgUrl?: string;
  role: string;
  dates: string;
  location?: string;
  summary?: string;
  tags?: string[];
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
