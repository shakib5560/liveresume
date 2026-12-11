"use client";

import React from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/**
 * Minimalistic, code-animated architectural background art.
 * Inspired by sweeping organic contour ribbons, ghosted monospace code masks,
 * asymmetric dot-matrix clusters, and traveling async signal pulses.
 */
export default function BackgroundArt() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();

  // Gentle vertical parallax bands (disabled under reduced-motion)
  const upperBandY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [0, -70]
  );
  const midBandY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [20, -110]
  );
  const lowerBandY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReducedMotion ? [0, 0] : [40, -60]
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* ─── Layer 1: Sweeping Organic Contour Ribbons & Kinetic Signal Pulses ─── */}
      <motion.svg
        style={{ y: upperBandY }}
        viewBox="0 0 1600 520"
        fill="none"
        preserveAspectRatio="none"
        className="absolute -top-6 left-1/2 h-[54vh] min-h-[380px] w-[112vw] min-w-[1200px] -translate-x-1/2"
      >
        <defs>
          <linearGradient id="goldPulseA" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
            <stop offset="45%" stopColor="var(--accent)" stopOpacity="0.65" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Primary sweeping upper wave */}
        <path
          d="M -60 285 C 180 120, 420 420, 740 240 C 1020 82, 1280 295, 1660 155"
          stroke="var(--art-stroke)"
          strokeWidth="1.1"
        />
        {/* Parallel dashed echo contour */}
        <path
          d="M -60 315 C 195 155, 435 450, 755 270 C 1035 112, 1295 325, 1660 185"
          stroke="var(--art-stroke-muted)"
          strokeWidth="1"
          strokeDasharray="3 8"
        />
        {/* Animated golden data pulse gliding along upper wave */}
        <path
          d="M -60 285 C 180 120, 420 420, 740 240 C 1020 82, 1280 295, 1660 155"
          stroke="url(#goldPulseA)"
          strokeWidth="1.6"
          strokeLinecap="round"
          className="art-ribbon-pulse-1"
        />

        {/* Subtle intersection nodes */}
        <circle
          cx="740"
          cy="240"
          r="2.5"
          fill="var(--accent)"
          className="art-node-pulse"
        />
        <circle
          cx="1210"
          cy="210"
          r="2"
          fill="var(--art-dot)"
        />
      </motion.svg>

      {/* Mid-canvas opposing S-contour */}
      <motion.svg
        style={{ y: midBandY }}
        viewBox="0 0 1600 540"
        fill="none"
        preserveAspectRatio="none"
        className="absolute top-[34vh] left-1/2 h-[56vh] min-h-[400px] w-[112vw] min-w-[1200px] -translate-x-1/2"
      >
        <defs>
          <linearGradient id="goldPulseB" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
            <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.48" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M -80 140 C 260 340, 560 70, 880 280 C 1160 465, 1380 200, 1680 310"
          stroke="var(--art-stroke)"
          strokeWidth="1.05"
        />
        <path
          d="M -80 172 C 275 368, 575 100, 895 310 C 1175 492, 1395 230, 1680 340"
          stroke="var(--art-stroke-muted)"
          strokeWidth="0.95"
          strokeDasharray="2 7"
        />
        <path
          d="M -80 140 C 260 340, 560 70, 880 280 C 1160 465, 1380 200, 1680 310"
          stroke="url(#goldPulseB)"
          strokeWidth="1.45"
          strokeLinecap="round"
          className="art-ribbon-pulse-2"
        />

        <circle
          cx="880"
          cy="280"
          r="2.2"
          fill="var(--accent)"
          className="art-node-pulse"
          style={{ animationDelay: "1.6s" }}
        />
      </motion.svg>

      {/* Lower sweeping architectural wave */}
      <motion.svg
        style={{ y: lowerBandY }}
        viewBox="0 0 1600 460"
        fill="none"
        preserveAspectRatio="none"
        className="absolute -bottom-10 left-1/2 h-[48vh] min-h-[340px] w-[112vw] min-w-[1200px] -translate-x-1/2"
      >
        <defs>
          <linearGradient id="goldPulseC" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
            <stop offset="50%" stopColor="var(--accent)" stopOpacity="0.52" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M -60 340 C 260 150, 520 390, 860 220 C 1150 75, 1360 330, 1660 205"
          stroke="var(--art-stroke)"
          strokeWidth="1.05"
        />
        <path
          d="M -60 370 C 275 180, 535 420, 875 250 C 1165 105, 1375 360, 1660 235"
          stroke="var(--art-stroke-muted)"
          strokeWidth="0.9"
          strokeDasharray="4 9"
        />
        <path
          d="M -60 340 C 260 150, 520 390, 860 220 C 1150 75, 1360 330, 1660 205"
          stroke="url(#goldPulseC)"
          strokeWidth="1.5"
          strokeLinecap="round"
          className="art-ribbon-pulse-3"
        />
      </motion.svg>

      {/* ─── Layer 2: Ghosted Masked Monospace Code Fragments (Hero Top-Right & Lower-Left) ─── */}
      <div
        className="art-float-code absolute top-24 right-[3%] hidden max-w-[340px] font-mono text-[10.5px] leading-[1.7] tracking-tight lg:block"
        style={{
          color: "var(--art-code)",
          maskImage:
            "radial-gradient(ellipse 80% 75% at 65% 45%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 75% at 65% 45%, black 35%, transparent 100%)",
        }}
      >
        <pre className="whitespace-pre">{`@Controller("/v3/telemetry")
class PipelineGateway:
    def __init__(self, di: AOTGraph):
        self.bus = di.resolve(O1_BUS)

    @Get("/stream", p95_budget_ms=180)
    async def dispatch(self, frame: IoTFrame):
        return await self.bus.publish(frame)`}<span className="art-cursor">_</span></pre>
      </div>

      <div
        className="art-float-code absolute bottom-20 left-[2.5%] hidden max-w-[310px] font-mono text-[10px] leading-[1.7] tracking-tight xl:block"
        style={{
          color: "var(--art-code)",
          animationDelay: "-7s",
          maskImage:
            "radial-gradient(ellipse 85% 80% at 35% 55%, black 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 80% at 35% 55%, black 30%, transparent 100%)",
        }}
      >
        <pre className="whitespace-pre">{`[ASGI] worker_pool=8  throughput=200k/day
[IOT]  plc.gateway -> frame_ack 24ms
[AI]   multi_agent.graph nodes=active`}</pre>
      </div>

      {/* ─── Layer 3: Asymmetric Architectural Dot-Matrix Clusters & Crosshairs ─── */}
      <div className="dot-matrix absolute top-[22vh] left-[4%] hidden h-28 w-28 opacity-25 xl:block" />
      <div className="dot-matrix absolute right-[5%] bottom-[16vh] hidden h-24 w-24 opacity-20 xl:block" />

      {/* Minimalist + Registration Crosshairs */}
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        className="absolute top-[18vh] left-[12%] hidden opacity-25 lg:block"
      >
        <path d="M7 1V13M1 7H13" stroke="var(--accent)" strokeWidth="1" />
      </svg>
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        className="absolute top-[56vh] right-[9%] hidden opacity-20 lg:block"
      >
        <path d="M7 1V13M1 7H13" stroke="var(--art-dot)" strokeWidth="1" />
      </svg>
      <svg
        width="12"
        height="12"
        viewBox="0 0 12 12"
        fill="none"
        className="absolute bottom-[24vh] left-[14%] hidden opacity-20 lg:block"
      >
        <path d="M6 1V11M1 6H11" stroke="var(--accent)" strokeWidth="1" />
      </svg>
    </div>
  );
}
