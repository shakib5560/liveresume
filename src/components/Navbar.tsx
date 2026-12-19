"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Command, Menu, Sparkles, X } from "lucide-react";
import TransitionLink from "@/components/TransitionLink";
import { useTransitionNavigation } from "@/components/TransitionProvider";
import { SITE_CONFIG } from "@/data/site";

const NAV_LINKS = [
  { id: "experience", label: "Experience", href: "/#experience" },
  { id: "capabilities", label: "Capabilities", href: "/#capabilities" },
  { id: "work", label: "Work", href: "/#work" },
  { id: "credentials", label: "About", href: "/#credentials" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showBanner, setShowBanner] = useState(true);
  const [activeId, setActiveId] = useState<string>("top");
  const { openCommandPalette } = useTransitionNavigation();

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-32% 0px -54% 0px", threshold: [0.1, 0.35] }
    );

    sections.forEach((sec) => observer.observe(sec));

    const handleScrollTop = () => {
      if (window.scrollY < 180) setActiveId("top");
    };
    window.addEventListener("scroll", handleScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleScrollTop);
    };
  }, []);

  return (
    <div className="sticky top-0 z-40">
      {/* Ultra-Slim Dismissible Release Micro-Bar */}
      {showBanner && (
        <div className="border-b border-line bg-white/75 px-4 py-1.5 text-center backdrop-blur-md">
          <div className="mx-auto flex max-w-[1160px] items-center justify-center gap-2 text-[11px] sm:text-[11.5px]">
            <Sparkles size={12} className="shrink-0 text-accent" />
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
              className="group inline-flex shrink-0 items-center gap-0.5 font-mono text-[10.5px] font-medium text-ink underline decoration-accent/55 underline-offset-4 transition-colors hover:text-accent"
            >
              <span>Release Notes</span>
              <ArrowUpRight
                size={11}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            <button
              type="button"
              onClick={() => setShowBanner(false)}
              aria-label="Dismiss announcement"
              className="ml-1.5 flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-surface-elevated hover:text-ink"
            >
              <X size={11} />
            </button>
          </div>
        </div>
      )}

      {/* Main Porcelain Sky-Glass Navbar */}
      <header className="border-b border-line bg-white/78 shadow-[0_4px_20px_-8px_rgba(15,62,130,0.1)] backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1160px] items-center justify-between gap-4 px-5 sm:px-8">
          {/* Left Group: Brand Anchor + Vertical Hairline Divider + Primary Nav */}
          <div className="flex items-center gap-5 md:gap-6">
            <TransitionLink
              href="/"
              className="group flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/35 bg-accent-soft font-display text-xs font-extrabold tracking-tight text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_2px_6px_rgba(0,102,204,0.12)] transition-transform duration-200 group-hover:-translate-y-0.5">
                S<span className="text-accent">S</span>
              </span>
              <span className="hidden font-display text-sm font-bold tracking-tight text-ink sm:inline">
                {SITE_CONFIG.name}
              </span>
            </TransitionLink>

            <span
              aria-hidden="true"
              className="hidden h-5 w-px bg-line md:block"
            />

            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-1 md:flex"
            >
              <TransitionLink
                href="/"
                className={`relative px-3 py-2 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                  activeId === "top"
                    ? "text-accent"
                    : "text-ink-secondary hover:text-ink"
                }`}
              >
                <span>Home</span>
                {activeId === "top" && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-2 -bottom-[14px] h-[2px] rounded-full bg-gradient-to-r from-transparent via-accent to-transparent"
                  />
                )}
              </TransitionLink>

              {NAV_LINKS.map((link) => {
                const isActive = activeId === link.id;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`group relative px-3 py-2 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent ${
                      isActive
                        ? "text-accent"
                        : "text-ink-secondary hover:text-ink"
                    }`}
                  >
                    <span>{link.label}</span>
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-2 -bottom-[14px] h-[2px] rounded-full bg-gradient-to-r from-transparent via-accent to-transparent transition-opacity duration-200 ${
                        isActive
                          ? "opacity-100"
                          : "opacity-0 group-hover:opacity-55"
                      }`}
                    />
                  </a>
                );
              })}
            </nav>
          </div>

          {/* Right Action Controls */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Open quick navigation menu"
              className="btn-chip-3d hidden h-9 cursor-pointer items-center gap-1.5 rounded-lg px-3 font-mono text-[11px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:inline-flex"
            >
              <Command size={12} />
              <span>K</span>
            </button>

            <a
              href={SITE_CONFIG.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-chip-3d group inline-flex h-9 items-center gap-1.5 rounded-lg px-4 text-xs font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>Resume</span>
              <ArrowUpRight
                size={13}
                className="text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
              />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              aria-expanded={mobileOpen}
              className="btn-chip-3d flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg md:hidden"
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
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-line bg-white/95 backdrop-blur-xl md:hidden"
            >
              <div className="mx-auto flex max-w-[1160px] flex-col gap-1 px-5 py-4">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center justify-between rounded-lg px-3.5 text-sm font-medium text-ink-secondary transition-colors hover:bg-surface-elevated hover:text-ink"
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
                  className="btn-chip-3d mt-1.5 flex min-h-[44px] cursor-pointer items-center justify-between rounded-lg px-4 font-mono text-xs font-medium"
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
