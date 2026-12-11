"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Command, Menu, Sparkles, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import TransitionLink from "@/components/TransitionLink";
import { useTransitionNavigation } from "@/components/TransitionProvider";
import { SITE_CONFIG } from "@/data/site";

const NAV_LINKS = [
  { label: "Experience", href: "/#experience" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "Work", href: "/#work" },
  { label: "Credentials", href: "/#credentials" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showBanner, setShowBanner] = useState(true);
  const { openCommandPalette } = useTransitionNavigation();

  return (
    <div className="sticky top-0 z-40">
      {/* Slim Top Announcement Bar */}
      {showBanner && (
        <div className="border-b border-line bg-surface/95 px-4 py-2 text-center backdrop-blur-md">
          <div className="mx-auto flex max-w-[1160px] items-center justify-center gap-2 text-[11.5px] sm:text-xs">
            <Sparkles size={13} className="shrink-0 text-accent" />
            <span className="truncate text-ink-secondary">
              <strong className="font-semibold text-accent">
                NestAPI v3.0.0
              </strong>{" "}
              is now live on PyPI — AOT O(1) DI, Pure-ASGI &amp; Prisma Suite.
            </span>
            <a
              href="https://pypi.org/project/nestapi-framework/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-0.5 font-medium text-ink underline decoration-accent/60 underline-offset-4 transition-colors hover:text-accent"
            >
              <span>Release Notes</span>
              <ArrowUpRight size={12} />
            </a>
            <button
              type="button"
              onClick={() => setShowBanner(false)}
              aria-label="Dismiss announcement"
              className="ml-2 flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[2px] text-ink-muted transition-colors hover:bg-surface-elevated hover:text-ink"
            >
              <X size={12} />
            </button>
          </div>
        </div>
      )}

      {/* Main Obsidian Translucent Navbar */}
      <header className="border-b border-line bg-canvas/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-4 px-5 sm:px-8">
          {/* Brand Anchor */}
          <TransitionLink
            href="/"
            className="flex shrink-0 items-center gap-2.5 rounded-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-[2px] border border-accent/40 bg-accent-soft font-display text-xs font-extrabold tracking-tight text-ink">
              S<span className="text-accent">S</span>
            </span>
            <span className="hidden font-display text-sm font-bold tracking-tight text-ink sm:inline">
              {SITE_CONFIG.name}
            </span>
          </TransitionLink>

          {/* Centered Desktop Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[13.5px] font-medium text-ink-secondary transition-colors hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Action Controls */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Open quick navigation menu"
              className="hidden h-9 cursor-pointer items-center gap-1.5 rounded-[2px] border border-line bg-surface px-3.5 font-mono text-[11px] text-ink-secondary transition-colors hover:border-line-hover hover:bg-surface-elevated hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:inline-flex"
            >
              <Command size={12} />
              <span>K</span>
            </button>

            <a
              href={SITE_CONFIG.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 items-center gap-1.5 rounded-[2px] border border-line bg-surface px-4 text-xs font-semibold text-ink transition-all hover:border-accent/60 hover:bg-surface-elevated hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>Resume</span>
              <ArrowUpRight size={13} />
            </a>

            <ThemeToggle />

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-[2px] border border-line bg-surface text-ink-secondary transition-colors hover:border-line-hover hover:text-ink md:hidden"
            >
              {mobileOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden border-t border-line bg-surface md:hidden"
            >
              <div className="mx-auto flex max-w-[1160px] flex-col gap-1 px-5 py-4">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center justify-between rounded-[2px] px-3.5 text-sm font-medium text-ink-secondary transition-colors hover:bg-surface-elevated hover:text-ink"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight size={14} className="text-ink-muted" />
                  </a>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openCommandPalette();
                  }}
                  className="mt-1.5 flex min-h-[44px] cursor-pointer items-center justify-between rounded-[2px] border border-line bg-canvas px-4 font-mono text-xs text-ink-secondary"
                >
                  <span>Quick Search / Jump</span>
                  <span>⌘K</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </div>
  );
}
