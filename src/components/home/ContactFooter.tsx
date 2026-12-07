"use client";

import React, { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  FileText,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(SITE_CONFIG.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const links = [
    {
      label: "GitHub",
      href: SITE_CONFIG.github,
      external: true,
    },
    {
      label: "LinkedIn",
      href: SITE_CONFIG.linkedin,
      external: true,
    },
    {
      label: "WhatsApp",
      href: SITE_CONFIG.whatsappUrl,
      external: true,
      icon: <MessageCircle size={14} />,
    },
    {
      label: "Resume PDF",
      href: SITE_CONFIG.resumeUrl,
      external: true,
      icon: <FileText size={14} />,
    },
  ];

  return (
    <>
      <section id="contact" className="scroll-mt-16 border-b border-line">
        <div className="mx-auto max-w-[1120px] px-5 py-16 sm:px-8 md:py-24">
          <div className="rounded-3xl border border-line bg-surface p-7 sm:p-10 md:p-12">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">
                Contact
              </p>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-ink sm:text-4xl">
                Need a backend architect for high-throughput APIs, IoT, or AI
                systems?
              </h2>
              <p className="mt-3 flex items-center gap-2 text-sm text-ink-secondary">
                <MapPin size={15} className="shrink-0 text-ink-muted" />
                <span>
                  Based in {SITE_CONFIG.location} · Open to remote &amp; senior
                  engineering engagements.
                </span>
              </p>
            </div>

            {/* Primary Actions */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-fg transition-opacity hover:opacity-90"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span>
                  {copied
                    ? "Copied Email Address"
                    : `Copy Email (${SITE_CONFIG.email})`}
                </span>
              </button>

              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-line bg-canvas px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-line-hover hover:bg-surface-elevated"
              >
                <Mail size={15} className="text-ink-muted" />
                <span>Send Email</span>
              </a>

              {links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-line bg-canvas px-4 py-2.5 text-sm font-medium text-ink-secondary transition-colors hover:border-line-hover hover:text-ink"
                >
                  {link.icon}
                  <span>{link.label}</span>
                  <ArrowUpRight size={14} className="text-ink-muted" />
                </a>
              ))}
            </div>

            {/* Restrained Secondary Metadata Strip (HackerRank + References Availability) */}
            <div className="mt-8 flex flex-col justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
              <p className="text-xs leading-relaxed text-ink-muted">
                {SITE_CONFIG.referencesNote}
              </p>

              <a
                href={SITE_CONFIG.hackerrank}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-line bg-canvas px-3 py-1.5 font-mono text-xs text-ink-secondary transition-colors hover:border-accent hover:text-accent sm:self-auto"
              >
                <Code2 size={13} className="text-accent" />
                <span>HackerRank ({SITE_CONFIG.hackerrankHandle})</span>
                <ArrowUpRight size={12} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="mx-auto flex max-w-[1120px] flex-col items-start justify-between gap-3 px-5 py-8 text-xs text-ink-muted sm:flex-row sm:items-center sm:px-8">
        <span className="font-mono">© 2026 {SITE_CONFIG.name}</span>
        <span className="font-mono">
          Dhaka, Bangladesh · Built with Next.js &amp; TypeScript
        </span>
      </footer>
    </>
  );
}
