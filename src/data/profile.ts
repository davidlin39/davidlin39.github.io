export interface Profile {
  name: string;
  eyebrow: string;
  subtitle: string[];
  intro: string[];
  portrait: { src: string; alt: string; caption: string };
  links: {
    github: string;
    linkedin: string | null;
    email: string | null;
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
    'When I’m away from my keyboard, I’m usually checking out a comedy show, getting lost in a playlist, or exploring a new trail.',
  ],
  portrait: {
    src: '/images/portrait.jpg',
    alt: 'Portrait of David Lin',
    caption: '',
  },
  links: {
    github: 'https://github.com/davidlin39',
    linkedin: null,
    email: 'dlin224055@gmail.com',
    resume: '/resume.pdf',
  },
};
