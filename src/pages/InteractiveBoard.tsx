import { useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Experience } from '../sections/Experience';
import { Projects } from '../sections/Projects';
import type { InteractiveSection } from '../hooks/useHashRoute';

type Station = 'experience' | 'center' | 'projects';

const ease = [0.22, 1, 0.36, 1] as const;
const BG_STROKE = 'color-mix(in srgb, var(--muted) 48%, var(--line))';
const BG_FILL = 'color-mix(in srgb, var(--line) 48%, var(--subtle))';

/**
 * 4-lane PCB trace bus spanning 0..1000 horizontally and 0..240 vertically.
 * Paths are defined left-to-right (0 -> 1000) or right-to-left (1000 -> 0)
 * depending on signal travel direction so pathLength animates along the journey.
 */
const BUS_TRACES_LTR = [
  'M 0 48 H 240 L 285 24 H 715 L 760 48 H 1000',
  'M 0 96 H 310 L 345 78 H 655 L 690 96 H 1000',
  'M 0 144 H 310 L 345 162 H 655 L 690 144 H 1000',
  'M 0 192 H 240 L 285 216 H 715 L 760 192 H 1000',
];

const BUS_TRACES_RTL = [
  'M 1000 48 H 760 L 715 24 H 285 L 240 48 H 0',
  'M 1000 96 H 690 L 655 78 H 345 L 310 96 H 0',
  'M 1000 144 H 690 L 655 162 H 345 L 310 144 H 0',
  'M 1000 192 H 760 L 715 216 H 285 L 240 192 H 0',
];

const BUS_VIAS = [
  { cx: 240, cy: 48 },
  { cx: 760, cy: 48 },
  { cx: 310, cy: 96 },
  { cx: 690, cy: 96 },
  { cx: 310, cy: 144 },
  { cx: 690, cy: 144 },
  { cx: 240, cy: 192 },
  { cx: 760, cy: 192 },
];

function TraceBus({
  id,
  direction,
  lit,
  hovered,
  animationKey,
}: {
  id: string;
  direction: 'ltr' | 'rtl';
  lit: boolean;
  hovered: boolean;
  animationKey: number;
}) {
  const paths = direction === 'ltr' ? BUS_TRACES_LTR : BUS_TRACES_RTL;

  return (
    <svg
      viewBox="0 0 1000 240"
      preserveAspectRatio="none"
      className="pointer-events-none h-60 w-full overflow-visible"
      aria-hidden="true"
    >
      <defs>
        <filter id={`glow-${id}`} x="-10%" y="-30%" width="120%" height="160%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {paths.map((d, i) => (
        <g key={i}>
          {/* Base unlit trace */}
          <path
            d={d}
            fill="none"
            stroke={BG_STROKE}
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Hover pre-illumination */}
          <motion.path
            d={d}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={false}
            animate={{ opacity: hovered && !lit ? 0.55 : 0 }}
            transition={{ duration: 0.2 }}
          />

          {/* Energized signal propagating along the trace */}
          {lit && (
            <>
              <motion.path
                key={`lit-${animationKey}-${i}`}
                d={d}
                fill="none"
                stroke="var(--accent)"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter={`url(#glow-${id})`}
                initial={{ pathLength: 0, opacity: 0.95 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.85, delay: i * 0.04, ease }}
              />
              <motion.path
                key={`core-${animationKey}-${i}`}
                d={d}
                fill="none"
                stroke="var(--bg)"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0.9 }}
                animate={{ pathLength: 1, opacity: 0.75 }}
                transition={{ duration: 0.85, delay: i * 0.04, ease }}
              />
            </>
          )}
        </g>
      ))}

      {/* PCB via pads */}
      {BUS_VIAS.map((v, i) => (
        <circle
          key={i}
          cx={v.cx}
          cy={v.cy}
          r="4.5"
          fill={lit ? 'var(--accent)' : 'var(--bg)'}
          stroke={lit || hovered ? 'var(--accent)' : BG_STROKE}
          strokeWidth="2"
          className="transition-colors duration-300"
        />
      ))}
    </svg>
  );
}

/** Helper: SMD resistor/capacitor footprint (horizontal or vertical). */
function SmdPassive({
  x,
  y,
  vertical = false,
}: {
  x: number;
  y: number;
  vertical?: boolean;
}) {
  if (vertical) {
    return (
      <g>
        <rect x={x - 7} y={y - 14} width="14" height="28" rx="2" fill="var(--bg)" stroke={BG_STROKE} strokeWidth="1.5" />
        <rect x={x - 7} y={y - 14} width="14" height="6" rx="1" fill={BG_FILL} stroke={BG_STROKE} strokeWidth="1.25" />
        <rect x={x - 7} y={y + 8} width="14" height="6" rx="1" fill={BG_FILL} stroke={BG_STROKE} strokeWidth="1.25" />
      </g>
    );
  }
  return (
    <g>
      <rect x={x - 14} y={y - 7} width="28" height="14" rx="2" fill="var(--bg)" stroke={BG_STROKE} strokeWidth="1.5" />
      <rect x={x - 14} y={y - 7} width="6" height="14" rx="1" fill={BG_FILL} stroke={BG_STROKE} strokeWidth="1.25" />
      <rect x={x + 8} y={y - 7} width="6" height="14" rx="1" fill={BG_FILL} stroke={BG_STROKE} strokeWidth="1.25" />
    </g>
  );
}

/** Helper: Small auxiliary IC chip (SOIC or QFN style). */
function AuxChip({
  x,
  y,
  w,
  h,
  pinsH = 4,
  pinsV = 0,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  pinsH?: number;
  pinsV?: number;
}) {
  const hSpacing = pinsH > 1 ? (w - 24) / (pinsH - 1) : 0;
  const vSpacing = pinsV > 1 ? (h - 24) / (pinsV - 1) : 0;
  return (
    <g>
      {Array.from({ length: pinsH }).map((_, i) => {
        const px = x + 12 + i * hSpacing;
        return (
          <g key={`h-${i}`}>
            <rect x={px - 2.5} y={y - 8} width="5" height="8" rx="1" fill={BG_FILL} stroke={BG_STROKE} strokeWidth="1.2" />
            <rect x={px - 2.5} y={y + h} width="5" height="8" rx="1" fill={BG_FILL} stroke={BG_STROKE} strokeWidth="1.2" />
          </g>
        );
      })}
      {Array.from({ length: pinsV }).map((_, i) => {
        const py = y + 12 + i * vSpacing;
        return (
          <g key={`v-${i}`}>
            <rect x={x - 8} y={py - 2.5} width="8" height="5" rx="1" fill={BG_FILL} stroke={BG_STROKE} strokeWidth="1.2" />
            <rect x={x + w} y={py - 2.5} width="8" height="5" rx="1" fill={BG_FILL} stroke={BG_STROKE} strokeWidth="1.2" />
          </g>
        );
      })}
      <rect x={x} y={y} width={w} height={h} rx="6" fill={BG_FILL} stroke={BG_STROKE} strokeWidth="1.75" />
      <rect x={x + 6} y={y + 6} width={w - 12} height={h - 12} rx="3" fill="none" stroke={BG_STROKE} strokeWidth="1.1" opacity="0.75" />
      <circle cx={x + 12} cy={y + 12} r="2.75" fill={BG_STROKE} />
    </g>
  );
}

/** Helper: PCB mounting hole / corner fiducial. */
function MountingHole({ cx, cy }: { cx: number; cy: number }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="14" fill="none" stroke={BG_STROKE} strokeWidth="1.4" strokeDasharray="3 3" />
      <circle cx={cx} cy={cy} r="7.5" fill="var(--bg)" stroke={BG_STROKE} strokeWidth="2" />
      <circle cx={cx} cy={cy} r="2.25" fill={BG_STROKE} />
    </g>
  );
}

/** Helper: Pin header block (rows x cols). */
function PinHeader({
  x,
  y,
  rows,
  cols,
}: {
  x: number;
  y: number;
  rows: number;
  cols: number;
}) {
  const step = 16;
  const w = cols * step + 10;
  const h = rows * step + 10;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="3" fill="var(--bg)" stroke={BG_STROKE} strokeWidth="1.5" />
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => (
          <circle
            key={`${r}-${c}`}
            cx={x + 13 + c * step}
            cy={y + 13 + r * step}
            r="3.2"
            fill={BG_FILL}
            stroke={BG_STROKE}
            strokeWidth="1.4"
          />
        )),
      )}
    </g>
  );
}

/** Subtle decorative PCB layout surrounding each station's chip. */
function StationBackdrop({ variant }: { variant: 'center' | 'side' }) {
  return (
    <svg
      viewBox="0 0 1280 760"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none absolute inset-0 h-full w-full opacity-95"
      aria-hidden="true"
    >
      {/* Corner mounting holes */}
      <MountingHole cx={68} cy={68} />
      <MountingHole cx={1212} cy={68} />
      <MountingHole cx={68} cy={692} />
      <MountingHole cx={1212} cy={692} />

      {variant === 'center' ? (
        <>
          {/* Top-left routed traces & vias */}
          <g fill="none" stroke={BG_STROKE} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 205 162 V 205 L 250 250 H 355" />
            <path d="M 235 162 V 195 L 270 230 H 410 L 445 195 V 135" />
            <path d="M 265 162 V 185 L 290 210 H 395" />
            <path d="M 205 90 V 68 H 130" />
            <path d="M 265 90 V 68 H 360 L 390 98" />
            {/* Top-center pins fanning up from main chip */}
            <path d="M 555 220 V 145 L 520 110 H 460" />
            <path d="M 590 220 V 130 L 570 110 V 88" />
            <path d="M 625 220 V 88" />
            <path d="M 660 220 V 88" />
            <path d="M 695 220 V 130 L 715 110 V 88" />
            <path d="M 730 220 V 150 L 765 115 H 845" />
            {/* Top-right routed traces */}
            <path d="M 885 115 H 965" />
            <path d="M 885 135 H 965" />
            <path d="M 885 155 H 965" />
            <path d="M 1030 185 V 225 L 990 265 H 900" />
            <path d="M 1060 185 V 245 L 1020 285 H 935" />
            <path d="M 1090 120 H 1145 L 1170 145 V 210" />
            {/* Bottom-left routed traces */}
            <path d="M 185 570 V 525 L 230 480 H 330" />
            <path d="M 215 570 V 538 L 250 503 H 365" />
            <path d="M 245 570 V 550 L 275 520 H 385" />
            <path d="M 285 625 H 350" />
            <path d="M 140 625 H 100 V 560" />
            {/* Bottom-center pins fanning down from main chip */}
            <path d="M 555 540 V 615 L 520 650 H 460" />
            <path d="M 590 540 V 635 L 570 655 V 685" />
            <path d="M 625 540 V 665" />
            <path d="M 660 540 V 665" />
            <path d="M 695 540 V 635 L 715 655 V 685" />
            <path d="M 730 540 V 610 L 770 650 H 885" />
            {/* Bottom-right routed traces */}
            <path d="M 960 580 V 535 L 920 495 H 845" />
            <path d="M 995 580 V 520 L 950 475 H 885" />
            <path d="M 1030 580 V 545 L 1065 510 H 1140" />
            <path d="M 1065 652 V 690 H 1145" />
            <path d="M 995 652 V 685 H 870 L 840 655" />
          </g>

          {/* Vias */}
          {[
            [130, 68], [355, 250], [395, 210], [460, 110],
            [900, 265], [935, 285], [1170, 210], [330, 480],
            [365, 503], [385, 520], [100, 560], [460, 650],
            [570, 685], [625, 665], [660, 665], [715, 685],
            [845, 495], [885, 475], [1140, 510], [1145, 690],
          ].map(([cx, cy], idx) => (
            <circle
              key={`v-${idx}`}
              cx={cx}
              cy={cy}
              r="3.75"
              fill="var(--bg)"
              stroke={BG_STROKE}
              strokeWidth="1.75"
            />
          ))}

          {/* Auxiliary IC chips */}
          <AuxChip x={180} y={98} w={110} h={56} pinsH={4} />
          <AuxChip x={975} y={88} w={88} h={88} pinsH={4} pinsV={4} />
          <AuxChip x={165} y={578} w={110} h={64} pinsH={3} />
          <AuxChip x={945} y={588} w={140} h={56} pinsH={6} />

          {/* Crystal oscillator + load caps near top-center-left */}
          <g>
            <rect x="415" y="100" width="60" height="32" rx="14" fill={BG_FILL} stroke={BG_STROKE} strokeWidth="1.6" />
            <rect x="424" y="107" width="42" height="18" rx="8" fill="none" stroke={BG_STROKE} strokeWidth="1.15" opacity="0.8" />
          </g>

          {/* Pin headers */}
          <PinHeader x={556} y={52} rows={1} cols={6} />
          <PinHeader x={356} y={606} rows={2} cols={4} />

          {/* SMD passive arrays (resistors & decoupling capacitors) */}
          <SmdPassive x={865} y={115} />
          <SmdPassive x={865} y={135} />
          <SmdPassive x={865} y={155} />
          <SmdPassive x={115} y={165} vertical />
          <SmdPassive x={145} y={165} vertical />
          <SmdPassive x={595} y={605} />
          <SmdPassive x={685} y={605} />
          <SmdPassive x={835} y={615} vertical />
          <SmdPassive x={1145} y={605} vertical />
        </>
      ) : (
        <>
          {/* Lighter complementary PCB traces & components on Experience / Projects stations */}
          <g fill="none" stroke={BG_STROKE} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 220 140 V 185 L 265 230 H 380" />
            <path d="M 255 140 V 172 L 288 205 H 420" />
            <path d="M 960 145 H 1040 L 1085 190 V 255" />
            <path d="M 230 615 H 335 L 380 570" />
            <path d="M 940 580 L 985 625 H 1090" />
            <path d="M 605 220 V 115 L 575 85 H 510" />
            <path d="M 675 220 V 115 L 705 85 H 770" />
            <path d="M 605 540 V 640 L 575 670 H 510" />
            <path d="M 675 540 V 640 L 705 670 H 770" />
          </g>
          {[
            [380, 230], [420, 205], [1085, 255], [380, 570],
            [940, 580], [510, 85], [770, 85], [510, 670], [770, 670],
          ].map(([cx, cy], idx) => (
            <circle
              key={`sv-${idx}`}
              cx={cx}
              cy={cy}
              r="3.75"
              fill="var(--bg)"
              stroke={BG_STROKE}
              strokeWidth="1.75"
            />
          ))}
          <AuxChip x={185} y={84} w={96} h={48} pinsH={4} />
          <AuxChip x={990} y={596} w={96} h={48} pinsH={4} />
          <SmdPassive x={940} y={145} />
          <SmdPassive x={940} y={168} />
          <SmdPassive x={215} y={615} />
          <PinHeader x={595} y={64} rows={1} cols={4} />
        </>
      )}
    </svg>
  );
}

/** IC Chip package with metallic pins around all 4 sides. */
function ChipPackage({
  litLeft = false,
  litRight = false,
  glow = false,
  children,
}: {
  litLeft?: boolean;
  litRight?: boolean;
  glow?: boolean;
  children: ReactNode;
}) {
  const topBottomPins = [0, 1, 2, 3, 4, 5];

  return (
    <div className="relative flex size-60 items-center justify-center sm:size-72">
      {/* Top pins */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-4 inset-x-10 flex justify-between"
      >
        {topBottomPins.map((p) => (
          <span
            key={p}
            className="h-4 w-2 rounded-t-[2px] border border-b-0 border-line bg-subtle"
          />
        ))}
      </div>

      {/* Bottom pins */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-4 inset-x-10 flex justify-between"
      >
        {topBottomPins.map((p) => (
          <span
            key={p}
            className="h-4 w-2 rounded-b-[2px] border border-t-0 border-line bg-subtle"
          />
        ))}
      </div>

      {/* Left pins (pixel-aligned with the 4-lane trace bus at y = 48, 96, 144, 192 of h-60) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-4 top-1/2 h-60 w-4 -translate-y-1/2"
      >
        {[48, 96, 144, 192].map((y) => (
          <span
            key={y}
            style={{ top: `${y}px` }}
            className={`absolute left-0 h-2 w-4 -translate-y-1/2 rounded-l-[2px] border border-r-0 transition-colors duration-300 ${
              litLeft ? 'border-accent bg-accent' : 'border-line bg-subtle'
            }`}
          />
        ))}
      </div>

      {/* Right pins (pixel-aligned with the 4-lane trace bus at y = 48, 96, 144, 192 of h-60) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 top-1/2 h-60 w-4 -translate-y-1/2"
      >
        {[48, 96, 144, 192].map((y) => (
          <span
            key={y}
            style={{ top: `${y}px` }}
            className={`absolute right-0 h-2 w-4 -translate-y-1/2 rounded-r-[2px] border border-l-0 transition-colors duration-300 ${
              litRight ? 'border-accent bg-accent' : 'border-line bg-subtle'
            }`}
          />
        ))}
      </div>

      {/* Package body */}
      <div
        className={`relative z-10 flex size-full flex-col items-center justify-center rounded-2xl border-2 bg-subtle p-6 shadow-md transition-all duration-300 ${
          glow
            ? 'border-accent shadow-[0_0_28px_-6px_var(--accent)]'
            : 'border-fg/80'
        }`}
      >
        {/* Inner die outline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-xl border border-line/90"
        />
        {children}
      </div>
    </div>
  );
}

export function InteractiveBoard({ section }: { section: InteractiveSection }) {
  const prefersReducedMotion = useReducedMotion();
  const [station, setStation] = useState<Station>('center');
  const [litBus, setLitBus] = useState<'left' | 'right' | null>(null);
  const [busDirection, setBusDirection] = useState<'ltr' | 'rtl'>('ltr');
  const [hoveredBus, setHoveredBus] = useState<'left' | 'right' | null>(null);
  const [animKey, setAnimKey] = useState(0);

  const panTo = (next: Station) => {
    if (next === station) return;
    setHoveredBus(null);

    if (station === 'center' && next === 'experience') {
      setLitBus('left');
      setBusDirection('rtl');
    } else if (station === 'experience' && next === 'center') {
      setLitBus('left');
      setBusDirection('ltr');
    } else if (station === 'center' && next === 'projects') {
      setLitBus('right');
      setBusDirection('ltr');
    } else if (station === 'projects' && next === 'center') {
      setLitBus('right');
      setBusDirection('rtl');
    }

    setAnimKey((k) => k + 1);
    setStation(next);
  };

  const trackX =
    station === 'experience'
      ? '0%'
      : station === 'center'
        ? '-33.333333%'
        : '-66.666667%';

  const otherSection = section === 'experience' ? 'projects' : 'experience';

  return (
    <div className="relative min-h-[calc(100vh-4rem)] pt-16">
      <AnimatePresence mode="wait">
        {section === 'hub' ? (
          <motion.section
            key="hub"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease }}
            className="relative h-[calc(100vh-4rem)] w-full overflow-hidden select-none"
          >
            {/* Subtle PCB dot-grid backdrop */}
            <div
              aria-hidden="true"
              className="dotgrid pointer-events-none absolute inset-0 opacity-75"
            />

            {/* 3-station horizontal panning PCB canvas */}
            <motion.div
              className="relative flex h-full w-[300%]"
              initial={false}
              animate={{ x: trackX }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.9, ease }
              }
            >
              {/* Left trace bridge: Experience chip (16.67%) <-> Main chip (50%) */}
              <div className="pointer-events-none absolute left-[16.6667%] top-1/2 z-10 w-[33.3333%] -translate-y-1/2">
                <TraceBus
                  id="left"
                  direction={busDirection}
                  lit={litBus === 'left'}
                  hovered={hoveredBus === 'left'}
                  animationKey={animKey}
                />
              </div>

              {/* Right trace bridge: Main chip (50%) <-> Projects chip (83.33%) */}
              <div className="pointer-events-none absolute left-[50%] top-1/2 z-10 w-[33.3333%] -translate-y-1/2">
                <TraceBus
                  id="right"
                  direction={busDirection}
                  lit={litBus === 'right'}
                  hovered={hoveredBus === 'right'}
                  animationKey={animKey}
                />
              </div>

              {/* Station 1 (Left): Experience Chip */}
              <div className="relative flex h-full w-1/3 items-center justify-center px-6">
                <StationBackdrop variant="side" />
                <div className="relative z-20">
                  <ChipPackage
                    litRight={litBus === 'left' || hoveredBus === 'left'}
                    glow={station === 'experience' && litBus === 'left'}
                  >
                    <div className="relative z-10 flex flex-col items-center gap-5 text-center">
                      <h2 className="text-3xl font-semibold tracking-tight">
                        Experience
                      </h2>
                      <button
                        type="button"
                        onClick={() => {
                          window.location.hash = '#/interactive/experience';
                        }}
                        className="inline-flex items-center gap-2 rounded-full bg-fg px-6 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-bg transition-colors hover:bg-accent"
                      >
                        Open
                      </button>
                    </div>
                  </ChipPackage>
                </div>
              </div>

              {/* Station 2 (Center): Main Chip — only the light and center text */}
              <div className="relative flex h-full w-1/3 items-center justify-center px-6">
                <StationBackdrop variant="center" />
                <div className="relative z-20">
                  <ChipPackage
                    litLeft={litBus === 'left' || hoveredBus === 'left'}
                    litRight={litBus === 'right' || hoveredBus === 'right'}
                  >
                    {/* Status light */}
                    <span
                      aria-hidden="true"
                      className={`absolute left-6 top-6 size-2.5 rounded-full bg-accent transition-all duration-300 ${
                        litBus
                          ? 'shadow-[0_0_14px_var(--accent)]'
                          : 'shadow-[0_0_8px_var(--accent)]'
                      }`}
                    />
                    {/* Center text */}
                    <div className="relative z-10 text-center">
                      <p className="font-script text-4xl font-semibold leading-none text-fg sm:text-5xl">
                        David Lin
                      </p>
                      <p className="mt-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                        ECE + CS · Cornell
                      </p>
                    </div>
                  </ChipPackage>
                </div>
              </div>

              {/* Station 3 (Right): Projects Chip */}
              <div className="relative flex h-full w-1/3 items-center justify-center px-6">
                <StationBackdrop variant="side" />
                <div className="relative z-20">
                  <ChipPackage
                    litLeft={litBus === 'right' || hoveredBus === 'right'}
                    glow={station === 'projects' && litBus === 'right'}
                  >
                    <div className="relative z-10 flex flex-col items-center gap-5 text-center">
                      <h2 className="text-3xl font-semibold tracking-tight">
                        Projects
                      </h2>
                      <button
                        type="button"
                        onClick={() => {
                          window.location.hash = '#/interactive/projects';
                        }}
                        className="inline-flex items-center gap-2 rounded-full bg-fg px-6 py-2.5 text-xs font-medium uppercase tracking-[0.16em] text-bg transition-colors hover:bg-accent"
                      >
                        Open
                      </button>
                    </div>
                  </ChipPackage>
                </div>
              </div>
            </motion.div>

            {/* Side navigation buttons */}
            {station === 'center' && (
              <>
                <button
                  type="button"
                  onMouseEnter={() => setHoveredBus('left')}
                  onMouseLeave={() => setHoveredBus(null)}
                  onClick={() => panTo('experience')}
                  className="group absolute left-4 top-1/2 z-20 inline-flex -translate-y-1/2 items-center gap-2 rounded-full border border-line bg-bg/95 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-fg shadow-sm backdrop-blur-sm transition-all hover:border-accent hover:text-accent sm:left-8 sm:px-5 sm:py-3"
                >
                  <ArrowLeft
                    size={14}
                    className="transition-transform group-hover:-translate-x-0.5"
                  />
                  Experience
                </button>
                <button
                  type="button"
                  onMouseEnter={() => setHoveredBus('right')}
                  onMouseLeave={() => setHoveredBus(null)}
                  onClick={() => panTo('projects')}
                  className="group absolute right-4 top-1/2 z-20 inline-flex -translate-y-1/2 items-center gap-2 rounded-full border border-line bg-bg/95 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-fg shadow-sm backdrop-blur-sm transition-all hover:border-accent hover:text-accent sm:right-8 sm:px-5 sm:py-3"
                >
                  Projects
                  <ArrowRight
                    size={14}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </button>
              </>
            )}

            {station === 'experience' && (
              <button
                type="button"
                onMouseEnter={() => setHoveredBus('left')}
                onMouseLeave={() => setHoveredBus(null)}
                onClick={() => panTo('center')}
                className="group absolute right-4 top-1/2 z-20 inline-flex -translate-y-1/2 items-center gap-2 rounded-full border border-line bg-bg/95 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-fg shadow-sm backdrop-blur-sm transition-all hover:border-accent hover:text-accent sm:right-8 sm:px-5 sm:py-3"
              >
                Home
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </button>
            )}

            {station === 'projects' && (
              <button
                type="button"
                onMouseEnter={() => setHoveredBus('right')}
                onMouseLeave={() => setHoveredBus(null)}
                onClick={() => panTo('center')}
                className="group absolute left-4 top-1/2 z-20 inline-flex -translate-y-1/2 items-center gap-2 rounded-full border border-line bg-bg/95 px-4 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-fg shadow-sm backdrop-blur-sm transition-all hover:border-accent hover:text-accent sm:left-8 sm:px-5 sm:py-3"
              >
                <ArrowLeft
                  size={14}
                  className="transition-transform group-hover:-translate-x-0.5"
                />
                Home
              </button>
            )}
          </motion.section>
        ) : (
          <motion.div
            key={section}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease }}
          >
            <div className="border-b border-line bg-subtle/60">
              <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3 md:px-10">
                <button
                  type="button"
                  onClick={() => {
                    setStation(section);
                    window.location.hash = '#/interactive';
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-fg transition-colors hover:border-accent hover:text-accent"
                >
                  <ArrowLeft size={13} />
                  Back to Chip
                </button>

                <button
                  type="button"
                  onClick={() => {
                    window.location.hash = `#/interactive/${otherSection}`;
                  }}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent"
                >
                  {otherSection === 'projects' ? 'Projects' : 'Experience'}
                  <ArrowRight size={13} />
                </button>
              </div>
            </div>

            {section === 'experience' ? <Experience /> : <Projects />}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
