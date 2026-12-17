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
  /** Show a "Team project" badge and enable team language. */
  team?: boolean;
  /** e.g. "2-person team", "4-person team". */
  teamNote?: string;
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
    tags: ['React Native', 'TypeScript', 'FastAPI', 'Supabase', 'OpenAI'],
    image: {
      src: '/images/projects/fridge-check.svg',
      alt: 'Fridge Check mobile app',
    },
    links: [{ label: 'GitHub', href: 'https://github.com/davidlin39/Fridge-Check' }],
    caseStudy: {
      overview:
        'Fridge Check is a grocery assistant built as an Expo + React Native app (TypeScript, Expo Router) backed by a FastAPI service, Supabase Postgres/Auth, and the OpenAI API. It recognizes ingredients from fridge photos, tracks inventory and expiry, plans meals, and produces consolidated, personalized shopping lists.',
      problem:
        'Shopping lists go stale the moment they\'re written: they don\'t know what\'s already in the fridge, what you buy every week, or what a recipe actually needs. Fridge Check treats the list as the output of a pipeline — inventory in, habits learned, meals planned, list generated — instead of a hand-maintained note.',
      architecture: [
        'The app is a five-tab Expo app (Home, My Fridge, Scan, Meals, Shopping List). All domain logic lives in pure, unit-tested TypeScript modules so it can sit behind an API without changing the UI.',
        'The FastAPI backend owns all secrets. /api/scan/fridge and /api/scan/recipe call the OpenAI Responses API with strict JSON-schema structured outputs; Pillow validates uploads, and images are never stored or logged. Supabase provides Postgres persistence with row-level security and email/password auth.',
        'Personalization is deterministic and local — no model calls. A "staple score" blends scan frequency, purchase-batch frequency, and exponential recency decay, with missing signals reweighted rather than zeroed. Restock predictions use an EWMA consumption rate with a purchase-cadence fallback and attach a qualitative confidence plus a human-readable explanation.',
        'Meal planning aggregates recipe requirements, subtracts inventory exactly once, merges personalized restocks, and regenerates the shopping list idempotently so manual items are never lost.',
      ],
      challenges: [
        'Keeping multi-word ingredient identities distinct during normalization ("almond milk" ≠ "milk", "chicken breast" ≠ "ground chicken") while still merging trivial variants.',
        'Unit conversion is family-scoped — mass↔grams, volume↔ml, count↔each — and anything unprovable surfaces as "Confirm" rather than a silent guess.',
        'Never treating an unobserved day or an out-of-frame item as confirmed consumption — correctness mattered more than coverage.',
      ],
      results: [
        'Production-quality mobile frontend running in Expo Go with AsyncStorage persistence, live camera scanning, and editable AI detections.',
        'Backend scan endpoints live with schema-validated model responses and a mocked pytest suite; Supabase auth and cloud persistence wired up.',
      ],
    },
  },
  {
    slug: 'vla-to-npu',
    title: 'VLA to NPU',
    description:
      'Optimized inference of a Vision-Language-Action model on AMD Phoenix NPUs — hand-written bf16 kernels and an end-to-end pipeline built with the Allo accelerator DSL.',
    categories: ['software', 'hardware'],
    tags: ['MLIR', 'AMD NPU', 'Allo', 'AI Acceleration', 'C++', 'bf16'],
    image: {
      src: '/images/projects/vla-to-npu.svg',
      alt: 'VLA to NPU kernel pipeline',
    },
    team: true,
    teamNote: '4-person team',
    links: [{ label: 'GitHub', href: 'https://github.com/davidlin39/vla-to-npu' }],
    caseStudy: {
      overview:
        'VLA-to-NPU maps an embodied-AI Vision-Language-Action model onto AMD Phoenix NPU AI engines. The repo holds 20+ hand-written bf16 kernels — SiLU, RMSNorm, LayerNorm, GELU, GEMM, RoPE, flash attention variants — built with Allo (an MLIR-based composable accelerator DSL), plus an optimized end-to-end C++ inference pipeline.',
      problem:
        'VLA models are transformer stacks — vision encoder, connector, joint transformer, action expert — and none of that ships ready to run on a spatial dataflow accelerator. Getting real inference on NPU means writing numerically correct bf16 kernels tile by tile and composing them into a pipeline that actually schedules.',
      architecture: [
        'Layered structure: per-kernel Allo implementations with PyTorch-referenced test suites (bf16 tolerances, atol/rtol 0.1), model-level components (vision encoder, text encoder, connector, action expert, fused FFN, preprocessing), and a standalone end-to-end pipeline that wires components to optimized C++ kernel binaries.',
        'Kernels target the Phoenix NPU\'s AIE tile array in bf16, with vectorized implementations for tile shapes matching the model — e.g. SiLU on [4][128] tiles and RMSNorm on [1][960] tokens — plus flash-attention variants for the ViT, LLM, and cross-attention paths.',
      ],
      contributions: [
        'Implemented the connector and preprocessing components, including the pixel-shuffle kernel, and investigated a precision issue in the connector.',
        'Ported model components to bf16 and built the optimized unified-connector and preprocessing binaries.',
        'Built a CPU reference implementation for correctness checking and added per-stage timing instrumentation to the pipeline.',
      ],
      results: [
        'The standalone end-to-end pipeline runs the full VLA stack — preprocessing, 12-layer vision encoder, connector, 12-layer joint transformer, postprocessing — in roughly 6 seconds (~6.16 s reported in the repo).',
      ],
    },
  },
  {
    slug: 'pico-angry-birds',
    title: 'Pico Angry Birds',
    description:
      'Angry Birds on a pair of RP2350 microcontrollers: a physical slingshot controller, Wi-Fi-linked dual boards, custom rigid-body physics, and PIO/DMA-driven VGA at 640×480.',
    categories: ['hardware', 'software'],
    tags: ['C', 'RP2350', 'MPU6050', 'HX711', 'VGA', 'Wi-Fi', 'Onshape'],
    image: {
      // Real photo — gameplay rendered by the board's software-generated VGA.
      src: '/images/projects/pico/ab_screen.jpg',
      alt: 'Pico Angry Birds gameplay on a VGA monitor',
    },
    team: true,
    teamNote: '2-person team',
    links: [
      { label: 'GitHub', href: 'https://github.com/davidlin39/Pico-Angry-Birds' },
    ],
    caseStudy: {
      overview:
        'A physical Angry Birds game: pull a real slingshot, release, and watch the bird fly on a VGA monitor. Two Pico 2 W (RP2350) boards share the work — one inside the slingshot reading force and tilt, the other running the game and drawing video — linked wirelessly over UDP.',
      problem:
        'The goal was a game you feel in your hands: aim by tilting the slingshot, control power by actually pulling it, get haptic feedback on release. That meant marrying analog sensing and wireless input to a hand-rolled physics engine and a software-generated VGA signal — all within hard real-time budgets on a microcontroller.',
      architecture: [
        'Handheld board: one core polls an MPU6050 IMU (~1 kHz, complementary filter for tilt) and two HX711 load-cell ADCs; the other core streams readings to the VGA board at 100 packets/s over UDP and drives PWM vibration patterns. Release detection uses the drop from a recent pull peak — slow releases fizzle.',
        'VGA board: core 0 runs the game logic, input, and rendering cooperatively under protothreads; core 1 runs rigid-body physics — contact detection, bounce/friction/spin resolution, 8 substeps with 4 contact passes — on a semaphore handoff. The renderer draws from a snapshot while physics mutates the live world.',
        'Video is generated in software: DMA feeds pixel bytes to PIO state machines that drive hsync/vsync/RGB timing for 640×480, 16-color VGA with double buffering and a cached background. Audio is synthesized and streamed over SPI to an MCP4822 DAC.',
        'The same UF2 firmware runs both boards — grounding one GPIO selects the handheld-vs-VGA role at boot. The slingshot enclosure was designed in Onshape.',
      ],
      results: [
        'Gameplay at ~60 fps on software-generated 640×480 VGA with wireless controller input at 100 packets/s.',
      ],
      gallery: [
        {
          src: '/images/projects/pico/ab_system.jpg',
          alt: 'Assembled system — breadboard, VGA link, and 3D-printed slingshot',
        },
        {
          src: '/images/projects/pico/ab_board_top.jpg',
          alt: 'Hand-soldered buzzer/driver board on the printed frame',
        },
        {
          src: '/images/projects/pico/ab_cad.jpg',
          alt: 'Onshape CAD model of the slingshot frame',
        },
        {
          src: '/images/projects/pico/ab_slingshot.png',
          alt: 'Slingshot assembly sketch — load cells, IMU, band anchors',
        },
        {
          src: '/images/projects/pico/ab_wiring.jpg',
          alt: 'Wiring diagrams for the handheld and buzzer boards',
        },
        {
          src: '/images/projects/pico/ab_vga_wiring.jpg',
          alt: 'VGA board wiring diagram — breadboard, VGA PCB, DAC',
        },
      ],
    },
  },
  {
    slug: 'riscv-multicore',
    title: 'Multicore RISC-V Processor',
    description:
      'A multicore RISC-V processor designed and verified in Verilog — multiple cores sharing memory over an interconnect, validated against architectural tests and benchmarks.',
    categories: ['hardware'],
    tags: ['Verilog', 'RISC-V', 'Computer Architecture'],
    image: {
      src: '/images/projects/riscv-multicore.svg',
      alt: 'Multicore RISC-V processor block diagram',
    },
    links: [],
    caseStudy: {
      // PLACEHOLDER — fill in details you can stand behind:
      // pipeline depth, cache/coherence scheme, ISA subset, verification
      // strategy, and measured results (IPC, area, benchmark outcomes).
      overview:
        'Design and verification of a multicore RISC-V processor in Verilog. This case study is a scaffold — details will be added as the write-up is prepared.',
    },
  },
  {
    slug: 'cmos-audio-driver',
    title: 'CMOS Class AB Audio Driver',
    description:
      'A class AB audio output driver designed at the transistor level in 45 nm CMOS — schematic, layout, and Spectre simulation in Cadence Virtuoso.',
    categories: ['hardware'],
    tags: ['Cadence Virtuoso', 'Spectre', '45nm CMOS', 'Analog IC Design'],
    image: {
      src: '/images/projects/cmos-audio-driver.svg',
      alt: 'Class AB audio driver schematic',
    },
    links: [],
    caseStudy: {
      // PLACEHOLDER — fill in the spec you designed to (load, swing, THD,
      // quiescent current), topology choices, and measured/simulated results.
      overview:
        'Transistor-level design of a class AB audio output driver in a 45 nm CMOS process, from schematic through layout and Spectre verification in Cadence Virtuoso. This case study is a scaffold — details will be added as the write-up is prepared.',
    },
  },
  {
    slug: 'riscv-benchmarks',
    title: 'Multithreaded RISC-V Benchmarks',
    description:
      'Parallel C benchmarks written to exercise and evaluate a multicore RISC-V processor — multithreaded kernels, synchronization, and performance measurement.',
    categories: ['software'],
    tags: ['C', 'Parallel Programming', 'RISC-V', 'Computer Architecture'],
    image: {
      src: '/images/projects/riscv-benchmarks.svg',
      alt: 'Parallel benchmark threads',
    },
    links: [],
    caseStudy: {
      // PLACEHOLDER — fill in which kernels were parallelized, the threading
      // model, and measured speedup numbers once you can cite them.
      overview:
        'A suite of multithreaded C benchmarks used to evaluate a multicore RISC-V processor design. This case study is a scaffold — details will be added as the write-up is prepared.',
    },
  },
  {
    slug: 'pid-helicopter',
    title: 'PID-Controlled Helicopter',
    description:
      'A 1-DOF helicopter testbed stabilized in software — IMU feedback, a PID loop, and PWM-driven motor control on a microcontroller.',
    categories: ['hardware'],
    tags: ['Embedded C', 'PWM', 'MPU6050', 'Control Systems'],
    image: {
      src: '/images/projects/pid-helicopter.svg',
      alt: 'PID-controlled helicopter testbed',
    },
    links: [],
    caseStudy: {
      // PLACEHOLDER — fill in the plant, sensor fusion approach, control-loop
      // rate, and tuning results.
      overview:
        'Embedded control of a 1-DOF helicopter testbed: an MPU6050 IMU provides attitude feedback, a PID loop computes corrections, and PWM drives the motors. This case study is a scaffold — details will be added as the write-up is prepared.',
    },
  },
];

export const projectBySlug = new Map(projects.map((p) => [p.slug, p]));
