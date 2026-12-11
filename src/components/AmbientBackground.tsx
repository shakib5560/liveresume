"use client";

import React, { memo, useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const LIVE_TYPED_SNIPPETS = [
  `# nestapi :: aot dependency graph
@Controller("/v3/telemetry", version="3")
class PipelineGateway:
    def __init__(self, di: AOTContainer):
        self.bus = di.resolve(AsyncEventBus)

    @Get("/stream", p95_budget_ms=180)
    async def dispatch(self, frame: IoTFrame):
        return await self.bus.publish(frame)`,
  `# gitrabbit :: multi-agent ast graph
async def analyze_pr(repo: RepoGraph, diff: Patch):
    nodes = await repo.resolve_impacted_ast(diff)
    context = await pgvector.top_k(nodes, limit=12)

    verdict = await orchestrator.verify(
        agents=("architecture", "security", "perf"),
        context=context,
        policy="zero_noise",
    )
    return verdict.high_signal()`,
];

const MARGIN_SNIPPETS = [
  {
    id: "iot-worker",
    positionClass: "top-[40vh] left-[1.6%] hidden max-w-[260px] xl:block",
    floatClass: "ambient-float-1",
    mask: "radial-gradient(ellipse 88% 82% at 28% 50%, black 26%, transparent 100%)",
    lines: [
      "async def ingest_plc(frame: bytes):",
      "    metric = decode_modbus(frame)",
      "    await timescale.copy_chunk(metric)",
      "    await redis.publish('hud:60fps', metric)",
    ],
  },
  {
    id: "ai-orchestrator",
    positionClass: "top-[61vh] right-[1.8%] hidden max-w-[270px] xl:block",
    floatClass: "ambient-float-2",
    mask: "radial-gradient(ellipse 88% 82% at 72% 50%, black 26%, transparent 100%)",
    lines: [
      "pipeline = AgentGraph(strict_ast=True)",
      "pipeline.mount(SqlGlotGuard(read_only=True))",
      "pipeline.bind(pgvector_index='hnsw_1536')",
      "# latency_p95: 178ms | error_rate: 0.00%",
    ],
  },
  {
    id: "runtime-stream",
    positionClass: "bottom-[7.5vh] left-[2.2%] hidden max-w-[290px] lg:block",
    floatClass: "ambient-float-1",
    mask: "radial-gradient(ellipse 86% 80% at 32% 55%, black 24%, transparent 100%)",
    lines: [
      "[ASGI]  workers=8    throughput=200k/day",
      "[IOT]   plc.gateway  frame_ack=24ms",
      "[AOT]   di.resolve   complexity=O(1)",
    ],
  },
];

/**
 * Isolated minimalist live-typing code block rendered in hero upper-right negative space.
 * Memoized so typing ticks never re-render the rest of the background canvas.
 */
const LiveTypedHeroSnippet = memo(function LiveTypedHeroSnippet({
  reducedMotion,
}: {
  reducedMotion: boolean;
}) {
  const [snippetIndex, setSnippetIndex] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isFadingOut, setIsFadingOut] = useState(false);

  const currentCode = LIVE_TYPED_SNIPPETS[snippetIndex];

  useEffect(() => {
    if (reducedMotion) return;

    // Skip timers entirely on mobile viewports where this element is hidden
    const mq = window.matchMedia("(min-width: 768px)");
    if (!mq.matches) return;

    let timer: ReturnType<typeof setTimeout>;

    if (isFadingOut) {
      timer = setTimeout(() => {
        setSnippetIndex((prev) => (prev + 1) % LIVE_TYPED_SNIPPETS.length);
        setCharCount(0);
        setIsFadingOut(false);
      }, 1100);
    } else if (charCount < currentCode.length) {
      const nextChar = currentCode[charCount];
      // Calm, organic human cadence — pause subtly on newlines and colons
      const delay =
        nextChar === "\n" ? 210 : nextChar === ":" || nextChar === ")" ? 115 : 58;
      timer = setTimeout(() => {
        setCharCount((prev) => prev + 1);
      }, delay);
    } else {
      // Rest calmly after finishing snippet before starting the next cycle
      timer = setTimeout(() => {
        setIsFadingOut(true);
      }, 6200);
    }

    return () => clearTimeout(timer);
  }, [charCount, currentCode, isFadingOut, reducedMotion]);

  const displayedText = reducedMotion
    ? LIVE_TYPED_SNIPPETS[0]
    : currentCode.slice(0, charCount);

  return (
    <div
      className="ambient-float-1 absolute top-[8.5vh] right-[2.5%] hidden w-[360px] -rotate-[3.5deg] font-mono text-[11.5px] leading-[1.78] tracking-[-0.01em] md:block lg:right-[4%] lg:w-[410px]"
      style={{
        color: "var(--ambient-code)",
        maskImage:
          "radial-gradient(ellipse 78% 76% at 54% 46%, black 22%, transparent 98%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 78% 76% at 54% 46%, black 22%, transparent 98%)",
      }}
    >
      <div
        className="transition-opacity duration-1000 ease-in-out"
        style={{ opacity: isFadingOut ? 0.14 : 1 }}
      >
        <pre className="min-h-[210px] whitespace-pre">
          {displayedText}
          {!reducedMotion && (
            <span
              className="ambient-caret ml-0.5 inline-block h-[13px] w-[6px] translate-y-[2px]"
              style={{ backgroundColor: "var(--ambient-trace-warm)" }}
            />
          )}
        </pre>
      </div>
    </div>
  );
});

/**
 * Isolated, non-destructive ambient architectural background layer.
 * Composed of three subtle layers (3%–8% opacity budget):
 * 1. Sweeping organic Bezier contour curves, occasional light-trace pulses, nodes & dot grids.
 * 2. Minimalist live-typing hero code & gently floating peripheral monospace snippets.
 * 3. Ultra-low-contrast architectural watermarks & slow-breathing matte radial depth glows.
 */
export default function AmbientBackground() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll();

  // Subtle vertical scroll parallax (disabled when reduced motion is requested)
  const upperBandY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -68]
  );
  const midBandY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [18, -96]
  );
  const lowerBandY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [36, -54]
  );

  // Subtle zero-re-render desktop mouse parallax
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothMouseX = useSpring(rawMouseX, {
    stiffness: 32,
    damping: 26,
    mass: 1.2,
  });
  const smoothMouseY = useSpring(rawMouseY, {
    stiffness: 32,
    damping: 26,
    mass: 1.2,
  });

  const contourParallaxX = useTransform(smoothMouseX, [-1, 1], [-10, 10]);
  const contourParallaxY = useTransform(smoothMouseY, [-1, 1], [-7, 7]);
  const snippetParallaxX = useTransform(smoothMouseX, [-1, 1], [12, -12]);
  const snippetParallaxY = useTransform(smoothMouseY, [-1, 1], [8, -8]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    if (typeof window === "undefined") return;

    const finePointer = window.matchMedia("(pointer: fine) and (min-width: 768px)");
    if (!finePointer.matches) return;

    const handlePointerMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      rawMouseX.set(nx);
      rawMouseY.set(ny);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [prefersReducedMotion, rawMouseX, rawMouseY]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* ─── Layer 3A: Soft Matte Radial Depth Glows (Desaturated, 5%–7% opacity) ─── */}
      <div
        className="ambient-glow-1 absolute -top-[18vh] left-[12%] h-[460px] w-[560px] rounded-full blur-[145px]"
        style={{ background: "var(--ambient-glow-primary)" }}
      />
      <div
        className="ambient-glow-2 absolute top-[38vh] -right-[10%] hidden h-[520px] w-[520px] rounded-full blur-[160px] md:block"
        style={{ background: "var(--ambient-glow-slate)" }}
      />
      <div
        className="ambient-glow-1 absolute -bottom-[16vh] left-[28%] h-[420px] w-[620px] rounded-full blur-[150px]"
        style={{
          background: "var(--ambient-glow-neutral)",
          animationDelay: "-14s",
        }}
      />

      {/* ─── Layer 1: Sweeping Organic Topographical Contour Lines & Micro-Accents ─── */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { x: contourParallaxX, y: contourParallaxY }
        }
        className="absolute inset-0"
      >
        {/* Upper sweeping Bezier contour ribbon */}
        <motion.svg
          style={{ y: upperBandY }}
          viewBox="0 0 1600 540"
          fill="none"
          preserveAspectRatio="none"
          className="absolute -top-6 left-1/2 h-[54vh] min-h-[380px] w-[114vw] min-w-[1100px] -translate-x-1/2"
        >
          <defs>
            <linearGradient id="ambientTraceA" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--ambient-trace)" stopOpacity="0" />
              <stop offset="50%" stopColor="var(--ambient-trace)" stopOpacity="1" />
              <stop offset="100%" stopColor="var(--ambient-trace)" stopOpacity="0" />
            </linearGradient>
          </defs>

          <g className="ambient-drift-1">
            <path
              d="M -80 300 C 210 130, 470 435, 790 245 C 1070 80, 1310 305, 1680 148"
              stroke="var(--ambient-contour)"
              strokeWidth="1"
            />
            <path
              d="M -80 332 C 228 164, 486 465, 806 276 C 1086 112, 1326 336, 1680 180"
              stroke="var(--ambient-contour-muted)"
              strokeWidth="0.9"
            />
            <path
              d="M -80 300 C 210 130, 470 435, 790 245 C 1070 80, 1310 305, 1680 148"
              stroke="url(#ambientTraceA)"
              strokeWidth="1.25"
              strokeLinecap="round"
              className="ambient-trace-1"
            />
            {/* Etched 2px architectural nodes */}
            <circle cx="790" cy="245" r="2" fill="var(--ambient-node)" />
            <circle cx="1295" cy="222" r="1.8" fill="var(--ambient-node)" />
          </g>
        </motion.svg>

        {/* Mid-canvas opposing topographical contour (hidden on compact phones to keep mobile minimal) */}
        <motion.svg
          style={{ y: midBandY }}
          viewBox="0 0 1600 540"
          fill="none"
          preserveAspectRatio="none"
          className="absolute top-[33vh] left-1/2 hidden h-[54vh] min-h-[380px] w-[114vw] min-w-[1100px] -translate-x-1/2 md:block"
        >
          <defs>
            <linearGradient id="ambientTraceB" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="var(--ambient-trace-warm)" stopOpacity="0" />
              <stop offset="50%" stopColor="var(--ambient-trace-warm)" stopOpacity="1" />
              <stop offset="100%" stopColor="var(--ambient-trace-warm)" stopOpacity="0" />
            </linearGradient>
          </defs>

          <g className="ambient-drift-2">
            <path
              d="M -80 145 C 260 345, 570 72, 895 278 C 1180 458, 1390 198, 1680 315"
              stroke="var(--ambient-contour)"
              strokeWidth="1"
            />
            <path
              d="M -80 176 C 276 374, 586 102, 910 308 C 1196 486, 1406 228, 1680 344"
              stroke="var(--ambient-contour-muted)"
              strokeWidth="0.9"
              strokeDasharray="2 7"
            />
            <path
              d="M -80 145 C 260 345, 570 72, 895 278 C 1180 458, 1390 198, 1680 315"
              stroke="url(#ambientTraceB)"
              strokeWidth="1.2"
              strokeLinecap="round"
              className="ambient-trace-2"
            />
            <circle cx="895" cy="278" r="2" fill="var(--ambient-node)" />
          </g>
        </motion.svg>

        {/* Lower sweeping architectural ribbon */}
        <motion.svg
          style={{ y: lowerBandY }}
          viewBox="0 0 1600 460"
          fill="none"
          preserveAspectRatio="none"
          className="absolute -bottom-8 left-1/2 h-[46vh] min-h-[320px] w-[114vw] min-w-[1100px] -translate-x-1/2"
        >
          <defs>
            <linearGradient id="ambientTraceC" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="var(--ambient-trace)" stopOpacity="0" />
              <stop offset="50%" stopColor="var(--ambient-trace)" stopOpacity="1" />
              <stop offset="100%" stopColor="var(--ambient-trace)" stopOpacity="0" />
            </linearGradient>
          </defs>

          <g className="ambient-drift-3">
            <path
              d="M -60 335 C 270 150, 540 385, 875 215 C 1165 70, 1370 325, 1660 195"
              stroke="var(--ambient-contour)"
              strokeWidth="1"
            />
            <path
              d="M -60 364 C 285 180, 555 415, 890 245 C 1180 100, 1385 354, 1660 224"
              stroke="var(--ambient-contour-muted)"
              strokeWidth="0.9"
            />
            <path
              d="M -60 335 C 270 150, 540 385, 875 215 C 1165 70, 1370 325, 1660 195"
              stroke="url(#ambientTraceC)"
              strokeWidth="1.2"
              strokeLinecap="round"
              className="ambient-trace-3"
            />
          </g>
        </motion.svg>

        {/* Sparse Geometric Micro-Accents: Dotted Grid Clusters & Registration Crosshairs */}
        <div className="dot-matrix absolute top-[24vh] left-[3.5%] hidden h-28 w-28 opacity-25 xl:block" />
        <div className="dot-matrix absolute right-[4%] bottom-[17vh] hidden h-24 w-24 opacity-20 xl:block" />

        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          className="absolute top-[18vh] left-[10.5%] hidden opacity-35 lg:block"
        >
          <path d="M6 0.5V11.5M0.5 6H11.5" stroke="var(--ambient-node)" strokeWidth="1" />
        </svg>
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          className="absolute top-[52vh] right-[8.5%] hidden opacity-30 lg:block"
        >
          <path d="M6 0.5V11.5M0.5 6H11.5" stroke="var(--ambient-node)" strokeWidth="1" />
        </svg>
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          className="absolute bottom-[22vh] left-[11%] hidden opacity-30 lg:block"
        >
          <path d="M6 0.5V11.5M0.5 6H11.5" stroke="var(--ambient-node)" strokeWidth="1" />
        </svg>
      </motion.div>

      {/* ─── Layer 2: Subtle Live-Typed & Floating Programming Snippets (Hidden < 768px) ─── */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { x: snippetParallaxX, y: snippetParallaxY }
        }
        className="absolute inset-0"
      >
        <LiveTypedHeroSnippet reducedMotion={prefersReducedMotion} />

        {MARGIN_SNIPPETS.map((snippet, sIdx) => (
          <div
            key={snippet.id}
            className={`${snippet.floatClass} absolute font-mono text-[11px] leading-[1.75] tracking-[-0.01em] ${snippet.positionClass}`}
            style={{
              color: "var(--ambient-code-muted)",
              animationDelay: `${-sIdx * 6}s`,
              maskImage: snippet.mask,
              WebkitMaskImage: snippet.mask,
            }}
          >
            <div className="flex flex-col">
              {snippet.lines.map((line, lIdx) => (
                <span
                  key={line}
                  className="ambient-line-fade whitespace-pre"
                  style={{ animationDelay: `${lIdx * 1.4 + sIdx * 2.5}s` }}
                >
                  {line}
                </span>
              ))}
            </div>
          </div>
        ))}

        {/* ─── Layer 3B: Ultra-Low-Contrast Architectural Typographic Watermarks ─── */}
        <div
          className="absolute top-[13vh] left-[2.2%] hidden font-mono text-[10px] tracking-[0.26em] uppercase xl:block"
          style={{ color: "var(--ambient-watermark)" }}
        >
          23.8103° N · 90.4125° E // DHAKA
        </div>

        <div
          className="absolute top-[48vh] right-[1.4%] hidden origin-center rotate-90 font-mono text-[10px] tracking-[0.28em] uppercase xl:block"
          style={{ color: "var(--ambient-watermark)" }}
        >
          ARCH.SPEC // REV 03.0
        </div>

        <div
          className="absolute right-[3%] bottom-[8.5vh] hidden text-right font-display text-[11px] font-bold tracking-[0.34em] uppercase xl:block"
          style={{ color: "var(--ambient-watermark)" }}
        >
          DISTRIBUTED // ASYNC.IO
        </div>
      </motion.div>
    </div>
  );
}
