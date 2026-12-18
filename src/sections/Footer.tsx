import { ArrowUp, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { Reveal } from '../components/Reveal';

export function Footer() {
  const { links } = profile;
  const contacts = [
    { href: links.email ? `mailto:${links.email}` : null, label: 'Email', icon: Mail },
    { href: links.linkedin, label: 'LinkedIn', icon: Linkedin },
  ].filter((l): l is { href: string; label: string; icon: typeof Mail } => Boolean(l.href));

  return (
    <footer id="contact" className="border-t border-line">
      <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <Reveal>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-accent">
            Contact
          </p>
          <h2 className="font-script text-5xl font-semibold tracking-normal md:text-6xl">
            Get in touch
            <span className="ml-1.5 inline-block align-[-0.04em] text-[2.4em] leading-[0.55] text-accent">
              !
            </span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-wrap gap-3">
            {contacts.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto:') ? undefined : '_blank'}
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:border-fg hover:text-fg"
              >
                <Icon size={14} />
                {label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 md:px-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
            © {new Date().getFullYear()} David Lin
          </p>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0 });
            }}
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-muted transition-colors hover:text-fg"
          >
            Back to top
            <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
