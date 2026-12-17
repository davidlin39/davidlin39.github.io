// ─────────────────────────────────────────────────────────────────────────────
// PROJECTS — the project gallery and per-project case studies.
//
// HOW TO EDIT: each entry drives both the gallery card and its case-study
// page (/#/project/<slug>). Leave a case-study field undefined and that
// section simply won't render — only fill in what you can stand behind.
//
// `team: true` shows a "Team project" badge; use `teamNote`/`contributions`
// to make your individual role explicit. For coursework that can't be
// published, omit the GitHub link.
//
// Cover images live in public/images/projects/. The shipped files are
// generated placeholders — replace them with real photos/screenshots
// (keeping the same filename is easiest).
// ─────────────────────────────────────────────────────────────────────────────

export type Category = 'software' | 'hardware';

export interface ProjectLink {
  label: string;
  href: string;
}

export interface CaseStudy {
  overview?: string;
  problem?: string;
  /** Paragraphs describing the technical architecture. */
  architecture?: string[];
  /** Your individual contributions — especially important on team projects. */
  contributions?: string[];
  challenges?: string[];
  /** Results, measurements, outcomes. Only real numbers, please. */
  results?: string[];
  gallery?: { src: string; alt: string }[];
}

export interface Project {
  /** URL slug: the case study lives at /#/project/<slug>. */
  slug: string;
  title: string;
  /** Short card description. */
  description: string;
  categories: Category[];
  tags: string[];
  image: { src: string; alt: string };
  /** Show a team badge and enable team language. */
  team?: boolean;
  /** Badge text next to the icon, e.g. "2-person", "4-person". */
  teamNote?: string;
  /** Optional award or recognition badge, e.g. "2nd Place · FCCM 2026 RCC". */
  award?: string;
  links: ProjectLink[];
  caseStudy: CaseStudy;
}

export const projects: Project[] = [
  {
    slug: 'fridge-check',
    title: 'Fridge Check',
    description:
      'AI-powered grocery assistant that learns your grocery habits, recognizes ingredients from fridge photos, and generates personalized shopping lists.',
    categories: ['software'],
    tags: ['React Native', 'TypeScript', 'FastAPI', 'Supabase'],
    image: {
      src: '/images/projects/fridge-check.svg',
      alt: 'Fridge Check mobile app',
    },
    links: [{ label: 'GitHub', href: 'https://github.com/davidlin39/Fridge-Check' }],
    caseStudy: {
      overview:
        'An Expo + React Native grocery assistant backed by FastAPI, Supabase, and the OpenAI API. Scans fridge photos and recipes, tracks inventory and expiry, and generates personalized shopping lists.',
      problem:
        'Static shopping lists ignore what is already in the fridge, recurring staples, and meal-plan requirements. Fridge Check turns the list into an automated output of inventory, habits, and planned meals.',
      results: [
        'Working Expo Go mobile app with live camera scanning, editable AI detections, and AsyncStorage persistence.',
        'Live FastAPI scan endpoints with schema-validated outputs, mocked pytest coverage, and Supabase cloud sync.',
      ],
    },
  },
  {
    slug: 'pico-de-gallo',
    title: 'Pico de Gallo',
    description:
      'Our take on Angry Birds — a rooster launched from a real slingshot controller. Two RP2350 boards linked over Wi-Fi, custom rigid-body physics, and software-generated VGA at 640×480.',
    categories: ['software', 'hardware'],
    tags: ['C', 'RP2350', 'VGA', 'Wi-Fi', 'Onshape'],
    image: {
      // Real photo — gameplay rendered by the board's software-generated VGA.
      src: '/images/projects/pico/ab_screen.jpg',
      alt: 'Pico de Gallo gameplay on a VGA monitor',
    },
    team: true,
    teamNote: '3-person',
    links: [
      { label: 'GitHub', href: 'https://github.com/davidlin39/Pico-Angry-Birds' },
    ],
    caseStudy: {
      overview:
        'A physical take on Angry Birds using two RP2350 (Pico 2 W) boards linked over Wi-Fi UDP: a slingshot controller measuring pull force and tilt, and a console board running custom physics and 640×480 VGA output.',
      problem:
        'Deliver a tactile slingshot game — tilt to aim, pull for power, haptics on release — by combining analog sensing, wireless telemetry, rigid-body physics, and software-generated VGA within tight microcontroller real-time budgets.',
      results: [
        '~60 fps gameplay on software-generated 640×480 VGA with 100 packets/s wireless slingshot telemetry.',
      ],
      // Slideshow — real artifacts from docs/images/ in the repo.
      gallery: [
        {
          src: '/images/projects/pico/ab_screen.jpg',
          alt: 'Aiming preview on the VGA display at 45° and 50% power',
        },
        {
          src: '/images/projects/pico/ab_gameplay1.jpg',
          alt: 'First shot — pigs airborne as the fort starts to collapse; the dotted line shows the rooster’s path',
        },
        {
          src: '/images/projects/pico/ab_gameplay2.jpg',
          alt: 'The crowned pig pops as the fort comes down, earning 5,000 points',
        },
        {
          src: '/images/projects/pico/ab_end_game.jpg',
          alt: 'Level-clear screen — three stars for clearing the level in four shots',
        },
        {
          src: '/images/projects/pico/ab_system.jpg',
          alt: 'Assembled system — console breadboard left of the slingshot; controller electronics inside the blue grip',
        },
        {
          src: '/images/projects/pico/ab_system_diagram.png',
          alt: 'System overview — handheld and VGA boards linked over Wi-Fi',
        },
        {
          src: '/images/projects/pico/ab_cad.jpg',
          alt: 'Final CAD model — the wider grip leaves room for the stacked controller boards',
        },
        {
          src: '/images/projects/pico/ab_slicer.jpg',
          alt: 'The final grip and frame in the slicer, before printing',
        },
        {
          src: '/images/projects/pico/ab_slingshot.png',
          alt: 'Each band pulls on a separate load cell; the IMU moves with the ball holder',
        },
        {
          src: '/images/projects/pico/ab_old_cad.jpg',
          alt: 'First printed handle — narrow, with sensor wires running down the outside',
        },
        {
          src: '/images/projects/pico/ab_breadboards.jpg',
          alt: 'Breadboard prototype — the two HX711 modules along the near edge',
        },
        {
          src: '/images/projects/pico/ab_both_boards.jpg',
          alt: 'The two boards side by side — BLK and BLU mark the connections between them',
        },
        {
          src: '/images/projects/pico/ab_board_top.jpg',
          alt: 'Top view of the soldered board stack, showing the vibration motor circuit',
        },
        {
          src: '/images/projects/pico/ab_wiring.jpg',
          alt: 'Handheld-board wiring — Pico 2 W, two HX711 load cells, IMU, and buzzer board',
        },
        {
          src: '/images/projects/pico/ab_vga_wiring.jpg',
          alt: 'VGA board layout — VGA PCB and plug, DAC, and audio on the console breadboard',
        },
        {
          src: '/images/projects/pico/ab_vga.png',
          alt: 'Console layout — the VGA adapter carries video and the DAC supplies the audio jack',
        },
        {
          src: '/images/projects/pico/ab_cores_diagram.png',
          alt: 'How the work splits across the two cores on each board',
        },
      ],
    },
  },
  {
    slug: 'reaction-time-game',
    title: 'Reaction Time Game',
    description:
      'Bare-metal 1- and 2-player reaction-time game on the FRDM-KL46Z microcontroller with millisecond SysTick timing, randomized delays, false-start detection, and three difficulty modes.',
    categories: ['software', 'hardware'],
    tags: ['C', 'FRDM-KL46Z', 'Embedded Systems'],
    image: {
      src: '/images/projects/reaction-time-game.svg',
      alt: 'Reaction Time Game FSM and timing diagram',
    },
    links: [
      { label: 'GitHub', href: 'https://github.com/davidlin39/Reaction-Time-Game' },
    ],
    caseStudy: {
      overview:
        'A 1- and 2-player embedded reaction-time game written in bare-metal C on the NXP FRDM-KL46Z (ARM Cortex-M0+). Uses register-level GPIO for buttons and LEDs, a 1 ms SysTick hardware timer for millisecond reaction measurement, and a 6-state FSM over a serial console menu.',
      problem:
        'Building a responsive head-to-head reaction game on a bare-metal microcontroller requires accurate millisecond timing, unpredictable go-signal delays, button debouncing, and deterministic false-start handling without an OS.',
      results: [
        '6-state FSM (MENU, WAIT_START, ARMED, GO, RESULT, GAME_OVER) with register-level GPIO for onboard switches (PORTC with pull-ups) and LEDs (green GO signal on PTD5, red false-start indicator on PTE29).',
        '1 ms SysTick interrupt timer driving millisecond reaction-time readouts, 50 ms button-release debouncing, and a timestamp-seeded LCG PRNG for randomized wait intervals.',
        'Three UART-configurable difficulty levels: Easy (2.5–5.0 s delay, false start restarts, first to 3), Medium (1.5–3.5 s, false start loses, first to 5), and Hard (0.5–2.0 s, false start loses, first to 7).',
      ],
    },
  },
  {
    slug: 'vla-to-npu',
    title: 'VLA to NPU',
    description:
      'End-to-end deployment of the 450M-parameter SmolVLA model on an AMD Ryzen AI XDNA1 NPU — 2nd place at the 2026 IEEE FCCM Reconfigurable Computing Challenge.',
    categories: ['software', 'hardware'],
    tags: ['Python', 'C++', 'SmolVLA'],
    image: {
      src: '/images/projects/vla-to-npu.svg',
      alt: 'VLA to NPU kernel pipeline',
    },
    team: true,
    teamNote: '4-person',
    award: '2nd Place · IEEE FCCM 2026 RCC',
    links: [
      { label: 'GitHub', href: 'https://github.com/davidlin39/vla-to-npu' },
      { label: 'FCCM Paper', href: 'https://doi.org/10.1109/FCCM68464.2026.00075' },
    ],
    caseStudy: {
      overview:
        'End-to-end deployment of SmolVLA (450M parameters) on an AMD Ryzen 9 7940HS XDNA1 NPU using Allo (an MLIR dataflow accelerator DSL) and custom C++ AI Engine kernels. Won 2nd place at the 2026 IEEE FCCM Reconfigurable Computing Challenge (published in FCCM 2026).',
      problem:
        'Real-time VLA inference (10–100 Hz) typically relies on power-hungry GPUs unsuitable for battery-powered robots. AMD\'s XDNA1 NPU offers TOPS-class throughput at single-digit watts, but mapping a full VLA stack requires custom bf16 kernels, dynamic GEMM tiling within 64 KB local tile memories, and low-overhead host orchestration.',
      results: [
        '2nd place at the 2026 IEEE FCCM Reconfigurable Computing Challenge (published in IEEE FCCM 2026); verified end-to-end on the PushT simulation task.',
        '130× end-to-end NPU latency reduction from 654 s to 5 s (654 s → 104 s fused → 59 s tile utilization → 5 s unified C++ host).',
        '8–54× speedups on vectorized AIE kernels over scalar LUT baselines (GeLU ~54×, SiLU ~31×, Cos ~23×, Sin ~21×, LN/RMSNorm ~12×, Softmax ~8×).',
        'Dynamic GEMM tiling agent matched optimal configs on 58–68% of 50 held-out unseen shapes with no search (3–13% penalty on misses).',
      ],
    },
  },
  {
    slug: 'riscv-multicore',
    title: 'Multicore RISC-V Processor',
    description:
      '4-core TinyRV2 RISC-V processor in Verilog with private instruction caches, a shared 4-bank data cache over six ring networks, 365 passing tests, and 1.97× mean speedup across multi-threaded C benchmarks.',
    categories: ['hardware'],
    tags: ['Verilog', 'RISC-V', 'C', 'Computer Architecture'],
    image: {
      src: '/images/projects/riscv-multicore.svg',
      alt: 'Multicore RISC-V processor block diagram',
    },
    team: true,
    teamNote: '2-person',
    links: [
      { label: 'GitHub', href: 'https://github.com/davidlin39/Multicore-RISC-V-Processor' },
      { label: 'Report', href: '/reports/multicore-riscv-report.pdf' },
    ],
    caseStudy: {
      overview:
        'Single-core and 4-core TinyRV2 RISC-V systems built in Verilog RTL (ECE 4750 at Cornell), combining custom processor cores, private I-caches, a shared 4-bank D-cache, and six ring networks. Verified in PyMTL and benchmarked on five cross-compiled C workloads.',
      problem:
        'Wider superscalar/out-of-order single cores suffer superlinear hardware growth in issue queues and bypass networks. Multicore thread-level parallelism scales better, but adds interconnect latency and Amdahl\'s-law serial limits — trade-offs we measured directly in cycle-accurate RTL.',
      results: [
        '100% pass rate across 353 hardware/system tests and 12 C sorting tests.',
        '1.97× mean 4-worker speedup over single-core RTL across 5 benchmarks (bsearch 2.29×, mfilt 2.16×, cmult 2.16×, sort 1.88×, vvadd 1.47×).',
        '46.8% cycle reduction on 100-element sort vs. single-core (75,598 → 40,206 cycles) and 2.36× speedup vs. 1 worker on 4-core hardware (94,697 → 40,206 cycles).',
      ],
    },
  },
  {
    slug: 'cmos-audio-driver',
    title: 'Low-Voltage Audio Driver',
    description:
      'A 1 V wireless earbud audio driver in 45 nm CMOS — 8-bit resistor-ladder DAC, two-pole reconstruction filter, and selectable 0/6 dB amplifier driving 1.01 mW into 32 Ω.',
    categories: ['hardware'],
    tags: ['Cadence Virtuoso', '45nm CMOS', 'Analog IC Design'],
    image: {
      src: '/images/projects/cmos-audio-driver.svg',
      alt: 'Low-voltage audio driver schematic',
    },
    team: true,
    teamNote: '4-person',
    links: [
      { label: 'Poster', href: '/reports/audio-driver-poster.pdf' },
    ],
    caseStudy: {
      overview:
        'A 1 V wireless earbud audio driver designed at the transistor level in 45 nm CMOS (GPDK045) in Cadence Virtuoso and Spectre (ECE 4530 at Cornell). Chains an 8-bit registered inverted resistor-ladder DAC, a two-pole RC reconstruction filter, and a selectable-gain (0 / 6 dB) two-stage amplifier driving a 32 Ω speaker load.',
      problem:
        'Low-voltage (1 V) earbud drivers must supply ≥1 mW (179 mV RMS, 7.9 mA peak) into a 32 Ω speaker across the 20 Hz–20 kHz audio band while meeting tight idle-power (≤7 mW), distortion, and phase-margin (≥60°) targets.',
      results: [
        'Monotonic 8-bit DAC across all 256 codes (227–770 mV, 2.13 mV/LSB) with peak |INL| / |DNL| of 0.341 / 0.363 LSB; registering digital inputs reduced switching glitch from 13.87 mV to 9.02 mV.',
        'Achieved 0.066 dB / 5.962 dB gain at 1 kHz (0 / 6 dB modes) with 105° / 132° nominal phase margin (target ≥60°).',
        'Delivered 1.01 mW (180 mV AC RMS) into 32 Ω at 1 kHz (DAC bypassed) with ~6.61 mW full-system idle power (target ≤7 mW) and 3.66% THD (2nd–5th harmonics).',
        'All physical layouts through the DAC level (transmission gates, 4-to-16 decoder, and ladder) pass DRC and LVS in 45 nm CMOS.',
      ],
    },
  },
];

export const projectBySlug = new Map(projects.map((p) => [p.slug, p]));
