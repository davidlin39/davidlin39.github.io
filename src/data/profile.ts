// ─────────────────────────────────────────────────────────────────────────────
// PROFILE — personal information, links, and hero content.
//
// PLACEHOLDERS: fields marked PLACEHOLDER still need real values.
// Any link left as `null` is automatically hidden from the UI — nothing
// renders until you fill it in.
// ─────────────────────────────────────────────────────────────────────────────

export interface Profile {
  name: string;
  /** Short mono label shown above the name (e.g. a location or status). */
  eyebrow: string;
  /** One-line subtitle under the name. */
  subtitle: string[];
  /** Intro paragraphs in the hero. */
  intro: string[];
  /** Portrait image. Replace public/images/portrait.svg with a real photo
   *  (e.g. public/images/portrait.jpg) and update `src` below. */
  portrait: { src: string; alt: string; caption: string };
  links: {
    github: string;
    /** PLACEHOLDER — paste your LinkedIn URL, e.g. "https://www.linkedin.com/in/…" */
    linkedin: string | null;
    /** PLACEHOLDER — your email, e.g. "dl123@cornell.edu" (no "mailto:" prefix) */
    email: string | null;
    /** Points at public/resume.pdf. A placeholder PDF ships with the site —
     *  drop your real resume at public/resume.pdf to replace it. */
    resume: string;
  };
}

export const profile: Profile = {
  name: 'David Lin',
  eyebrow: 'NYC',
  subtitle: [
    'Electrical & Computer Engineering and Computer Science',
    'at Cornell University',
  ],
  intro: [
    "Hi, I'm David! I'm an engineering student at Cornell interested in building systems across the hardware-software stack. My interests range from computer architecture and digital circuit design to full-stack development and machine learning.",
    'When I’m away from my keyboard, I’m usually checking out a stand-up comedy show, getting lost in a playlist, or exploring a new trail.',
  ],
  portrait: {
    src: '/images/portrait.jpg',
    alt: 'Portrait of David Lin',
    caption: '',
  },
  links: {
    github: 'https://github.com/davidlin39',
    linkedin: null, // PLACEHOLDER — hidden until set
    email: 'dlin224055@gmail.com',
    resume: '/resume.pdf',
  },
};
