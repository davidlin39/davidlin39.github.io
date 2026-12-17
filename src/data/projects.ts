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
      'End-to-end deployment of the 450M-parameter SmolVLA model on an AMD Ryzen AI XDNA1 NPU using Allo and hand-written bf16 AIE kernels — 2nd place at the 2026 IEEE FCCM Reconfigurable Computing Challenge.',
    categories: ['software', 'hardware'],
    tags: ['Python', 'C++', 'MLIR', 'AMD XDNA NPU', 'Allo', 'SmolVLA'],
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
        'VLA-to-NPU is an end-to-end deployment of SmolVLA (450M parameters) on an AMD Ryzen 9 7940HS XDNA1 NPU using Allo (a Python-embedded MLIR dataflow accelerator DSL) and custom C++ AI Engine kernels. Built for and awarded 2nd place at the 2026 IEEE FCCM Reconfigurable Computing Challenge (published in FCCM 2026), it delivers a numerically verified bf16 inference pipeline that completes the PushT robotic manipulation benchmark.',
      problem:
        'Vision-Language-Action (VLA) models unify perception, language understanding, and low-level robot control, but real-time inference (10–100 Hz) currently relies on power-hungry GPUs that are impractical for battery-powered mobile robots. Spatial dataflow NPUs like AMD\'s XDNA1 (a 4×5 grid of AI Engine tiles delivering TOPS-class matrix throughput at single-digit watts) are a compelling edge target, yet deploying a full three-module VLA stack means fitting dynamic transformer shapes into 64 KB local tile memories, vectorizing transcendental kernels without hardware support, and eliminating host dispatch overhead.',
      architecture: [
        'Workload characterization: SmolVLA combines a 93M-parameter SigLIP ViT vision encoder (12 layers with Pixel Shuffle compression), a 250M-parameter SmolLM-2 text encoder (RMSNorm, GQA with RoPE, SwiGLU), and a 100M-parameter flow-matching action expert with early cross-attention. Analytical roofline modeling and PyTorch CPU profiling showed GEMM accounts for 66% of inference time and is strongly compute-bound (140–192 FLOPs/Byte in the vision encoder; 20 FLOPs/Byte in the action expert), while normalization, activations, and softmax are memory-bound (OI ≤ 2), guiding our NPU mapping priorities.',
        'Spatial GEMM & dynamic tiling: Matrix multiplications map onto a logical Pk × Pm × Pn tile grid with spatial parallelism across Pm × Pn AIE tiles and sequential temporal K-reduction so FP32 partial sums stay on-chip while BF16 input sub-tiles fit in 64 KB local memory. Because SmolVLA spans wide, irregular shapes (M = 1–1024, K = 32–3072, N = 32–2560), we paired an offline profiling database of power-of-two shapes with an LLM-assisted tiling agent (guided by the database, an analytic cost model, and AIE architecture insights) that proposes, benchmarks, and caches optimal (m, n, k) tilings for unseen shapes.',
        'Vectorized AIE kernels: Single-tile compute kernels are written in C++ using AMD\'s AIE API (aie::vector intrinsics) and lowered to the tile array via Allo\'s Mapping, Layout, and Streaming abstractions. We implemented Conv2d, GEMM, LayerNorm, RMSNorm, GeLU, SiLU, Softmax, and RoPE sin/cos — replacing lookup tables with vectorized polynomial approximations (vectorization factors 16–32) and verifying every kernel against PyTorch CPU within L∞ ≤ 10⁻³ for bf16.',
        'End-to-end runtime & optimization: All major transformer blocks execute on XDNA1 AIE tiles with CPU fallback for the flow-matching action head. Three cumulative optimizations closed the initial dispatch bottleneck: kernel fusion (two-phase im2col + GEMM preprocessing, batched Pixel-Shuffle + GEMM connector, fused RoPE), increased parallel AIE tile utilization on non-GEMM kernels (e.g., scaling Softmax from 4 to 16 tiles), and stitching Allo\'s per-kernel host files into unified stage-level C++ binaries that acquire and reuse a single XRT context.',
      ],
      contributions: [
        'Implemented the connector and preprocessing components, including the Pixel-Shuffle kernel, and diagnosed a precision issue in the connector.',
        'Ported model components to bf16 and built the optimized unified-connector and preprocessing C++ binaries that eliminated per-dispatch XRT re-initialization overhead.',
        'Built a CPU reference implementation for numerical correctness checking and added per-stage timing instrumentation across the end-to-end pipeline.',
      ],
      challenges: [
        'Non-monotonic GEMM tiling: Optimal (m, n, k) configurations switch irregularly across SmolVLA\'s dynamic shape space under 64 KB local memory and AIE-ML sub-tile constraints, ruling out closed-form heuristics or exhaustive runtime search.',
        'SIMD-unfriendly lookup tables: Scalar LUT implementations for GeLU, SiLU, sine, and cosine required data-dependent indirect memory accesses that AIE SIMD load units cannot parallelize; rewriting them as polynomial approximations unlocked 16×–32× vectorization.',
        'XRT dispatch overhead: A single SmolVLA inference initially issued 21,783 standalone kernel dispatches (14,592 in preprocessing alone), each incurring ~28 ms of fixed overhead (~90% XRT device/XCLBIN/DMA re-initialization) — roughly 610 s of pure setup before kernel fusion and a unified C++ host.',
      ],
      results: [
        'Awarded 2nd place at the 2026 IEEE FCCM Reconfigurable Computing Challenge and published in the IEEE FCCM 2026 proceedings.',
        'Verified end-to-end functional correctness on the PushT robotic manipulation simulation, with the NPU-backed model generating accurate action sequences to complete the task.',
        'Cut end-to-end NPU wall-clock latency 130× from 654 s down to 5 s across cumulative optimization stages (654 s → 104 s with kernel fusion → 59 s with increased tile utilization → 5 s with unified C++ host binaries: 0.16 s preprocessing, 3.5 s Vision Encoder, 0.18 s Connector, 1.59 s Joint Transformer).',
        'Achieved 8–54× speedups over scalar LUT baselines on XDNA1 AIE element-wise and normalization kernels (GeLU ~54×, SiLU ~31×, Cosine ~23×, Sine ~21×, LayerNorm/RMSNorm ~12×, Softmax ~8×).',
        'Evaluated on 50 held-out unseen GEMM shapes, the LLM-assisted tiling agent matched empirically optimal configurations 58–68% of the time with no search (3–13% penalty on misses, and 13–27% of mismatches outperforming the finite offline sweep).',
      ],
    },
  },
  {
    slug: 'pico-de-gallo',
    title: 'Pico de Gallo',
    description:
      'Our take on Angry Birds — a rooster launched from a real slingshot controller. Two RP2350 boards linked over Wi-Fi, custom rigid-body physics, and software-generated VGA at 640×480.',
    categories: ['software', 'hardware'],
    tags: ['C', 'RP2350', 'MPU6050 (IMU)', 'HX711 (load cell)', 'VGA', 'Wi-Fi', 'Onshape'],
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
        'Pico de Gallo is a physical take on Angry Birds: pull a real slingshot, release, and watch the rooster fly on a VGA monitor. Two Pico 2 W (RP2350) boards share the work — one inside the slingshot reading force and tilt, the other running the game and drawing video — linked wirelessly over UDP.',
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
    slug: 'riscv-multicore',
    title: 'Multicore RISC-V Processor',
    description:
      '4-core TinyRV2 RISC-V processor in Verilog with private instruction caches, a shared 4-bank data cache over six ring networks, 365 passing tests, and 1.97× mean speedup across multi-threaded C benchmarks.',
    categories: ['hardware'],
    tags: ['Verilog', 'RISC-V', 'C', 'PyMTL', 'Computer Architecture'],
    image: {
      src: '/images/projects/riscv-multicore.svg',
      alt: 'Multicore RISC-V processor block diagram',
    },
    team: true,
    teamNote: '2-person',
    links: [
      { label: 'GitHub', href: 'https://github.com/davidlin39/Multicore-RISC-V-Processor' },
    ],
    caseStudy: {
      overview:
        'A complete single-core baseline and 4-core TinyRV2 RISC-V system built in Verilog RTL (ECE 4750 at Cornell), composing custom processor cores, private instruction caches, a shared 4-bank data cache, and six parameterized ring networks over latency-insensitive val/rdy interfaces. Verified end-to-end in PyMTL against functional-level models and evaluated on five cross-compiled C microbenchmarks, including custom single- and multi-threaded merge sort implementations.',
      problem:
        'Scaling single-core instruction-level parallelism through wider superscalar and out-of-order pipelines incurs superlinear hardware growth in issue queues, bypass networks, and reorder buffers. Exploiting thread-level parallelism across multiple cores avoids that scaling wall, but introduces shared-memory bank contention, interconnect latency, and Amdahl\'s-law limits from serial program phases. We built both a single-core baseline and a 4-core system to measure those hardware-software trade-offs directly in cycle-accurate RTL simulation.',
      architecture: [
        'System topology: The single-core baseline wires one TinyRV2 processor (32-bit core-to-cache interface, 128-bit cache-line memory interface) directly to a private I-cache and D-cache. The 4-core alternative pairs four processors with four private read-only instruction caches (eliminating instruction-fetch network traffic) and a shared four-bank data cache so concurrent accesses to different address banks proceed in parallel without a coherence protocol.',
        'Ring networks & message routing: Six instances of a modular 4-router ring network form three request/response network pairs — a CacheNet connecting the 4 cores to the 4 D-cache banks, plus two MemNets connecting the 4 I-caches and 4 D-cache banks to main memory\'s two ports. Each router contains three 4-entry input queues, three clockwise-only route units (eject on router-ID match, else forward), and three fixed-priority switch units favoring in-flight ring traffic over local injection to prevent queue saturation. Upstream adapters route using the address\'s two bank bits and tag the source core ID; downstream adapters preserve that ID in the cache\'s opaque field so responses return to the requesting core.',
        'Multi-threaded C merge sort: The single-threaded baseline implements a top-down merge sort (guaranteed O(n log n) with sequential, cache-friendly accesses) using a single pre-allocated scratch buffer. The multi-threaded version splits the array into four blocks with dedicated scratch slices, spawns blocks 1–3 onto worker cores while core 0 sorts block 0, joins the workers, and performs two pairwise merges into the scratch array followed by a final merge back in place (falling back to serial execution when fewer workers are available).',
        'Incremental verification: Assertion-based PyMTL harnesses validated every layer bottom-up — route units, switch units, routers, and the full ring network (all source–destination pairs, many-to-one contention, and seeded random traffic with unordered sink matching and delays) — followed by cache/memory integration tests, FL-vs-RTL TinyRV2 assembly suites, shared-line multicore memory tests, and native plus simulated C sort tests checking element-wise correctness and zero net heap usage.',
      ],
      contributions: [
        'Implemented the verification test suites across the ring network, cache/memory integration, and single-/multicore FL-vs-RTL system tests (353 hardware tests and 12 C sorting tests).',
        'Implemented the final single-threaded and multi-threaded C merge sort algorithms and unit tests covering edge cases, duplicate and negative keys, scratch-buffer guard checks, and 1–4 worker scaling.',
        'Ran and analyzed the full RTL benchmark evaluation across all five microbenchmarks (25 configurations), quantifying cycle counts, speedups, and core-0 CPI trade-offs.',
      ],
      challenges: [
        'Interconnect latency overhead: Clockwise-only routing keeps the route unit to a simple 2-way eject/forward decision, but forces every non-local core-to-bank round trip around all 4 hops — increasing cycle counts on serial programs by 16.5%–44.6% on the 4-core hardware.',
        'Shared-line memory correctness: Ensuring concurrent writes from different cores never clobbered neighboring words on the same 16-byte cache line required targeted multicore memory tests with strided dirty-line evictions, randomized reloads, and injected stalls/delays.',
        'Amdahl\'s-law serial bottleneck: Even with 4-way parallel block sorting, core 0 still performs scratch allocation, worker synchronization, and two serial full-array merge passes, capping overall sort speedup at 1.88× over the single-core baseline.',
      ],
      results: [
        'Passed all 353 hardware/system tests (9 route unit, 6 switch unit, 18 router, 13 ring network, 59 cache/memory integration, 116 single-core FL/RTL, 118 multicore FL/RTL, 12 multicore memory, 2 basic) and all 12 C sorting tests.',
        'All 25 RTL benchmark runs passed across vvadd, mfilt, cmult, bsearch, and sort, reaching a 1.97× mean speedup with 4 workers over the single-core baseline (bsearch 2.29×, mfilt 2.16×, cmult 2.16×, sort 1.88×, vvadd 1.47×).',
        'Cut 100-element sort cycles by 46.8% versus the single-core baseline (75,598 → 40,206 cycles) and achieved a 2.36× speedup over 1-worker execution on the same 4-core hardware (94,697 → 40,206 cycles), reducing core 0\'s committed instructions from 14,794 to 6,377.',
      ],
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
];

export const projectBySlug = new Map(projects.map((p) => [p.slug, p]));
