"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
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
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showBanner, setShowBanner] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("top");
  const { openCommandPalette } = useTransitionNavigation();

  useEffect(() => {
    let rafId = 0;

    const updateNavState = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      setIsScrolled(scrollY > 24);

      if (pathname !== "/") {
        setActiveId(pathname.startsWith("/projects") ? "work" : "");
        return;
      }

      const nearBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 48;
      if (nearBottom) {
        setActiveId("contact");
        return;
      }

      if (scrollY < 140) {
        setActiveId("top");
        return;
      }

      let current = "top";
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= 160) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    const handleScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(updateNavState);
    };

    updateNavState();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, [pathname]);

  const allItems = [
    { id: "top", label: "Home", href: "/", isRoute: true },
    ...NAV_LINKS.map((l) => ({ ...l, isRoute: false })),
  ];

  return (
    <>
      {/* Non-sticky release micro-bar (scrolls away cleanly) */}
      {showBanner && (
        <div className="border-b border-line bg-white/72 px-4 py-1.5 text-center backdrop-blur-md">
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

      {/* Floating Minimalist Frosted Porcelain Navbar */}
      <header className="sticky top-0 z-40 px-4 pt-3 sm:px-6">
        <div
          className={`nav-shell-3d mx-auto flex h-14 max-w-[1160px] items-center justify-between gap-4 rounded-2xl px-3.5 sm:px-4 ${
            isScrolled ? "is-scrolled" : ""
          }`}
        >
          {/* Left: Brand Avatar + Name */}
          <TransitionLink
            href="/"
            onClick={() => {
              setMobileOpen(false);
              if (pathname === "/") setActiveId("top");
            }}
            className="group flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-accent/25 bg-white/95 p-0.5 shadow-[inset_0_1.5px_3px_rgba(14,58,122,0.1)] transition-transform duration-200 group-hover:scale-[1.04]">
              <Image
                src="/shakibicon.png"
                alt={SITE_CONFIG.name}
                width={32}
                height={32}
                unoptimized
                className="h-full w-full object-contain object-bottom"
              />
            </span>
            <span className="hidden font-display text-sm font-bold tracking-tight text-ink sm:inline">
              {SITE_CONFIG.name}
            </span>
          </TransitionLink>

          {/* Center: Recessed Inner-Shadow Navigation Track */}
          <nav
            aria-label="Primary navigation"
            className="nav-track-3d hidden items-center gap-0.5 rounded-xl p-1 md:flex"
          >
            {allItems.map((item) => {
              const isActive = activeId === item.id;
              const linkClass = `nav-link-grow relative rounded-lg px-3 py-1.5 text-[13px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                isActive
                  ? "font-semibold text-accent"
                  : "text-ink-secondary hover:text-ink"
              }`;

              const inner = (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{
                        duration: 0.32,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="nav-active-pill pointer-events-none absolute inset-0 rounded-lg"
                    />
                  )}
                  <span className="relative z-10">{item.label}</span>
                </>
              );

              if (item.isRoute) {
                return (
                  <TransitionLink
                    key={item.id}
                    href={item.href}
                    data-active={isActive ? "true" : "false"}
                    onClick={() => {
                      if (pathname === "/") setActiveId("top");
                    }}
                    className={linkClass}
                  >
                    {inner}
                  </TransitionLink>
                );
              }

              return (
                <a
                  key={item.id}
                  href={item.href}
                  data-active={isActive ? "true" : "false"}
                  onClick={() => setActiveId(item.id)}
                  className={linkClass}
                >
                  {inner}
                </a>
              );
            })}
          </nav>

          {/* Right: Action Controls */}
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={openCommandPalette}
              aria-label="Open quick navigation menu"
              className="btn-chip-3d hidden h-9 cursor-pointer items-center gap-1.5 rounded-xl px-3 font-mono text-[11px] font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:inline-flex"
            >
              <Command size={12} />
              <span>K</span>
            </button>

            <a
              href={SITE_CONFIG.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-chip-3d group inline-flex h-9 items-center gap-1.5 rounded-xl px-3.5 text-xs font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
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
              className="btn-chip-3d flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl md:hidden"
            >
              {mobileOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>

        {/* Floating Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="obsidian-card mx-auto mt-2 max-w-[1160px] rounded-2xl p-2 md:hidden"
            >
              <div className="flex flex-col gap-0.5">
                {allItems.map((item) => {
                  const isActive = activeId === item.id;
                  const rowClass = `nav-link-grow flex min-h-[44px] items-center justify-between rounded-xl px-3.5 text-sm font-medium ${
                    isActive
                      ? "bg-accent-soft font-semibold text-accent"
                      : "text-ink-secondary hover:text-ink"
                  }`;

                  if (item.isRoute) {
                    return (
                      <TransitionLink
                        key={item.id}
                        href={item.href}
                        data-active={isActive ? "true" : "false"}
                        onClick={() => {
                          setMobileOpen(false);
                          if (pathname === "/") setActiveId("top");
                        }}
                        className={rowClass}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-accent"
                          />
                        )}
                      </TransitionLink>
                    );
                  }

                  return (
                    <a
                      key={item.id}
                      href={item.href}
                      data-active={isActive ? "true" : "false"}
                      onClick={() => {
                        setMobileOpen(false);
                        setActiveId(item.id);
                      }}
                      className={rowClass}
                    >
                      <span>{item.label}</span>
                      {isActive ? (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-accent"
                        />
                      ) : (
                        <ArrowUpRight size={14} className="text-ink-muted" />
                      )}
                    </a>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openCommandPalette();
                  }}
                  className="btn-chip-3d mt-1.5 flex min-h-[44px] cursor-pointer items-center justify-between rounded-xl px-4 font-mono text-xs font-medium"
                >
                  <span>Quick Search / Jump</span>
                  <span>⌘K</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
