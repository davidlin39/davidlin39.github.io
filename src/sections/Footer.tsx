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
    <footer id="contact" className="border-t border-white/15 bg-[#111110] text-[#faf9f6]">
      <div className="mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16">
        <Reveal>
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-[#d4584f]">
            Contact
          </p>
          <h2 className="font-script text-5xl font-semibold tracking-normal text-[#faf9f6] md:text-6xl">
            Get in touch<span className="text-[#d4584f]">!</span>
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
                className="inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#eceae3] transition-colors hover:border-white hover:bg-white/10 hover:text-white"
              >
                <Icon size={14} />
                {label}
              </a>
            ))}
          </div>
        </Reveal>
      </div>
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 md:px-10">
          <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#a29d90]">
            © {new Date().getFullYear()} David Lin
          </p>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0 });
            }}
            className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#a29d90] transition-colors hover:text-white"
          >
            Back to top
            <ArrowUp size={13} />
          </a>
        </div>
      </div>
    </footer>
  );
}
