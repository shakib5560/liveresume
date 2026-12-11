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
import { SITE_CONFIG } from "@/data/site";

const IMPACT_BENTO = [
  {
    value: "79%",
    label: "p95 API Latency Cut",
    sub: "850ms → 180ms across 8+ services",
    icon: Gauge,
  },
  {
    value: "200K+",
    label: "Daily Requests",
    sub: "Production FastAPI & NestJS APIs",
    icon: Activity,
  },
  {
    value: "10K+",
    label: "Monthly Users",
    sub: "Rinors & 2,500+ DAUs ToyGalaxy",
    icon: Users,
  },
  {
    value: "v3.0.0",
    label: "NestAPI on PyPI",
    sub: "Open-source Python framework",
    icon: Package,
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
    { label: "GitHub", href: SITE_CONFIG.github },
    { label: "LinkedIn", href: SITE_CONFIG.linkedin },
    {
      label: `HackerRank (${SITE_CONFIG.hackerrankHandle})`,
      href: SITE_CONFIG.hackerrank,
      icon: <Code2 size={13} className="text-accent" />,
    },
    {
      label: "WhatsApp",
      href: SITE_CONFIG.whatsappUrl,
      icon: <MessageCircle size={13} className="text-emerald" />,
    },
    {
      label: "Resume PDF",
      href: SITE_CONFIG.resumeUrl,
      icon: <FileText size={13} className="text-ink-muted" />,
    },
  ];

  return (
    <>
      <section id="contact" className="relative scroll-mt-24 overflow-hidden">
        <div className="mx-auto max-w-[1160px] px-5 pt-14 pb-20 sm:px-8 md:pt-20 md:pb-28">
          {/* ─── 4-Column Bento Metrics Strip (Mirrors Reference Community Strip) ─── */}
          <div className="mx-auto max-w-2xl text-center">
            <p className="font-mono text-[11px] font-semibold tracking-[0.2em] text-accent uppercase">
              Engineering Snapshot
            </p>
            <h2 className="mt-2.5 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Verified Scale &amp;{" "}
              <span className="text-accent">Developer Presence</span>
            </h2>
          </div>

          <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {IMPACT_BENTO.map((tile) => {
              const Icon = tile.icon;
              return (
                <div
                  key={tile.label}
                  className="obsidian-card group relative overflow-hidden rounded-2xl p-6 transition-colors hover:border-line-hover"
                >
                  <div className="relative z-10">
                    <div className="font-display text-3xl font-extrabold tracking-tight text-ink tabular-nums sm:text-4xl">
                      {tile.value}
                    </div>
                    <div className="mt-1.5 text-sm font-semibold text-ink">
                      {tile.label}
                    </div>
                    <p className="mt-1 font-mono text-[11px] leading-relaxed text-ink-muted">
                      {tile.sub}
                    </p>
                  </div>

                  {/* Faint Oversized Watermark Icon in Bottom-Right */}
                  <Icon
                    aria-hidden="true"
                    size={72}
                    strokeWidth={1.2}
                    className="pointer-events-none absolute -right-3 -bottom-3 text-ink-muted/[0.08] transition-transform duration-300 group-hover:scale-105 group-hover:text-accent/15"
                  />
                </div>
              );
            })}
          </div>

          {/* Centered Profile Link Strip */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
            {profileLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-[2px] border border-line bg-surface px-4 py-2 text-xs font-medium text-ink-secondary transition-colors hover:border-accent/50 hover:text-ink"
              >
                {link.icon}
                <span>{link.label}</span>
                <ArrowUpRight size={13} className="text-ink-muted" />
              </a>
            ))}
          </div>

          {/* ─── Monumental Centered Closing CTA (Mirrors Reference Bottom CTA) ─── */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-24 max-w-3xl text-center md:mt-28"
          >
            <h2 className="font-display text-4xl leading-[1.06] font-extrabold tracking-[-0.03em] text-ink sm:text-5xl md:text-6xl">
              <span className="block">One engineer.</span>
              <span className="mt-1 block bg-gradient-to-b from-ink/85 to-ink-muted/60 bg-clip-text text-transparent">
                Your next scalable backend.
              </span>
            </h2>

            <p className="mx-auto mt-5 flex max-w-xl items-center justify-center gap-2 text-sm text-ink-secondary sm:text-[15px]">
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
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-[2px] bg-accent px-7 py-3 text-sm font-bold text-accent-fg shadow-[0_0_32px_rgba(250,204,21,0.25)] transition-all hover:bg-accent-hover"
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
                className="inline-flex min-h-[48px] items-center gap-2 rounded-[2px] border border-line bg-surface px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-line-hover hover:bg-surface-elevated"
              >
                <Mail size={15} className="text-ink-muted" />
                <span>Send Email</span>
              </a>
            </div>

            <p className="mx-auto mt-7 max-w-lg text-xs leading-relaxed text-ink-muted">
              {SITE_CONFIG.referencesNote}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Ultra-Minimal Footer */}
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1160px] flex-col items-center justify-between gap-4 px-5 py-8 text-xs text-ink-muted sm:flex-row sm:px-8">
          <div className="flex items-center gap-3">
            <span className="flex h-7 w-7 items-center justify-center rounded-[2px] border border-accent/40 bg-accent-soft font-display text-[11px] font-extrabold text-ink">
              S<span className="text-accent">S</span>
            </span>
            <span className="font-mono">
              © 2026 {SITE_CONFIG.name} · Dhaka, Bangladesh
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px]">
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
      </footer>
    </>
  );
}
