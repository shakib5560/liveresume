"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  FileText,
  Gauge,
  Mail,
  MapPin,
  MessageCircle,
  Package,
  Users,
} from "lucide-react";
import { EditorialNote } from "@/components/SignatureMark";
import { SITE_CONFIG } from "@/data/site";

const IMPACT_BENTO = [
  {
    value: "79%",
    label: "p95 API Latency Cut",
    sub: "850ms → 180ms across 8+ production microservices with composite indexing and Redis caching.",
    icon: Gauge,
    featured: true,
  },
  {
    value: "200K+",
    label: "Daily Requests",
    sub: "Production FastAPI & NestJS APIs",
    icon: Activity,
    featured: false,
  },
  {
    value: "10K+",
    label: "Monthly Users",
    sub: "Rinors & 2,500+ DAUs ToyGalaxy",
    icon: Users,
    featured: false,
  },
  {
    value: "v3.0.0",
    label: "NestAPI on PyPI",
    sub: "Open-source Python framework",
    icon: Package,
    featured: false,
  },
];

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(SITE_CONFIG.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const profileLinks = [
    { label: "GitHub", short: "GH", href: SITE_CONFIG.github },
    { label: "LinkedIn", short: "IN", href: SITE_CONFIG.linkedin },
    {
      label: `HackerRank (${SITE_CONFIG.hackerrankHandle})`,
      short: "HR",
      href: SITE_CONFIG.hackerrank,
      icon: <Code2 size={13} className="text-accent" />,
    },
    {
      label: "WhatsApp",
      short: "WA",
      href: SITE_CONFIG.whatsappUrl,
      icon: <MessageCircle size={13} className="text-emerald" />,
    },
    {
      label: "Resume PDF",
      short: "CV",
      href: SITE_CONFIG.resumeUrl,
      icon: <FileText size={13} className="text-ink-muted" />,
    },
  ];

  return (
    <>
      <section id="contact" className="relative scroll-mt-24 overflow-hidden">
        <div className="mx-auto max-w-[1160px] px-5 pt-14 pb-20 sm:px-8 md:pt-20 md:pb-28">
          {/* ─── Screenshot 6: Asymmetric 4-Tile Engineering Snapshot Bento Strip ─── */}
          <div className="relative mx-auto max-w-2xl text-center">
            <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-accent uppercase">
              Engineering Snapshot
            </p>
            <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Verified Scale &amp;{" "}
              <span className="text-accent">Developer Presence</span>
            </h2>
            <p className="mt-2.5 text-sm text-ink-secondary">
              Measurable backend reliability across open-source releases,
              industrial gateways, and high-traffic platforms.
            </p>

            <EditorialNote
              label="Connect directly"
              arrow="down-left"
              className="absolute -right-24 -bottom-5 hidden lg:inline-flex"
            />
          </div>

          <div className="relative mt-10">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-[1.55fr_1fr_1fr_1fr]">
              {IMPACT_BENTO.map((tile) => {
                const Icon = tile.icon;
                return (
                  <div
                    key={tile.label}
                    className="obsidian-card group relative min-h-[168px] overflow-hidden rounded-[2px] p-6 transition-colors hover:border-line-hover"
                  >
                    <div className="relative z-10">
                      <div className="font-display text-3xl font-extrabold tracking-tight text-ink tabular-nums sm:text-[2.2rem]">
                        {tile.value}
                      </div>
                      <div className="mt-1.5 text-sm font-semibold text-ink">
                        {tile.label}
                      </div>
                      <p className="mt-1.5 max-w-[30ch] font-mono text-[11px] leading-relaxed text-ink-muted">
                        {tile.sub}
                      </p>
                    </div>

                    {/* Screenshot 6 Style Subtle Telemetry Curve on Featured First Tile */}
                    {tile.featured && (
                      <svg
                        viewBox="0 0 180 64"
                        fill="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute right-0 bottom-0 h-16 w-40 opacity-35 transition-opacity duration-300 group-hover:opacity-60"
                      >
                        <path
                          d="M6 52 C 32 48, 42 18, 66 26 C 90 34, 108 14, 134 22 C 154 28, 166 12, 178 10"
                          stroke="var(--accent)"
                          strokeWidth="1.2"
                        />
                        <path
                          d="M6 58 C 36 50, 58 34, 92 40 C 122 45, 146 24, 178 26"
                          stroke="var(--text-muted)"
                          strokeOpacity="0.45"
                          strokeWidth="1"
                        />
                      </svg>
                    )}

                    {/* Faint Oversized Watermark Icon */}
                    <Icon
                      aria-hidden="true"
                      size={tile.featured ? 56 : 74}
                      strokeWidth={1.1}
                      className={`pointer-events-none absolute text-ink-muted/[0.08] transition-transform duration-300 group-hover:scale-105 group-hover:text-accent/15 ${
                        tile.featured
                          ? "top-3 right-3"
                          : "-right-3 -bottom-3"
                      }`}
                    />
                  </div>
                );
              })}
            </div>

            <div className="mt-3 hidden lg:block">
              <EditorialNote label="Verified production metrics" arrow="up-right" />
            </div>
          </div>

          {/* Centered Profile Link Strip (Sharp 2px Controls) */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            {profileLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="obsidian-card inline-flex min-h-[40px] items-center gap-1.5 rounded-[2px] px-4 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-accent/55 hover:text-ink"
              >
                {link.icon}
                <span>{link.label}</span>
                <ArrowUpRight size={13} className="text-ink-muted" />
              </a>
            ))}
          </div>

          {/* ─── Screenshot 7: Monumental Sans + Serif Closing CTA ─── */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto mt-24 max-w-3xl text-center md:mt-32"
          >
            {/* Subtle Warm Atmospheric Glow Directly Behind Closing Headline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 h-64 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.075] blur-[110px]"
            />

            <div className="relative z-10">
              <h2 className="leading-[1.03] text-ink">
                <span className="block font-display text-4xl font-extrabold tracking-[-0.035em] sm:text-5xl md:text-6xl">
                  One engineer.
                </span>
                <span className="mt-1.5 block font-serif text-4xl font-normal tracking-[-0.015em] text-ink/95 sm:text-5xl md:text-[3.85rem]">
                  Your next scalable backend.
                </span>
              </h2>

              <p className="mx-auto mt-6 flex max-w-xl items-center justify-center gap-2 text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
                <MapPin size={15} className="shrink-0 text-accent" />
                <span>
                  Based in {SITE_CONFIG.location} · Open to remote &amp; senior
                  backend, IoT, or AI systems roles.
                </span>
              </p>

              {/* Primary Action Controls */}
              <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-[2px] bg-accent px-7 py-3 text-sm font-bold text-accent-fg shadow-[0_0_32px_rgba(250,204,21,0.24)] transition-all hover:bg-accent-hover"
                >
                  {copied ? <Check size={16} /> : <Copy size={16} />}
                  <span>
                    {copied
                      ? "Copied Email Address"
                      : `Copy Email (${SITE_CONFIG.email})`}
                  </span>
                </button>

                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="obsidian-card inline-flex min-h-[48px] items-center gap-2 rounded-[2px] px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-line-hover hover:bg-surface-elevated"
                >
                  <Mail size={15} className="text-ink-muted" />
                  <span>Send Email</span>
                </a>
              </div>

              <p className="mx-auto mt-7 max-w-lg text-xs leading-relaxed text-ink-muted">
                {SITE_CONFIG.referencesNote}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Screenshot 7 Architectural Framed Footer */}
      <footer className="pb-8">
        <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
          <div className="obsidian-card rounded-[2px]">
            <div className="flex flex-col items-center justify-between gap-5 px-6 py-6 sm:flex-row">
              <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                <span className="flex h-8 w-8 items-center justify-center rounded-[2px] border border-accent/45 bg-accent-soft font-display text-xs font-extrabold text-ink">
                  S<span className="text-accent">S</span>
                </span>
                <span className="font-display text-sm font-bold text-ink">
                  {SITE_CONFIG.name}
                </span>
                <span className="font-mono text-xs text-ink-muted">/</span>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-mono text-xs text-ink-secondary transition-colors hover:text-accent"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>

              <div className="flex items-center gap-2">
                {profileLinks.slice(0, 4).map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    title={item.label}
                    className="flex h-9 w-9 items-center justify-center rounded-[2px] border border-line bg-canvas font-mono text-[11px] font-semibold text-ink-secondary transition-colors hover:border-accent/55 hover:text-accent"
                  >
                    {item.short}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center justify-between gap-2 border-t border-dashed border-line px-6 py-4 font-mono text-[11px] text-ink-muted sm:flex-row">
              <span>© 2026 {SITE_CONFIG.name} · Dhaka, Bangladesh</span>
              <div className="flex items-center gap-2">
                <span>Built with Next.js &amp; TypeScript</span>
                <span>·</span>
                <a
                  href={`tel:${SITE_CONFIG.phone.replace(/\s+/g, "")}`}
                  className="transition-colors hover:text-ink"
                >
                  {SITE_CONFIG.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
