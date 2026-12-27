import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, Trophy, Users } from 'lucide-react';
import type { ReactNode } from 'react';
import { CategoryBadge } from '../components/CategoryBadge';
import { FigureFrame } from '../components/FigureFrame';
import { Slideshow } from '../components/Slideshow';
import { Tag } from '../components/Tag';
import { projects, type Project } from '../data/projects';
import { useHomeNav } from '../hooks/useHashRoute';

const ease = [0.22, 1, 0.36, 1] as const;

/** Editorial two-column block: heading left, content right. */
function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.45, ease }}
      className="grid gap-4 border-t border-line py-7 md:grid-cols-12 md:gap-8 md:py-8"
    >
      <div className="md:col-span-4">
        <h2 className="text-xl font-semibold tracking-tight md:text-2xl">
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

  return (
    <article className="mx-auto max-w-6xl px-6 pb-16 pt-24 md:px-10 md:pt-28">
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
          className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-muted transition-colors hover:text-fg"
        >
          <ArrowLeft size={13} />
          All projects
        </a>

        <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2">
          {(project.categoryBadges ?? project.categories).map((c) => (
            <CategoryBadge key={c} category={c} />
          ))}
          {project.team && (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
              <Users size={12} />
              {project.teamNote || 'Team project'}
            </span>
          )}
          {project.award && (
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-award">
              <Trophy size={12} />
              {project.award}
            </span>
          )}
        </div>

        <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-tight md:text-6xl">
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
                className="inline-flex items-center gap-2 rounded-full border border-fg px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] transition-colors hover:border-accent hover:text-accent"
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
          <picture className="block">
            {project.image.reducedMotionSrc && (
              <source
                srcSet={project.image.reducedMotionSrc}
                media="(prefers-reduced-motion: reduce)"
              />
            )}
            <img
              src={project.image.src}
              alt={project.image.alt}
              className="aspect-[4/3] w-full object-cover"
            />
          </picture>
        </FigureFrame>
      </motion.div>

      <div className="mt-10">
        {cs.overview && (
          <Section title="Overview">
            <p>{cs.overview}</p>
          </Section>
        )}
        {cs.problem && (
          <Section title="Motivation">
            <p>{cs.problem}</p>
          </Section>
        )}
        {cs.architecture && cs.architecture.length > 0 && (
          <Section title="Architecture">
            <Paragraphs items={cs.architecture} />
          </Section>
        )}
        {cs.contributions && cs.contributions.length > 0 && (
          <Section title="Contributions">
            <BulletList items={cs.contributions} />
          </Section>
        )}
        {cs.challenges && cs.challenges.length > 0 && (
          <Section title="Engineering challenges">
            <BulletList items={cs.challenges} />
          </Section>
        )}
        {cs.results && cs.results.length > 0 && (
          <Section title="Results">
            <BulletList items={cs.results} />
          </Section>
        )}
        {cs.gallery && cs.gallery.length > 0 && (
          <Section title="Gallery">
            <Slideshow images={cs.gallery} />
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
        viewport={{ once: true, amount: 0.05 }}
        transition={{ duration: 0.4 }}
        href={`#/project/${next.slug}`}
        className="group mt-8 flex items-center justify-between rounded-xl border border-line px-6 py-6 transition-colors hover:border-fg md:px-8"
      >
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
            Next project
          </p>
          <p className="mt-1 text-2xl font-semibold tracking-tight">{next.title}</p>
        </div>
        <ArrowUpRight
          size={26}
          className="text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
        />
      </motion.a>
    </article>
  );
}
