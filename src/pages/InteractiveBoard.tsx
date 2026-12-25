import { useCallback, useEffect, useId, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, User } from 'lucide-react';
import { Hero } from '../sections/Hero';
import { Experience } from '../sections/Experience';
import { Projects } from '../sections/Projects';
import type { InteractiveSection } from '../hooks/useHashRoute';

type Station = 'experience' | 'center' | 'projects';

const STATIONS: Station[] = ['experience', 'center', 'projects'];

const SECTION_LINKS: { key: Exclude<InteractiveSection, 'hub'>; label: string }[] = [
  { key: 'about', label: 'About' },
  { key: 'experience', label: 'Experience' },
  { key: 'projects', label: 'Projects' },
];

const ease = [0.22, 1, 0.36, 1] as const;
const LED_BLINK_PERIOD_MS = 2400;

function syncLedBlink(el: Element | null) {
  if (!el || typeof el.getAnimations !== 'function') return;
  for (const anim of el.getAnimations()) {
    if (anim instanceof CSSAnimation && anim.animationName === 'led-blink') {
      anim.startTime = 0;
    }
  }
}
const BG_STROKE = 'color-mix(in srgb, var(--muted) 48%, var(--line))';
const BG_FILL = 'color-mix(in srgb, var(--line) 48%, var(--subtle))';

/**
 * 4-lane PCB trace bus spanning 0..1000 horizontally and 0..240 vertically.
 * Paths are defined left-to-right (0 -> 1000) or right-to-left (1000 -> 0)
 * depending on signal travel direction so pathLength animates along the journey.
 */
const BUS_TRACES_LTR = [
  'M 0 48 H 430 L 455 24 H 545 L 570 48 H 1000',
  'M 0 96 H 445 L 465 78 H 535 L 555 96 H 1000',
  'M 0 144 H 445 L 465 162 H 535 L 555 144 H 1000',
  'M 0 192 H 430 L 455 216 H 545 L 570 192 H 1000',
];

const BUS_TRACES_RTL = [
  'M 1000 48 H 570 L 545 24 H 455 L 430 48 H 0',
  'M 1000 96 H 555 L 535 78 H 465 L 445 96 H 0',
  'M 1000 144 H 555 L 535 162 H 465 L 445 144 H 0',
  'M 1000 192 H 570 L 545 216 H 455 L 430 192 H 0',
];

const BUS_VIAS = [
  { cx: 430, cy: 48 },
  { cx: 570, cy: 48 },
  { cx: 445, cy: 96 },
  { cx: 555, cy: 96 },
  { cx: 445, cy: 144 },
  { cx: 555, cy: 144 },
  { cx: 430, cy: 192 },
  { cx: 570, cy: 192 },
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
  const prefersReducedMotion = useReducedMotion();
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
          <AnimatePresence>
            {lit && (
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
                animate={{
                  pathLength: 1,
                  opacity: 1,
                  transition: {
                    duration: prefersReducedMotion ? 0 : 0.85,
                    delay: prefersReducedMotion ? 0 : i * 0.04,
                    ease,
                  },
                }}
                exit={{
                  pathLength: 0,
                  opacity: 0,
                  transition: prefersReducedMotion
                    ? { duration: 0 }
                    : {
                        pathLength: {
                          duration: 1.8,
                          delay: i * 0.06,
                          ease: [0.4, 0, 0.2, 1],
                        },
                        opacity: {
                          duration: 1.8,
                          delay: i * 0.06,
                          ease: 'easeIn',
                        },
                      },
                }}
              />
            )}
            {lit && (
              <motion.path
                key={`core-${animationKey}-${i}`}
                d={d}
                fill="none"
                stroke="var(--bg)"
                strokeWidth="1.25"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0.9 }}
                animate={{
                  pathLength: 1,
                  opacity: 0.75,
                  transition: {
                    duration: prefersReducedMotion ? 0 : 0.85,
                    delay: prefersReducedMotion ? 0 : i * 0.04,
                    ease,
                  },
                }}
                exit={{
                  pathLength: 0,
                  opacity: 0,
                  transition: prefersReducedMotion
                    ? { duration: 0 }
                    : {
                        pathLength: {
                          duration: 1.8,
                          delay: i * 0.06,
                          ease: [0.4, 0, 0.2, 1],
                        },
                        opacity: {
                          duration: 1.8,
                          delay: i * 0.06,
                          ease: 'easeIn',
                        },
                      },
                }}
              />
            )}
          </AnimatePresence>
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
          className="transition-colors duration-1000"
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
  lit = false,
}: {
  x: number;
  y: number;
  vertical?: boolean;
  lit?: boolean;
}) {
  const stroke = lit ? 'var(--accent)' : BG_STROKE;
  const padFill = lit ? 'color-mix(in srgb, var(--accent) 30%, var(--bg))' : BG_FILL;
  const cls = 'transition-colors duration-200';
  if (vertical) {
    return (
      <g>
        <rect x={x - 7} y={y - 14} width="14" height="28" rx="2" fill="var(--bg)" stroke={stroke} strokeWidth="1.5" className={cls} />
        <rect x={x - 7} y={y - 14} width="14" height="6" rx="1" fill={padFill} stroke={stroke} strokeWidth="1.25" className={cls} />
        <rect x={x - 7} y={y + 8} width="14" height="6" rx="1" fill={padFill} stroke={stroke} strokeWidth="1.25" className={cls} />
      </g>
    );
  }
  return (
    <g>
      <rect x={x - 14} y={y - 7} width="28" height="14" rx="2" fill="var(--bg)" stroke={stroke} strokeWidth="1.5" className={cls} />
      <rect x={x - 14} y={y - 7} width="6" height="14" rx="1" fill={padFill} stroke={stroke} strokeWidth="1.25" className={cls} />
      <rect x={x + 8} y={y - 7} width="6" height="14" rx="1" fill={padFill} stroke={stroke} strokeWidth="1.25" className={cls} />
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
  step = 16,
}: {
  x: number;
  y: number;
  rows: number;
  cols: number;
  step?: number;
}) {
  const pad = 13;
  const w = (cols - 1) * step + pad * 2;
  const h = (rows - 1) * step + pad * 2;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="3" fill="var(--bg)" stroke={BG_STROKE} strokeWidth="1.5" />
      {Array.from({ length: rows }).map((_, r) =>
        Array.from({ length: cols }).map((__, c) => (
          <circle
            key={`${r}-${c}`}
            cx={x + pad + c * step}
            cy={y + pad + r * step}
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

interface BgPulseTrace {
  id: string;
  targetId: string;
  d: string;
  via: [number, number];
  pin?: { x: number; y: number; w: number; h: number };
  target: { x: number; y: number; w: number; h: number; rx: number };
}

const CENTER_ABOUT_TRACES = [
  'M 580 540 V 635 L 560 655 V 685',
  'M 620 540 V 665',
  'M 660 540 V 665',
  'M 700 540 V 635 L 720 655 V 685',
];

const CENTER_ABOUT_VIAS: [number, number][] = [
  [560, 685],
  [620, 665],
  [660, 665],
  [720, 685],
];

const CENTER_PULSE_TRACES: BgPulseTrace[] = [
  // Top-left AuxChip
  { id: 'c-tl-1', targetId: 'tl-chip', via: [130, 68], d: 'M 130 68 H 180 L 192 80 V 90', pin: { x: 189.5, y: 90, w: 5, h: 8 }, target: { x: 180, y: 98, w: 114, h: 56, rx: 6 } },
  { id: 'c-tl-2', targetId: 'tl-chip', via: [390, 98], d: 'M 390 98 L 360 68 H 294 L 282 80 V 90', pin: { x: 279.5, y: 90, w: 5, h: 8 }, target: { x: 180, y: 98, w: 114, h: 56, rx: 6 } },
  { id: 'c-tl-3', targetId: 'tl-chip', via: [355, 250], d: 'M 355 250 H 237 L 192 205 V 162', pin: { x: 189.5, y: 154, w: 5, h: 8 }, target: { x: 180, y: 98, w: 114, h: 56, rx: 6 } },
  { id: 'c-tl-4', targetId: 'tl-chip', via: [365, 210], d: 'M 365 210 H 277 L 252 185 V 162', pin: { x: 249.5, y: 154, w: 5, h: 8 }, target: { x: 180, y: 98, w: 114, h: 56, rx: 6 } },
  // Top-right AuxChip
  { id: 'c-tr-1', targetId: 'tr-chip', via: [895, 265], d: 'M 895 265 H 964 L 1004 225 V 176', pin: { x: 1001.5, y: 168, w: 5, h: 8 }, target: { x: 972, y: 84, w: 84, h: 84, rx: 6 } },
  { id: 'c-tr-2', targetId: 'tr-chip', via: [925, 285], d: 'M 925 285 H 984 L 1024 245 V 176', pin: { x: 1021.5, y: 168, w: 5, h: 8 }, target: { x: 972, y: 84, w: 84, h: 84, rx: 6 } },
  { id: 'c-tr-3', targetId: 'tr-chip', via: [1170, 210], d: 'M 1170 210 V 141 L 1145 116 H 1064', pin: { x: 1056, y: 113.5, w: 8, h: 5 }, target: { x: 972, y: 84, w: 84, h: 84, rx: 6 } },
  // Bottom-left AuxChip
  { id: 'c-bl-1', targetId: 'bl-chip', via: [330, 480], d: 'M 330 480 H 225 L 180 525 V 572', pin: { x: 177.5, y: 572, w: 5, h: 8 }, target: { x: 168, y: 580, w: 104, h: 60, rx: 6 } },
  { id: 'c-bl-2', targetId: 'bl-chip', via: [365, 503], d: 'M 365 503 H 255 L 220 538 V 572', pin: { x: 217.5, y: 572, w: 5, h: 8 }, target: { x: 168, y: 580, w: 104, h: 60, rx: 6 } },
  { id: 'c-bl-3', targetId: 'bl-chip', via: [385, 520], d: 'M 385 520 H 290 L 260 550 V 572', pin: { x: 257.5, y: 572, w: 5, h: 8 }, target: { x: 168, y: 580, w: 104, h: 60, rx: 6 } },
  { id: 'c-bl-4', targetId: 'bl-chip', via: [100, 560], d: 'M 100 560 V 656 L 122 678 H 166 L 180 664 V 648', pin: { x: 177.5, y: 640, w: 5, h: 8 }, target: { x: 168, y: 580, w: 104, h: 60, rx: 6 } },
  // Bottom-right AuxChip
  { id: 'c-br-1', targetId: 'br-chip', via: [845, 495], d: 'M 845 495 H 920 L 960 535 V 580', pin: { x: 957.5, y: 580, w: 5, h: 8 }, target: { x: 948, y: 588, w: 144, h: 56, rx: 6 } },
  { id: 'c-br-2', targetId: 'br-chip', via: [885, 475], d: 'M 885 475 H 939 L 984 520 V 580', pin: { x: 981.5, y: 580, w: 5, h: 8 }, target: { x: 948, y: 588, w: 144, h: 56, rx: 6 } },
  { id: 'c-br-3', targetId: 'br-chip', via: [1140, 510], d: 'M 1140 510 H 1067 L 1032 545 V 580', pin: { x: 1029.5, y: 580, w: 5, h: 8 }, target: { x: 948, y: 588, w: 144, h: 56, rx: 6 } },
  { id: 'c-br-4', targetId: 'br-chip', via: [840, 655], d: 'M 840 655 L 870 685 H 968 L 984 669 V 652', pin: { x: 981.5, y: 644, w: 5, h: 8 }, target: { x: 948, y: 588, w: 144, h: 56, rx: 6 } },
  { id: 'c-br-5', targetId: 'br-chip', via: [1145, 690], d: 'M 1145 690 H 1074 L 1056 672 V 652', pin: { x: 1053.5, y: 644, w: 5, h: 8 }, target: { x: 948, y: 588, w: 144, h: 56, rx: 6 } },
];

const SIDE_PULSE_TRACES: BgPulseTrace[] = [
  { id: 's-tl-1', targetId: 'side-tl-chip', via: [380, 230], d: 'M 380 230 H 261 L 216 185 V 140', pin: { x: 213.5, y: 132, w: 5, h: 8 }, target: { x: 180, y: 84, w: 96, h: 48, rx: 6 } },
  { id: 's-tl-2', targetId: 'side-tl-chip', via: [420, 205], d: 'M 420 205 H 273 L 240 172 V 140', pin: { x: 237.5, y: 132, w: 5, h: 8 }, target: { x: 180, y: 84, w: 96, h: 48, rx: 6 } },
  { id: 's-br-1', targetId: 'side-br-chip', via: [940, 556], d: 'M 940 556 H 982 L 1002 576 V 588', pin: { x: 999.5, y: 588, w: 5, h: 8 }, target: { x: 990, y: 596, w: 96, h: 48, rx: 6 } },
];

/** Subtle decorative PCB layout surrounding each station's chip. */
function StationBackdrop({
  variant,
  hoverBottom = false,
  active = true,
}: {
  variant: 'center' | 'side';
  hoverBottom?: boolean;
  active?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const rawId = useId();
  const glowId = `bg-glow-${rawId.replace(/:/g, '')}`;
  const [pulses, setPulses] = useState<{ uid: number; trace: BgPulseTrace }[]>([]);
  const pulseCounterRef = useRef(0);
  const lastTargetRef = useRef<string | null>(null);

  useEffect(() => {
    if (!active || prefersReducedMotion) {
      setPulses([]);
      return;
    }

    const pool = variant === 'center' ? CENTER_PULSE_TRACES : SIDE_PULSE_TRACES;
    const removalTimers = new Set<number>();
    let scheduleTimer: number | null = null;
    let cancelled = false;

    const triggerPulse = () => {
      if (cancelled) return;
      const candidates = pool.filter((t) => t.targetId !== lastTargetRef.current);
      const pick = candidates[Math.floor(Math.random() * candidates.length)] ?? pool[0];
      lastTargetRef.current = pick.targetId;
      const uid = ++pulseCounterRef.current;

      setPulses((prev) => [...prev.slice(-2), { uid, trace: pick }]);

      const removeId = window.setTimeout(() => {
        removalTimers.delete(removeId);
        setPulses((prev) => prev.filter((p) => p.uid !== uid));
      }, LED_BLINK_PERIOD_MS - 50);
      removalTimers.add(removeId);
    };

    const scheduleNext = () => {
      if (cancelled) return;
      const rem = performance.now() % LED_BLINK_PERIOD_MS;
      const delay =
        rem > LED_BLINK_PERIOD_MS - 50
          ? LED_BLINK_PERIOD_MS - rem + LED_BLINK_PERIOD_MS
          : LED_BLINK_PERIOD_MS - rem;
      scheduleTimer = window.setTimeout(() => {
        triggerPulse();
        scheduleNext();
      }, delay);
    };

    scheduleNext();

    return () => {
      cancelled = true;
      if (scheduleTimer !== null) window.clearTimeout(scheduleTimer);
      removalTimers.forEach((id) => window.clearTimeout(id));
    };
  }, [active, prefersReducedMotion, variant]);

  return (
    <svg
      viewBox="0 0 1280 760"
      className="pointer-events-none absolute left-1/2 top-1/2 h-[760px] w-[1280px] -translate-x-1/2 -translate-y-1/2 opacity-95"
      aria-hidden="true"
    >
      <defs>
        <filter id={glowId} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.75" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Corner mounting holes */}
      <MountingHole cx={68} cy={68} />
      <MountingHole cx={1212} cy={68} />
      <MountingHole cx={68} cy={692} />
      <MountingHole cx={1212} cy={692} />

      {variant === 'center' ? (
        <>
          {/* Routed background traces — every endpoint aligned to exact pin/hole centers */}
          <g fill="none" stroke={BG_STROKE} strokeWidth="1.85" strokeLinecap="round" strokeLinejoin="round">
            {/* Top-left AuxChip (pins at x=192, 222, 252, 282; top y=90, bottom y=162) */}
            <path d="M 192 90 V 80 L 180 68 H 130" />
            <path d="M 282 90 V 80 L 294 68 H 360 L 390 98" />
            <path d="M 192 162 V 205 L 237 250 H 355" />
            <path d="M 222 162 V 195 L 257 230 H 379 L 399 210 V 126 L 409 116 H 415" />
            <path d="M 252 162 V 185 L 277 210 H 365" />

            {/* Top-center main chip pins (x=540, 580, 620, 660, 700, 740; y=220) */}
            <path d="M 540 220 V 146 L 510 116 H 475" />
            <path d="M 580 220 V 130 L 610 100 V 78" />
            <path d="M 620 220 V 110 L 630 100 V 78" />
            <path d="M 660 220 V 110 L 650 100 V 78" />
            <path d="M 700 220 V 130 L 670 100 V 78" />
            <path d="M 740 220 V 146 L 770 116 H 851" />

            {/* Top-right AuxChip (left pins x=964, y=96/116/136/156; bottom y=176, x=984/1004/1024/1044; right x=1064) */}
            <path d="M 735 76 H 775 L 795 96 H 851" />
            <path d="M 879 96 H 964" />
            <path d="M 879 116 H 964" />
            <path d="M 785 196 V 156 L 805 136 H 851" />
            <path d="M 879 136 H 964" />
            <path d="M 1004 176 V 225 L 964 265 H 895" />
            <path d="M 1024 176 V 245 L 984 285 H 925" />
            <path d="M 1064 116 H 1145 L 1170 141 V 210" />

            {/* Bottom-left AuxChip (pins at x=180, 220, 260; top y=572, bottom y=648) */}
            <path d="M 180 572 V 525 L 225 480 H 330" />
            <path d="M 220 572 V 538 L 255 503 H 365" />
            <path d="M 260 572 V 550 L 290 520 H 385" />
            <path d="M 180 648 V 664 L 166 678 H 122 L 100 656 V 560" />

            {/* Bottom-center main chip pins (x=540, 580, 620, 660, 700, 740; y=540) */}
            <path d="M 540 540 V 615 L 505 650 H 460" />
            {CENTER_ABOUT_TRACES.map((d, idx) => (
              <path key={`ab-base-${idx}`} d={d} />
            ))}
            <path d="M 740 540 V 610 L 780 650 H 885" />

            {/* Bottom-right AuxChip (pins at x=960, 984, 1008, 1032, 1056, 1080; top y=580, bottom y=652) */}
            <path d="M 960 580 V 535 L 920 495 H 845" />
            <path d="M 984 580 V 520 L 939 475 H 885" />
            <path d="M 1032 580 V 545 L 1067 510 H 1140" />
            <path d="M 984 652 V 669 L 968 685 H 870 L 840 655" />
            <path d="M 1056 652 V 672 L 1074 690 H 1145" />
          </g>

          {/* About-side hover illumination for bottom traces */}
          {CENTER_ABOUT_TRACES.map((d, idx) => (
            <motion.path
              key={`ab-hover-${idx}`}
              d={d}
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={false}
              animate={{ opacity: hoverBottom ? 0.65 : 0 }}
              transition={{ duration: 0.2 }}
            />
          ))}

          {/* Vias at exact trace endpoints */}
          {[
            [130, 68], [390, 98], [355, 250], [365, 210],
            [735, 76], [785, 196],
            [895, 265], [925, 285], [1170, 210],
            [330, 480], [365, 503], [385, 520], [100, 560],
            [460, 650], [885, 650],
            [845, 495], [885, 475], [1140, 510], [840, 655], [1145, 690],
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

          {/* About-side vias (illuminate on About hover) */}
          {CENTER_ABOUT_VIAS.map(([cx, cy], idx) => (
            <circle
              key={`ab-v-${idx}`}
              cx={cx}
              cy={cy}
              r="3.75"
              fill={hoverBottom ? 'color-mix(in srgb, var(--accent) 35%, var(--bg))' : 'var(--bg)'}
              stroke={hoverBottom ? 'var(--accent)' : BG_STROKE}
              strokeWidth="1.75"
              className="transition-colors duration-200"
            />
          ))}

          {/* Auxiliary IC chips */}
          <AuxChip x={180} y={98} w={114} h={56} pinsH={4} />
          <AuxChip x={972} y={84} w={84} h={84} pinsH={4} pinsV={4} />
          <AuxChip x={168} y={580} w={104} h={60} pinsH={3} />
          <AuxChip x={948} y={588} w={144} h={56} pinsH={6} />

          {/* Crystal oscillator aligned with y=116 */}
          <g>
            <rect x="415" y="100" width="60" height="32" rx="14" fill={BG_FILL} stroke={BG_STROKE} strokeWidth="1.6" />
            <rect x="424" y="107" width="42" height="18" rx="8" fill="none" stroke={BG_STROKE} strokeWidth="1.15" opacity="0.8" />
          </g>

          {/* Pin header */}
          <PinHeader x={597} y={52} rows={1} cols={4} step={20} />

          {/* Connected SMD passives */}
          <SmdPassive x={865} y={96} />
          <SmdPassive x={865} y={116} />
          <SmdPassive x={865} y={136} />
          <SmdPassive x={580} y={595} vertical lit={hoverBottom} />
          <SmdPassive x={700} y={595} vertical lit={hoverBottom} />
        </>
      ) : (
        <>
          {/* Complementary PCB traces & components on Experience / Projects stations */}
          <g fill="none" stroke={BG_STROKE} strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
            <path d="M 216 140 V 185 L 261 230 H 380" />
            <path d="M 240 140 V 172 L 273 205 H 420" />
            <path d="M 740 220 V 175 L 770 145 H 926" />
            <path d="M 954 145 H 1040 L 1085 190 V 255" />
            <path d="M 125 645 L 155 615 H 201" />
            <path d="M 229 615 H 335 L 380 570" />
            <path d="M 940 556 H 982 L 1002 576 V 588" />
            <path d="M 580 220 V 120 L 610 90" />
            <path d="M 620 220 V 100 L 630 90" />
            <path d="M 660 220 V 100 L 650 90" />
            <path d="M 700 220 V 120 L 670 90" />
            <path d="M 580 540 V 640 L 550 670 H 510" />
            <path d="M 700 540 V 640 L 730 670 H 770" />
          </g>
          {[
            [380, 230], [420, 205], [1085, 255], [125, 645], [380, 570],
            [940, 556], [510, 670], [770, 670],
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
          <AuxChip x={180} y={84} w={96} h={48} pinsH={4} />
          <AuxChip x={990} y={596} w={96} h={48} pinsH={4} />
          <SmdPassive x={940} y={145} />
          <SmdPassive x={215} y={615} />
          <PinHeader x={597} y={64} rows={1} cols={4} step={20} />
        </>
      )}

      {/* Ambient via-to-chip signal pulses: travel forward into the chip and fade there */}
      {pulses.map(({ uid, trace }) => (
        <g key={uid}>
          <motion.circle
            cx={trace.via[0]}
            cy={trace.via[1]}
            r="3.75"
            fill="var(--accent)"
            stroke="var(--accent)"
            strokeWidth="1.75"
            filter={`url(#${glowId})`}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 0.95, times: [0, 0.2, 1], ease: 'easeOut' }}
          />
          <motion.path
            d={trace.d}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            filter={`url(#${glowId})`}
            initial={{ pathLength: 0, pathOffset: 0, opacity: 0.95 }}
            animate={{
              pathLength: [0, 1, 0],
              pathOffset: [0, 0, 1],
              opacity: [0.95, 1, 0],
            }}
            transition={{
              duration: 1.85,
              times: [0, 0.45, 1],
              ease,
            }}
          />
          <motion.path
            d={trace.d}
            fill="none"
            stroke="var(--bg)"
            strokeWidth="1.05"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, pathOffset: 0, opacity: 0.9 }}
            animate={{
              pathLength: [0, 1, 0],
              pathOffset: [0, 0, 1],
              opacity: [0.9, 0.75, 0],
            }}
            transition={{
              duration: 1.85,
              times: [0, 0.45, 1],
              ease,
            }}
          />
          {trace.pin && (
            <motion.rect
              x={trace.pin.x}
              y={trace.pin.y}
              width={trace.pin.w}
              height={trace.pin.h}
              rx="1"
              fill="var(--accent)"
              stroke="var(--accent)"
              strokeWidth="1.2"
              filter={`url(#${glowId})`}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0.9, 0] }}
              transition={{
                delay: 0.72,
                duration: 1.45,
                times: [0, 0.14, 0.45, 1],
                ease: 'easeOut',
              }}
            />
          )}
          <motion.rect
            x={trace.target.x}
            y={trace.target.y}
            width={trace.target.w}
            height={trace.target.h}
            rx={trace.target.rx}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2.2"
            filter={`url(#${glowId})`}
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.95, 0.85, 0] }}
            transition={{
              delay: 0.78,
              duration: 1.45,
              times: [0, 0.16, 0.45, 1],
              ease: 'easeOut',
            }}
          />
        </g>
      ))}
    </svg>
  );
}

interface PinTiming {
  delay?: number;
  duration?: number;
  stagger?: number;
}

/** IC Chip package with metallic pins around all 4 sides. */
function ChipPackage({
  litLeft = false,
  litRight = false,
  hoverLeft = false,
  hoverRight = false,
  hoverBottom = false,
  leftTiming,
  rightTiming,
  glow = false,
  children,
}: {
  litLeft?: boolean;
  litRight?: boolean;
  hoverLeft?: boolean;
  hoverRight?: boolean;
  hoverBottom?: boolean;
  leftTiming?: PinTiming;
  rightTiming?: PinTiming;
  glow?: boolean;
  children: ReactNode;
}) {
  const prefersReducedMotion = useReducedMotion();
  const topBottomPins = [0, 1, 2, 3, 4, 5];

  const pinClass = (lit: boolean, hovered: boolean) =>
    lit
      ? 'border-accent bg-accent shadow-[0_0_8px_var(--accent)]'
      : hovered
        ? 'border-accent/60 bg-[color-mix(in_srgb,var(--accent)_35%,var(--bg))]'
        : 'border-line bg-subtle';

  const pinStyle = (y: number, i: number, lit: boolean, hovered: boolean, timing?: PinTiming) => {
    const duration = prefersReducedMotion
      ? 0
      : hovered && !lit
        ? 200
        : (timing?.duration ?? 300);
    const delay = prefersReducedMotion
      ? 0
      : hovered && !lit
        ? 0
        : (timing?.delay ?? 0) + i * (timing?.stagger ?? 0);
    return {
      top: `${y}px`,
      transitionDuration: `${duration}ms`,
      transitionDelay: `${delay}ms`,
    };
  };

  return (
    <div className="relative flex size-72 items-center justify-center">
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
            className={`h-4 w-2 rounded-b-[2px] border border-t-0 transition-colors duration-200 ${
              hoverBottom && p >= 1 && p <= 4
                ? 'border-accent/60 bg-[color-mix(in_srgb,var(--accent)_35%,var(--bg))]'
                : 'border-line bg-subtle'
            }`}
          />
        ))}
      </div>

      {/* Left pins (pixel-aligned with the 4-lane trace bus at y = 48, 96, 144, 192 of h-60) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-4 top-1/2 h-60 w-4 -translate-y-1/2"
      >
        {[48, 96, 144, 192].map((y, i) => (
          <span
            key={y}
            style={pinStyle(y, i, litLeft, hoverLeft, leftTiming)}
            className={`absolute left-0 h-2 w-4 -translate-y-1/2 rounded-l-[2px] border border-r-0 transition-all ${pinClass(litLeft, hoverLeft)}`}
          />
        ))}
      </div>

      {/* Right pins (pixel-aligned with the 4-lane trace bus at y = 48, 96, 144, 192 of h-60) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 top-1/2 h-60 w-4 -translate-y-1/2"
      >
        {[48, 96, 144, 192].map((y, i) => (
          <span
            key={y}
            style={pinStyle(y, i, litRight, hoverRight, rightTiming)}
            className={`absolute right-0 h-2 w-4 -translate-y-1/2 rounded-r-[2px] border border-l-0 transition-all ${pinClass(litRight, hoverRight)}`}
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
  const [retractingBus, setRetractingBus] = useState<'left' | 'right' | null>(null);
  const [hoveredBus, setHoveredBus] = useState<'left' | 'right' | null>(null);
  const [hoveredAbout, setHoveredAbout] = useState(false);
  const [animKey, setAnimKey] = useState(0);

  const [hubEl, setHubEl] = useState<HTMLElement | null>(null);
  const wheelLockUntilRef = useRef(0);
  const wheelAccumRef = useRef(0);
  const wheelResetTimerRef = useRef<number | null>(null);
  const retractTimerRef = useRef<number | null>(null);
  const dragRef = useRef<{
    id: number;
    startX: number;
    startY: number;
  } | null>(null);

  useEffect(() => {
    return () => {
      if (retractTimerRef.current !== null) {
        window.clearTimeout(retractTimerRef.current);
      }
    };
  }, []);

  const panTo = useCallback(
    (next: Station) => {
      if (next === station) return;
      setHoveredBus(null);
      setHoveredAbout(false);

      if (retractTimerRef.current !== null) {
        window.clearTimeout(retractTimerRef.current);
        retractTimerRef.current = null;
      }

      if (next === 'experience') {
        setRetractingBus(null);
        setLitBus('left');
      } else if (next === 'projects') {
        setRetractingBus(null);
        setLitBus('right');
      } else {
        const leaving =
          station === 'experience' ? 'left' : station === 'projects' ? 'right' : null;
        setRetractingBus(leaving);
        setLitBus(null);
        if (leaving) {
          retractTimerRef.current = window.setTimeout(() => {
            setRetractingBus(null);
            retractTimerRef.current = null;
          }, 1900);
        }
      }

      setAnimKey((k) => k + 1);
      setStation(next);
    },
    [station],
  );

  const stepStation = useCallback(
    (dir: -1 | 1) => {
      const idx = STATIONS.indexOf(station);
      const next = STATIONS[idx + dir];
      if (!next) return false;
      panTo(next);
      return true;
    },
    [station, panTo],
  );

  const stepStationRef = useRef(stepStation);
  stepStationRef.current = stepStation;

  useEffect(() => {
    if (!hubEl) return;

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) return;

      const isVertical = Math.abs(e.deltaY) > Math.abs(e.deltaX);
      if (
        isVertical &&
        document.documentElement.scrollHeight > window.innerHeight
      ) {
        return;
      }

      const rawPrimary = isVertical ? e.deltaY : e.deltaX;
      if (rawPrimary === 0) return;

      const primary =
        e.deltaMode === 1
          ? rawPrimary * 40
          : e.deltaMode === 2
            ? rawPrimary * 400
            : rawPrimary;

      e.preventDefault();

      const now = Date.now();
      if (now < wheelLockUntilRef.current) return;

      wheelAccumRef.current += primary;
      if (wheelResetTimerRef.current !== null) {
        window.clearTimeout(wheelResetTimerRef.current);
      }
      wheelResetTimerRef.current = window.setTimeout(() => {
        wheelAccumRef.current = 0;
        wheelResetTimerRef.current = null;
      }, 180);

      if (Math.abs(wheelAccumRef.current) >= 40) {
        const dir: -1 | 1 = wheelAccumRef.current > 0 ? 1 : -1;
        wheelAccumRef.current = 0;
        if (stepStationRef.current(dir)) {
          wheelLockUntilRef.current = now + 750;
        }
      }
    };

    hubEl.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      hubEl.removeEventListener('wheel', onWheel);
      if (wheelResetTimerRef.current !== null) {
        window.clearTimeout(wheelResetTimerRef.current);
        wheelResetTimerRef.current = null;
      }
    };
  }, [hubEl]);

  const handlePointerDown = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if ((e.target as HTMLElement).closest('button, a')) return;
    dragRef.current = { id: e.pointerId, startX: e.clientX, startY: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== e.pointerId) return;
    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;
    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy)) {
      dragRef.current = null;
      stepStation(dx < 0 ? 1 : -1);
    }
  };

  const handlePointerEnd = (e: PointerEvent<HTMLElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.id !== e.pointerId) return;
    dragRef.current = null;
    if (e.type === 'pointerup') {
      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;
      if (Math.abs(dx) >= 32 && Math.abs(dx) > Math.abs(dy)) {
        stepStation(dx < 0 ? 1 : -1);
      }
    }
  };

  const trackX =
    station === 'experience'
      ? '0%'
      : station === 'center'
        ? '-33.333333%'
        : '-66.666667%';

  const otherSections = SECTION_LINKS.filter((s) => s.key !== section);

  return (
    <div className="relative min-h-[calc(100vh-4rem)] pt-16">
      <AnimatePresence mode="wait">
        {section === 'hub' ? (
          <motion.section
            ref={setHubEl}
            key="hub"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            className="relative h-[calc(100vh-4rem)] min-h-[34rem] w-full cursor-grab overflow-hidden select-none [touch-action:pan-y_pinch-zoom] active:cursor-grabbing"
          >
            {/* Subtle PCB dot-grid backdrop */}
            <div
              aria-hidden="true"
              className="dotgrid pointer-events-none absolute inset-0 opacity-75"
            />

            {/* 3-station horizontal panning PCB canvas */}
            <div className="h-full w-full -translate-y-10 md:translate-y-0">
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
                  direction="rtl"
                  lit={litBus === 'left'}
                  hovered={hoveredBus === 'left'}
                  animationKey={animKey}
                />
              </div>

              {/* Right trace bridge: Main chip (50%) <-> Projects chip (83.33%) */}
              <div className="pointer-events-none absolute left-[50%] top-1/2 z-10 w-[33.3333%] -translate-y-1/2">
                <TraceBus
                  id="right"
                  direction="ltr"
                  lit={litBus === 'right'}
                  hovered={hoveredBus === 'right'}
                  animationKey={animKey}
                />
              </div>

              {/* Station 1 (Left): Experience Chip */}
              <div className="relative flex h-full w-1/3 items-center justify-center overflow-hidden px-6">
                <StationBackdrop variant="side" active={station === 'experience'} />
                <div className="relative z-20">
                  <ChipPackage
                    litRight={litBus === 'left'}
                    rightTiming={
                      litBus === 'left'
                        ? { delay: 420, duration: 320, stagger: 40 }
                        : retractingBus === 'left'
                          ? { delay: 120, duration: 350, stagger: 60 }
                          : { delay: 0, duration: 200, stagger: 0 }
                    }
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
              <div className="relative flex h-full w-1/3 items-center justify-center overflow-hidden px-6">
                <StationBackdrop
                  variant="center"
                  hoverBottom={hoveredAbout}
                  active={station === 'center'}
                />
                <div className="relative z-20">
                  <ChipPackage
                    litLeft={litBus === 'left'}
                    hoverLeft={hoveredBus === 'left'}
                    leftTiming={
                      litBus === 'left'
                        ? { delay: 0, duration: 250, stagger: 40 }
                        : retractingBus === 'left'
                          ? { delay: 1150, duration: 550, stagger: 60 }
                          : { delay: 0, duration: 200, stagger: 0 }
                    }
                    litRight={litBus === 'right'}
                    hoverRight={hoveredBus === 'right'}
                    hoverBottom={hoveredAbout}
                    rightTiming={
                      litBus === 'right'
                        ? { delay: 0, duration: 250, stagger: 40 }
                        : retractingBus === 'right'
                          ? { delay: 1150, duration: 550, stagger: 60 }
                          : { delay: 0, duration: 200, stagger: 0 }
                    }
                  >
                    {/* Status light */}
                    <span
                      ref={syncLedBlink}
                      onAnimationStart={(e) => syncLedBlink(e.currentTarget)}
                      aria-hidden="true"
                      className={`led-blink absolute left-6 top-6 size-2.5 rounded-full bg-accent transition-all duration-300 ${
                        litBus
                          ? 'shadow-[0_0_14px_var(--accent)]'
                          : 'shadow-[0_0_8px_var(--accent)]'
                      }`}
                    />
                    {/* Center text */}
                    <div className="relative z-10 text-center">
                      <p className="font-script text-5xl font-semibold leading-none text-fg">
                        David Lin
                      </p>
                      <p className="mt-2.5 text-[11px] font-medium leading-relaxed uppercase tracking-[0.16em] text-muted">
                        Software and Computer Engineering
                      </p>
                    </div>
                  </ChipPackage>
                </div>
              </div>

              {/* Station 3 (Right): Projects Chip */}
              <div className="relative flex h-full w-1/3 items-center justify-center overflow-hidden px-6">
                <StationBackdrop variant="side" active={station === 'projects'} />
                <div className="relative z-20">
                  <ChipPackage
                    litLeft={litBus === 'right'}
                    leftTiming={
                      litBus === 'right'
                        ? { delay: 420, duration: 320, stagger: 40 }
                        : retractingBus === 'right'
                          ? { delay: 120, duration: 350, stagger: 60 }
                          : { delay: 0, duration: 200, stagger: 0 }
                    }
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
            </div>

            {/* Navigation buttons — 2-row compact layout at bottom on mobile, left/right/bottom on desktop */}
            {station === 'center' && (
              <div className="pointer-events-none absolute inset-x-0 bottom-5 z-20 flex flex-col items-center justify-center gap-2.5 px-4 md:contents">
                <div className="flex items-center justify-center gap-2.5 md:contents">
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredBus('left')}
                    onMouseLeave={() => setHoveredBus(null)}
                    onClick={() => panTo('experience')}
                    className="pointer-events-auto group inline-flex items-center justify-center gap-2 rounded-full border border-accent/20 bg-accent px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent-fg shadow-[0_6px_22px_-4px_var(--accent)] transition-all hover:scale-105 hover:brightness-110 hover:shadow-[0_10px_28px_-4px_var(--accent)] active:scale-95 md:absolute md:left-8 md:top-1/2 md:z-20 md:-translate-y-1/2 md:px-6 md:py-3"
                  >
                    <ArrowLeft
                      size={15}
                      className="transition-transform group-hover:-translate-x-1"
                    />
                    Experience
                  </button>
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredBus('right')}
                    onMouseLeave={() => setHoveredBus(null)}
                    onClick={() => panTo('projects')}
                    className="pointer-events-auto group inline-flex items-center justify-center gap-2 rounded-full border border-accent/20 bg-accent px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent-fg shadow-[0_6px_22px_-4px_var(--accent)] transition-all hover:scale-105 hover:brightness-110 hover:shadow-[0_10px_28px_-4px_var(--accent)] active:scale-95 md:absolute md:right-8 md:top-1/2 md:z-20 md:-translate-y-1/2 md:px-6 md:py-3"
                  >
                    Projects
                    <ArrowRight
                      size={15}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </button>
                </div>
                <button
                  type="button"
                  onMouseEnter={() => setHoveredAbout(true)}
                  onMouseLeave={() => setHoveredAbout(false)}
                  onClick={() => {
                    setHoveredAbout(false);
                    window.location.hash = '#/interactive/about';
                  }}
                  className="pointer-events-auto group inline-flex items-center justify-center gap-2 rounded-full border border-accent/20 bg-accent px-5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-accent-fg shadow-[0_6px_22px_-4px_var(--accent)] transition-all hover:scale-105 hover:brightness-110 hover:shadow-[0_10px_28px_-4px_var(--accent)] active:scale-95 md:absolute md:bottom-8 md:left-1/2 md:z-20 md:-translate-x-1/2 md:px-6 md:py-3"
                >
                  <User size={15} />
                  About
                </button>
              </div>
            )}

            {station === 'experience' && (
              <button
                type="button"
                onMouseEnter={() => setHoveredBus('left')}
                onMouseLeave={() => setHoveredBus(null)}
                onClick={() => panTo('center')}
                className="group absolute bottom-8 left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-2 rounded-full border border-accent/20 bg-accent px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-accent-fg shadow-[0_6px_22px_-4px_var(--accent)] transition-all hover:scale-105 hover:brightness-110 hover:shadow-[0_10px_28px_-4px_var(--accent)] active:scale-95 md:bottom-auto md:left-auto md:right-8 md:top-1/2 md:translate-x-0 md:-translate-y-1/2 md:py-3"
              >
                Home
                <ArrowRight
                  size={15}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
            )}

            {station === 'projects' && (
              <button
                type="button"
                onMouseEnter={() => setHoveredBus('right')}
                onMouseLeave={() => setHoveredBus(null)}
                onClick={() => panTo('center')}
                className="group absolute bottom-8 left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-2 rounded-full border border-accent/20 bg-accent px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-accent-fg shadow-[0_6px_22px_-4px_var(--accent)] transition-all hover:scale-105 hover:brightness-110 hover:shadow-[0_10px_28px_-4px_var(--accent)] active:scale-95 md:bottom-auto md:left-8 md:top-1/2 md:translate-x-0 md:-translate-y-1/2 md:py-3"
              >
                <ArrowLeft
                  size={15}
                  className="transition-transform group-hover:-translate-x-1"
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
              <div className="mx-auto flex max-w-6xl flex-nowrap items-center justify-between gap-2 px-3 py-2.5 sm:px-6 sm:py-3 md:px-10">
                <button
                  type="button"
                  onClick={() => {
                    if (retractTimerRef.current !== null) {
                      window.clearTimeout(retractTimerRef.current);
                      retractTimerRef.current = null;
                    }
                    setRetractingBus(null);
                    if (section === 'about') {
                      setStation('center');
                      setLitBus(null);
                    } else {
                      setStation(section);
                      setLitBus(section === 'experience' ? 'left' : 'right');
                    }
                    window.location.hash = '#/interactive';
                  }}
                  className="group inline-flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full bg-accent px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.03em] text-accent-fg shadow-[0_3px_12px_-2px_var(--accent)] transition-all hover:brightness-110 sm:gap-2 sm:px-4 sm:text-[11px] sm:tracking-[0.14em]"
                >
                  <ArrowLeft
                    className="size-3 transition-transform group-hover:-translate-x-0.5 sm:size-[13px]"
                  />
                  Back to View
                </button>

                <div className="flex shrink-0 flex-nowrap items-center gap-2 sm:gap-5">
                  {otherSections.map((s) => (
                    <button
                      key={s.key}
                      type="button"
                      onClick={() => {
                        window.location.hash = `#/interactive/${s.key}`;
                      }}
                      className="inline-flex shrink-0 items-center gap-0.5 whitespace-nowrap text-[10px] font-medium uppercase tracking-[0.03em] text-muted transition-colors hover:text-accent sm:gap-1.5 sm:text-[11px] sm:tracking-[0.14em]"
                    >
                      {s.label}
                      <ArrowRight className="size-3 sm:size-[13px]" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {section === 'about' ? (
              <Hero interactive />
            ) : section === 'experience' ? (
              <Experience />
            ) : (
              <Projects />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
