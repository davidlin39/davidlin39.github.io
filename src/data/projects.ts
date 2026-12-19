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
  /** Badge text next to the icon, e.g. "2", "4". */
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
      src: '/images/projects/fridge-check.png?v=2',
      alt: 'Fridge Check mobile app screenshots',
    },
    links: [
      { label: 'Live Demo', href: 'https://fridge-check-15qf.vercel.app' },
      { label: 'GitHub', href: 'https://github.com/davidlin39/Fridge-Check' },
    ],
    caseStudy: {
      overview:
        'An Expo + React Native grocery assistant backed by FastAPI, Supabase, and the OpenAI API. Scans fridge photos and recipes, tracks inventory and expiry, and generates personalized shopping lists.',
      problem:
        'See what you need to buy based on what’s in your fridge and what you’re craving right now.',
      results: [
        'Working Expo Go mobile app with live camera scanning, editable AI detections, and AsyncStorage persistence.',
        'Live FastAPI scan endpoints with schema-validated outputs, mocked pytest coverage, and Supabase cloud sync.',
      ],
    },
  },
  {
    slug: 'critter-world',
    title: 'Critter World',
    description:
      'Hexagonal artificial-life ecosystem simulator with a custom critter programming language, AST genetic mutations, Dijkstra food search, and a Canvas-accelerated JavaFX studio.',
    categories: ['software'],
    tags: ['Java', 'JavaFX', 'JUnit 5', 'Gradle'],
    image: {
      src: '/images/projects/critter-world/simulation-dark.png',
      alt: 'Critter World dark simulation studio showing a hexagonal ecosystem grid and critter inspector',
    },
    team: true,
    teamNote: '3',
    links: [
      { label: 'GitHub', href: 'https://github.com/davidlin39/critter-world' },
    ],
    caseStudy: {
      overview:
        'A semester-long Cornell CS 2112 (Honors Object-Oriented Design & Data Structures) project simulating autonomous critters on a hexagonal grid. Each critter runs a program written in a custom rule-based language, navigates toward food via energy-weighted Dijkstra search, and evolves over generations through AST-level mutations.',
      problem:
        'Build an end-to-end artificial-life platform—from a hand-written lexer, recursive-descent parser, and AST mutator to a thread-safe simulation engine and interactive 60 FPS JavaFX visualizer.',
      architecture: [
        'Interpreter & Evolution Engine: Hand-written BacktrackScanner tokenizer, recursive-descent parser, round-trip pretty-printer, and six structural AST mutation operators (Insert, Remove, Replace, Swap, Duplicate, Transform) that preserve grammar invariants.',
        'Simulation & Graph Search: Hex-grid physics engine with contract-driven ReadOnlyWorld / ReadOnlyCritter boundaries and an energy-weighted Dijkstra food search (ping / smell) backed by a custom adjustable-priority BinaryHeap.',
        'Revamped JavaFX Studio: Hardware-accelerated Canvas renderer supporting pan/zoom, dual dark/light themes, curated ecosystem presets, live population sparklines, species filtering, and a real-time Hex & AST Inspector.',
      ],
      results: [
        '130+ JUnit 5 tests covering parsing, pretty-printer round-trips, AST mutations, simulation rules, and a custom BinaryHeap benchmarked up to 524,288 elements.',
        'Smooth 60 FPS JavaFX Canvas rendering with synchronized tick stepping (1–60 tps), live critter AST inspection, and one-click PNG export.',
      ],
      gallery: [
        {
          src: '/images/projects/critter-world/simulation-dark.png',
          alt: 'Obsidian Lab dark simulation studio running the Savanna Ecosystem preset',
        },
        {
          src: '/images/projects/critter-world/menu-dashboard.png',
          alt: 'Scenario launcher dashboard with curated ecosystem presets and species seeding',
        },
        {
          src: '/images/projects/critter-world/simulation-light.png',
          alt: 'Warm Parchment light theme running the Predator Arena preset',
        },
        {
          src: '/images/projects/critter-world/interpreter-pipeline.svg',
          alt: 'Critter language interpreter pipeline diagram',
        },
        {
          src: '/images/projects/critter-world/ast-mutation.svg',
          alt: 'AST-level genetic mutation engine diagram',
        },
        {
          src: '/images/projects/critter-world/dijkstra-hex.svg',
          alt: 'Dijkstra shortest-path food search on the hexagonal grid',
        },
      ],
    },
  },
  {
    slug: 'pico-de-gallo',
    title: 'Pico de Gallo',
    description:
      'Our take on Angry Birds — a rooster launched from a real slingshot controller. Two RP2350 boards linked over Wi-Fi, custom physics, and software-generated VGA.',
    categories: ['software', 'hardware'],
    tags: ['C', 'RP2350', 'VGA', 'Wi-Fi', 'Onshape'],
    image: {
      // Real photo — gameplay rendered by the board's software-generated VGA.
      src: '/images/projects/pico/ab_screen.jpg',
      alt: 'Pico de Gallo gameplay on a VGA monitor',
    },
    team: true,
    teamNote: '3',
    links: [
      { label: 'Website', href: 'https://ece4760.github.io/Projects/Fall2026/sjc364_sf646_dl2239/index.html' },
      { label: 'Video', href: 'https://youtu.be/dS0gstd5zM0' },
      { label: 'GitHub', href: 'https://github.com/davidlin39/Pico-Angry-Birds' },
    ],
    caseStudy: {
      overview:
        'A physical take on Angry Birds using two RP2350 (Pico 2 W) boards linked over Wi-Fi: a slingshot controller measuring pull and tilt, and a console board running custom physics and VGA output.',
      problem: 'Recreate Angry Birds with a physical slingshot.',
      results: [
        '~60 fps gameplay on software-generated VGA with 100 packets/s wireless slingshot telemetry.',
      ],
      // Slideshow — real artifacts from docs/images/ in the repo.
      gallery: [
        {
          src: '/images/projects/pico/ab_screen.jpg',
          alt: 'Starting screen',
        },
        {
          src: '/images/projects/pico/ab_gameplay1.jpg',
          alt: 'Whoosh!',
        },
        {
          src: '/images/projects/pico/ab_gameplay2.jpg',
          alt: 'Victory!',
        },
        {
          src: '/images/projects/pico/ab_end_game.jpg',
          alt: 'End screen',
        },
        {
          src: '/images/projects/pico/ab_system_diagram.png',
          alt: 'System overview',
        },
        {
          src: '/images/projects/pico/ab_cores_diagram.png',
          alt: 'Workload between cores',
        },
        {
          src: '/images/projects/pico/ab_system.jpg',
          alt: 'Assembled system',
        },
        {
          src: '/images/projects/pico/ab_slingshot.png',
          alt: 'Final CAD sketch',
        },
        {
          src: '/images/projects/pico/ab_cad.jpg',
          alt: 'Final CAD',
        },
        {
          src: '/images/projects/pico/ab_slicer.jpg',
          alt: 'Preparing for print',
        },
        {
          src: '/images/projects/pico/ab_vga_wiring.jpg',
          alt: 'Breadboard layout',
        },
        {
          src: '/images/projects/pico/ab_breadboards.jpg',
          alt: 'Breadboard',
        },
        {
          src: '/images/projects/pico/ab_both_boards.jpg',
          alt: 'Individual PCBs',
        },
        {
          src: '/images/projects/pico/ab_board_top.jpg',
          alt: 'PCB stack',
        },
      ],
    },
  },
  {
    slug: 'reaction-time-game',
    title: 'Reaction Time Game',
    description:
      '1- and 2-player reaction-time game on the FRDM-KL46Z microcontroller with randomized delays, false-start detection, and three difficulty modes.',
    categories: ['software', 'hardware'],
    tags: ['C', 'FRDM-KL46Z', 'Embedded Systems'],
    image: {
      src: '/images/projects/reaction-time-game.svg?v=2',
      alt: 'Reaction Time Game timing diagram',
    },
    links: [
      { label: 'GitHub', href: 'https://github.com/davidlin39/Reaction-Time-Game' },
    ],
    caseStudy: {
      overview:
        'A 1- and 2-player embedded reaction-time game written in C on the FRDM-KL46Z (ARM Cortex-M0+). Uses register-level GPIO for buttons and LEDs, a hardware timer for reaction measurement, and a 6-state FSM over a serial console menu.',
      problem: 'Build a reaction-time game on a microcontroller.',
      results: [
        '6-state FSM (MENU, WAIT_START, ARMED, GO, RESULT, GAME_OVER) with register-level GPIO for onboard switches and LEDs (green GO signal and red false start).',
        'Hardware interrupt timer driving reaction-time readouts, button debouncing, and randomized wait intervals.',
        'Three UART-configurable difficulty levels: Easy (2.5–5.0 s delay, false start restarts, first to 3), Medium (1.5–3.5 s, false start loses, first to 5), and Hard (0.5–2.0 s, false start loses, first to 7).',
      ],
    },
  },
  {
    slug: 'vla-to-npu',
    title: 'VLA to NPU',
    description:
      'End-to-end deployment of a SmolVLA model on an AMD Ryzen AI XDNA1 NPU — 2nd place at the 2026 IEEE FCCM Reconfigurable Computing Challenge.',
    categories: ['software', 'hardware'],
    tags: ['Python', 'C++', 'SmolVLA'],
    image: {
      src: '/images/projects/vla-to-npu.svg?v=2',
      alt: 'VLA to NPU kernel pipeline',
    },
    team: true,
    teamNote: '4',
    award: '2nd Place · IEEE FCCM 2026 RCC',
    links: [
      { label: 'GitHub', href: 'https://github.com/davidlin39/vla-to-npu' },
      { label: 'FCCM Paper', href: 'https://doi.org/10.1109/FCCM68464.2026.00075' },
    ],
    caseStudy: {
      overview:
        'End-to-end deployment of SmolVLA (450M parameters) on an AMD XDNA1 NPU using Allo (an MLIR dataflow accelerator DSL) and custom C++ AI Engine kernels. Won 2nd place at the 2026 IEEE FCCM Reconfigurable Computing Challenge (published in FCCM 2026).',
      problem:
        'Real-time VLA inference (10–100 Hz) typically relies on power-hungry GPUs unsuitable for battery-powered robots. AMD\'s XDNA1 NPU delivers high throughput at low power, but mapping a full VLA stack requires custom bf16 kernels, dynamic GEMM tiling within 64 KB local tile memories, and low-overhead host orchestration.',
      results: [
        '2nd place at the 2026 IEEE FCCM Reconfigurable Computing Challenge (published in IEEE FCCM 2026); verified end-to-end on the PushT simulation task.',
        '130× end-to-end NPU latency reduction (tile optimizations and unified C++ host).',
        '8–54× speedups on vectorized AIE kernels over scalar LUT baselines (GeLU ~54×, SiLU ~31×, Cos ~23×, Sin ~21×, LN/RMSNorm ~12×, Softmax ~8×).',
        'Dynamic GEMM tiling agent matched optimal configs on 58–68% of unseen shapes.',
      ],
    },
  },
  {
    slug: 'riscv-multicore',
    title: 'Multicore RISC-V Processor',
    description:
      '4-core TinyRV2 RISC-V processor in Verilog with private instruction caches and a shared 4-bank data cache over six ring networks.',
    categories: ['hardware'],
    tags: ['Verilog', 'RISC-V', 'C', 'Computer Architecture'],
    image: {
      src: '/images/projects/riscv-multicore.svg?v=2',
      alt: 'Multicore RISC-V processor block diagram',
    },
    team: true,
    teamNote: '2',
    links: [
      { label: 'GitHub', href: 'https://github.com/davidlin39/Multicore-RISC-V-Processor' },
      { label: 'Report', href: '/reports/multicore-riscv-report.pdf' },
    ],
    caseStudy: {
      overview:
        'Single-core and 4-core TinyRV2 RISC-V systems built in RTL (ECE 4750 at Cornell), combining custom processor cores, private I-caches, a shared 4-bank D-cache, and six ring networks. Verified in PyMTL and benchmarked on five cross-compiled C workloads.',
      problem:
        'Wider superscalar/out-of-order single cores suffer superlinear hardware growth in issue queues and bypass networks. Multicore thread-level parallelism scales better, but adds interconnect latency and serial limits — trade-offs we measured directly in RTL.',
      results: [
        '100% on 353 hardware/system tests and 12 C sorting tests.',
        '1.97× average 4-worker speedup over single-core RTL across 5 benchmarks (bsearch 2.29×, mfilt 2.16×, cmult 2.16×, sort 1.88×, vvadd 1.47×).',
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
      src: '/images/projects/cmos-audio-driver.png',
      alt: 'Low-voltage audio driver Cadence Virtuoso schematic',
    },
    team: true,
    teamNote: '4',
    links: [
      { label: 'Report', href: '/reports/audio-driver-report.pdf' },
      { label: 'Poster', href: '/reports/audio-driver-poster.pdf' },
    ],
    caseStudy: {
      overview:
        'A 1 V wireless earbud audio driver designed at the transistor level in 45 nm CMOS (GPDK045) in Cadence Virtuoso and Spectre (ECE 4530 at Cornell). Chains an 8-bit registered inverted resistor-ladder DAC, a two-pole RC reconstruction filter, and a selectable-gain (0 / 6 dB) two-stage amplifier driving a 32 Ω speaker load.',
      problem:
        'Low-voltage earbud drivers must supply ≥1 mW into a 32 Ω speaker across an audio band while meeting tight idle-power, distortion, and phase-margin targets.',
      results: [
        'Monotonic 8-bit DAC with minimal switching glitches.',
        'Achieved 0.066 dB / 5.962 dB gain at 1 kHz (0 / 6 dB modes) with 105° / 132° nominal phase margin (target ≥60°).',
        'Delivered 1.01 mW (target ≥1 mW) into 32 Ω at 1 kHz with ~6.61 mW idle power (target ≤7 mW) and 3.66% THD (2nd–5th harmonics).',
        'All physical layouts through the DAC level (transmission gates, 4-to-16 decoder, and ladder) pass DRC and LVS in 45 nm CMOS.',
      ],
    },
  },
];

export const projectBySlug = new Map(projects.map((p) => [p.slug, p]));
