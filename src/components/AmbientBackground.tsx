"use client";

import React, { memo, useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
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
    positionClass: "top-[40vh] left-[1.6%] hidden max-w-[270px] xl:block",
    floatClass: "ambient-float-1",
    mask: "radial-gradient(ellipse 92% 88% at 32% 50%, black 38%, transparent 100%)",
    lines: [
      "async def ingest_plc(frame: bytes):",
      "    metric = decode_modbus(frame)",
      "    await timescale.copy_chunk(metric)",
      "    await redis.publish('hud:60fps', metric)",
    ],
  },
  {
    id: "ai-orchestrator",
    positionClass: "top-[61vh] right-[1.8%] hidden max-w-[280px] xl:block",
    floatClass: "ambient-float-2",
    mask: "radial-gradient(ellipse 92% 88% at 68% 50%, black 38%, transparent 100%)",
    lines: [
      "pipeline = AgentGraph(strict_ast=True)",
      "pipeline.mount(SqlGlotGuard(read_only=True))",
      "pipeline.bind(pgvector_index='hnsw_1536')",
      "# latency_p95: 178ms | error_rate: 0.00%",
    ],
  },
  {
    id: "runtime-stream",
    positionClass: "bottom-[7.5vh] left-[2.2%] hidden max-w-[300px] lg:block",
    floatClass: "ambient-float-1",
    mask: "radial-gradient(ellipse 92% 88% at 36% 55%, black 38%, transparent 100%)",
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
      const delay =
        nextChar === "\n" ? 210 : nextChar === ":" || nextChar === ")" ? 115 : 58;
      timer = setTimeout(() => {
        setCharCount((prev) => prev + 1);
      }, delay);
    } else {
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
      className="ambient-float-1 absolute top-[9vh] right-[2.5%] hidden w-[360px] -rotate-[3.5deg] font-mono text-[11.5px] font-medium leading-[1.78] tracking-[-0.01em] md:block lg:right-[4%] lg:w-[410px]"
      style={{
        color: "var(--ambient-code)",
        maskImage:
          "radial-gradient(ellipse 86% 84% at 54% 46%, black 42%, transparent 100%)",
        WebkitMaskImage:
          "radial-gradient(ellipse 86% 84% at 54% 46%, black 42%, transparent 100%)",
      }}
    >
      <div
        className="transition-opacity duration-1000 ease-in-out"
        style={{ opacity: isFadingOut ? 0.16 : 1 }}
      >
        <pre className="min-h-[210px] whitespace-pre">
          {displayedText}
          {!reducedMotion && (
            <span
              className="ambient-caret ml-0.5 inline-block h-[13px] w-[6px] translate-y-[2px]"
              style={{ backgroundColor: "var(--ambient-caret)" }}
            />
          )}
        </pre>
      </div>
    </div>
  );
});

/**
 * Sunlit sky background image paired with subtle, gently legible live-typing
 * and floating code snippets (zero background contour lines).
 */
export default function AmbientBackground() {
  const prefersReducedMotion = Boolean(useReducedMotion());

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
      {/* Layer 0: Uploaded sunlit white & light sky-blue backdrop image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/sky-bg.webp')" }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(255, 255, 255, 0.18) 0%, rgba(244, 249, 255, 0.32) 48%, rgba(235, 245, 255, 0.4) 100%)",
        }}
      />

      {/* Layer 1: Gently visible live-typed & floating coding snippets */}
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
            className={`${snippet.floatClass} absolute font-mono text-[11px] font-medium leading-[1.75] tracking-[-0.01em] ${snippet.positionClass}`}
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

        {/* Subtle architectural coordinate watermarks */}
        <div
          className="absolute top-[13vh] left-[2.2%] hidden font-mono text-[10px] font-medium tracking-[0.26em] uppercase xl:block"
          style={{ color: "var(--ambient-watermark)" }}
        >
          23.8103° N · 90.4125° E // DHAKA
        </div>

        <div
          className="absolute top-[48vh] right-[1.4%] hidden origin-center rotate-90 font-mono text-[10px] font-medium tracking-[0.28em] uppercase xl:block"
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
