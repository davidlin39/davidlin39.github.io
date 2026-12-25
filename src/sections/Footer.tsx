import { ArrowUp, Linkedin, Mail } from 'lucide-react';
import { profile } from '../data/profile';
import { Reveal } from '../components/Reveal';

function syncLedBlink(el: Element | null) {
  if (!el || typeof el.getAnimations !== 'function') return;
  for (const anim of el.getAnimations()) {
    if (anim instanceof CSSAnimation && anim.animationName === 'led-blink') {
      anim.startTime = 0;
    }
  }
}

export function Footer() {
  const { links } = profile;
  const contacts = [
    { href: links.email ? `mailto:${links.email}` : null, label: 'Email', icon: Mail },
    { href: links.linkedin, label: 'LinkedIn', icon: Linkedin },
  ].filter((l): l is { href: string; label: string; icon: typeof Mail } => Boolean(l.href));

  return (
    <footer id="contact" className="border-t border-white/15 bg-[#111110] text-[#faf9f6]">
      <div className="relative overflow-hidden">
        {/* Decorative PCB background art (no grid) */}
        <svg
          viewBox="0 0 1200 280"
          preserveAspectRatio="xMaxYMid slice"
          className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
          aria-hidden="true"
        >
          <defs>
            <filter id="footer-led-glow" x="-100%" y="-100%" width="300%" height="300%">
              <feGaussianBlur stdDeviation="2.5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Routed PCB traces */}
          <g
            fill="none"
            stroke="rgba(255, 255, 255, 0.11)"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {/* Left-to-center bus traces */}
            <path d="M 460 76 H 575 L 605 106 H 712" />
            <path d="M 505 110 H 590 L 614 134 H 712" />
            <path d="M 535 192 H 635 L 665 162 H 712" />
            <path d="M 480 232 H 661 L 685 208 H 728 L 744 192 V 188" />

            {/* Right traces from main footer IC through SMD passives to secondary IC */}
            <path d="M 848 106 H 928" />
            <path d="M 956 106 H 980 L 990 96 H 1006" />
            <path d="M 848 134 H 928" />
            <path d="M 956 134 H 980 L 988 126 H 1006" />
            <path d="M 848 162 H 945 L 975 192 H 1085" />
          </g>

          {/* Main auxiliary IC (x=720, y=84, w=120, h=96) */}
          <g>
            {[744, 776, 808].map((px) => (
              <g key={`fh-${px}`}>
                <rect x={px - 2.5} y={76} width="5" height="8" rx="1" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" />
                <rect x={px - 2.5} y={180} width="5" height="8" rx="1" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" />
              </g>
            ))}
            {[106, 134, 162].map((py) => (
              <g key={`fv-${py}`}>
                <rect x={712} y={py - 2.5} width="8" height="5" rx="1" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" />
                <rect x={840} y={py - 2.5} width="8" height="5" rx="1" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" />
              </g>
            ))}
            <rect x="720" y="84" width="120" height="96" rx="7" fill="rgba(255,255,255,0.035)" stroke="rgba(255,255,255,0.14)" strokeWidth="1.6" />
            <rect x="728" y="92" width="104" height="80" rx="4" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.1" />
            <circle
              ref={syncLedBlink}
              onAnimationStart={(e) => syncLedBlink(e.currentTarget)}
              cx="738"
              cy="102"
              r="3"
              fill="#d4584f"
              filter="url(#footer-led-glow)"
              className="led-blink"
            />
          </g>

          {/* Secondary IC (x=1014, y=72, w=72, h=82) */}
          <g>
            {[96, 126].map((py) => (
              <g key={`sv-${py}`}>
                <rect x={1006} y={py - 2.5} width="8" height="5" rx="1" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" />
                <rect x={1086} y={py - 2.5} width="8" height="5" rx="1" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.12)" strokeWidth="1.2" />
              </g>
            ))}
            <rect x="1014" y="72" width="72" height="82" rx="6" fill="rgba(255,255,255,0.035)" stroke="rgba(255,255,255,0.14)" strokeWidth="1.5" />
            <rect x="1021" y="79" width="58" height="68" rx="3" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
            <circle cx="1029" cy="87" r="2.5" fill="#d4584f" filter="url(#footer-led-glow)" />
          </g>

          {/* Connected SMD passives */}
          {[106, 134].map((cy) => (
            <g key={`smd-${cy}`}>
              <rect x="928" y={cy - 6} width="28" height="12" rx="2" fill="#111110" stroke="rgba(255,255,255,0.14)" strokeWidth="1.3" />
              <rect x="928" y={cy - 6} width="6" height="12" rx="1" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.14)" strokeWidth="1.1" />
              <rect x="950" y={cy - 6} width="6" height="12" rx="1" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.14)" strokeWidth="1.1" />
            </g>
          ))}

          {/* Vias at trace endpoints */}
          {[
            [460, 76], [505, 110], [535, 192], [480, 232],
            [1085, 192],
          ].map(([cx, cy], idx) => (
            <circle
              key={`fv-${idx}`}
              cx={cx}
              cy={cy}
              r="3.5"
              fill="#111110"
              stroke="rgba(255, 255, 255, 0.16)"
              strokeWidth="1.5"
            />
          ))}

          {/* Corner mounting hole */}
          <g>
            <circle cx="1142" cy="214" r="13" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1.2" strokeDasharray="3 3" />
            <circle cx="1142" cy="214" r="6.5" fill="#111110" stroke="rgba(255,255,255,0.16)" strokeWidth="1.6" />
            <circle cx="1142" cy="214" r="2" fill="rgba(255,255,255,0.18)" />
          </g>
        </svg>

        <div className="relative z-10 mx-auto max-w-6xl px-6 py-12 md:px-10 md:py-16">
          <Reveal>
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
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#111110]/70 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-[#eceae3] backdrop-blur-[2px] transition-colors hover:border-white hover:bg-white/10 hover:text-white"
                >
                  <Icon size={14} />
                  {label}
                </a>
              ))}
            </div>
          </Reveal>
        </div>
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
