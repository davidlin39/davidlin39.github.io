import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Users } from 'lucide-react';
import type { ReactNode } from 'react';
import { CategoryBadge } from '../components/CategoryBadge';
import { FigureFrame } from '../components/FigureFrame';
import { Tag } from '../components/Tag';
import { projects, type Project } from '../data/projects';
import { useHomeNav } from '../hooks/useHashRoute';

const ease = [0.22, 1, 0.36, 1] as const;

/** Editorial two-column block: mono label left, content right. */
function Section({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, ease }}
      className="grid gap-4 border-t border-line py-10 md:grid-cols-12 md:gap-8 md:py-12"
    >
      <div className="md:col-span-4">
        <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-accent">
          {index}
        </p>
        <h2 className="mt-1 font-serif text-2xl tracking-tight md:text-3xl">
          {title}
        </h2>
      </div>
      <div className="space-y-4 text-[15px] leading-relaxed text-muted md:col-span-8">
        {children}
      </div>
    </motion.section>
  );
}

function Paragraphs({ items }: { items: string[] }) {
  return (
    <>
      {items.map((t, i) => (
        <p key={i}>{t}</p>
      ))}
    </>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-accent">
      {items.map((t, i) => (
        <li key={i}>{t}</li>
      ))}
    </ul>
  );
}

export function ProjectCaseStudy({ project }: { project: Project }) {
  const cs = project.caseStudy;
  const goTo = useHomeNav();
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(idx + 1) % projects.length];
  let n = 0;
  const num = () => String(++n).padStart(2, '0');

  return (
    <article className="mx-auto max-w-6xl px-6 pb-24 pt-28 md:px-10 md:pt-36">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease }}
      >
        <a
          href="#projects"
          onClick={(e) => {
            e.preventDefault();
            goTo('projects');
          }}
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.25em] text-muted transition-colors hover:text-fg"
        >
          <ArrowLeft size={13} />
          All projects
        </a>

        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
          {project.categories.map((c) => (
            <CategoryBadge key={c} category={c} />
          ))}
          {project.team && (
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
              <Users size={12} />
              Team project{project.teamNote ? ` · ${project.teamNote}` : ''}
            </span>
          )}
        </div>

        <h1 className="mt-4 font-serif text-5xl leading-[1.02] tracking-tight md:text-7xl">
          {project.title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
          {project.description}
        </p>

        {project.links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-fg px-5 py-2.5 font-mono text-xs uppercase tracking-[0.2em] transition-colors hover:border-accent hover:text-accent"
              >
                {l.label}
                <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.12, ease }}
        className="mt-12"
      >
        <FigureFrame>
          <img
            src={project.image.src}
            alt={project.image.alt}
            className="aspect-[16/9] w-full object-cover"
          />
        </FigureFrame>
      </motion.div>

      <div className="mt-10">
        {cs.overview && (
          <Section index={num()} title="Overview">
            <p>{cs.overview}</p>
          </Section>
        )}
        {cs.problem && (
          <Section index={num()} title="Problem & motivation">
            <p>{cs.problem}</p>
          </Section>
        )}
        {cs.architecture && cs.architecture.length > 0 && (
          <Section index={num()} title="Technical architecture">
            <Paragraphs items={cs.architecture} />
          </Section>
        )}
        {cs.contributions && cs.contributions.length > 0 && (
          <Section index={num()} title={project.team ? 'My contributions' : 'Contributions'}>
            <BulletList items={cs.contributions} />
          </Section>
        )}
        {cs.challenges && cs.challenges.length > 0 && (
          <Section index={num()} title="Engineering challenges">
            <BulletList items={cs.challenges} />
          </Section>
        )}
        {cs.results && cs.results.length > 0 && (
          <Section index={num()} title="Results & measurements">
            <BulletList items={cs.results} />
          </Section>
        )}
        {cs.gallery && cs.gallery.length > 0 && (
          <Section index={num()} title="Gallery">
            <div className="grid gap-6 sm:grid-cols-2">
              {cs.gallery.map((g) => (
                <figure key={g.src} className="border border-line bg-subtle p-2">
                  <img src={g.src} alt={g.alt} className="w-full" loading="lazy" />
                  <figcaption className="px-1 pb-1 pt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    {g.alt}
                  </figcaption>
                </figure>
              ))}
            </div>
          </Section>
        )}
        <div className="border-t border-line">
          <div className="flex flex-wrap items-center gap-1.5 py-8">
            {project.tags.map((t) => (
              <Tag key={t} label={t} />
            ))}
          </div>
        </div>
      </div>

      <motion.a
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        href={`#/project/${next.slug}`}
        className="group mt-8 flex items-center justify-between border border-line px-6 py-6 transition-colors hover:border-fg md:px-8"
      >
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-muted">
            Next project
          </p>
          <p className="mt-1 font-serif text-3xl tracking-tight">{next.title}</p>
        </div>
        <ArrowUpRight
          size={26}
          className="text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
        />
      </motion.a>
    </article>
  );
}
