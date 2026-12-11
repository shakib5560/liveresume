"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Layers,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { useTransitionNavigation } from "@/components/TransitionProvider";
import ProjectLogo from "@/components/ProjectLogo";
import { PROJECT_ORDER, PROJECTS_DATA } from "@/data/projects";
import { SITE_CONFIG } from "@/data/site";

interface CommandItem {
  id: string;
  group: "Actions" | "Navigation" | "Case Studies";
  label: string;
  hint: string;
  keywords: string;
  onSelect: () => void;
  slug?: string;
  icon?: React.ReactNode;
}

function CommandPaletteDialog({ onClose }: { onClose: () => void }) {
  const { navigateTo, theme, toggleTheme } = useTransitionNavigation();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const items: CommandItem[] = useMemo(() => {
    const navItems: CommandItem[] = [
      {
        id: "nav-work",
        group: "Navigation",
        label: "Selected Work & Case Studies",
        hint: "#work",
        keywords: "projects work portfolio flagship",
        icon: <Layers size={15} />,
        onSelect: () => {
          onClose();
          navigateTo("/#work");
        },
      },
      {
        id: "nav-experience",
        group: "Navigation",
        label: "Experience Timeline",
        hint: "#experience",
        keywords: "experience rajtech devnest techonfy career",
        icon: <Layers size={15} />,
        onSelect: () => {
          onClose();
          navigateTo("/#experience");
        },
      },
      {
        id: "nav-capabilities",
        group: "Navigation",
        label: "Capabilities & Stack",
        hint: "#capabilities",
        keywords: "skills stack python fastapi django nestjs",
        icon: <Layers size={15} />,
        onSelect: () => {
          onClose();
          navigateTo("/#capabilities");
        },
      },
      {
        id: "nav-contact",
        group: "Navigation",
        label: "Contact & Credentials",
        hint: "#contact",
        keywords: "contact email whatsapp github linkedin",
        icon: <Layers size={15} />,
        onSelect: () => {
          onClose();
          navigateTo("/#contact");
        },
      },
    ];

    const actionItems: CommandItem[] = [
      {
        id: "act-email",
        group: "Actions",
        label: copied ? "Email Copied to Clipboard" : `Copy Email (${SITE_CONFIG.email})`,
        hint: "Clipboard",
        keywords: "email copy mail outlook contact",
        icon: copied ? <Check size={15} className="text-emerald" /> : <Copy size={15} />,
        onSelect: () => {
          navigator.clipboard?.writeText(SITE_CONFIG.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        },
      },
      {
        id: "act-theme",
        group: "Actions",
        label: `Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`,
        hint: "Theme",
        keywords: "theme dark light mode toggle",
        icon: theme === "dark" ? <Sun size={15} /> : <Moon size={15} />,
        onSelect: () => {
          toggleTheme();
        },
      },
      {
        id: "act-resume",
        group: "Actions",
        label: "Open Resume (PDF)",
        hint: "External",
        keywords: "resume cv pdf download",
        icon: <FileText size={15} />,
        onSelect: () => {
          window.open(SITE_CONFIG.resumeUrl, "_blank", "noopener,noreferrer");
          onClose();
        },
      },
    ];

    const projectItems: CommandItem[] = PROJECT_ORDER.map((slug) => {
      const proj = PROJECTS_DATA[slug];
      return {
        id: `proj-${slug}`,
        group: "Case Studies",
        label: proj.name,
        hint: proj.title,
        keywords: `${proj.name} ${proj.title} ${proj.tech} ${proj.category}`,
        slug: proj.slug,
        onSelect: () => {
          onClose();
          navigateTo(`/projects/${proj.slug}`);
        },
      };
    });

    return [...actionItems, ...projectItems, ...navItems];
  }, [copied, navigateTo, onClose, theme, toggleTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  const safeIndex = filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0 ? 0 : (prev + 1) % filtered.length
        );
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length === 0
            ? 0
            : (prev - 1 + filtered.length) % filtered.length
        );
      } else if (e.key === "Enter" && filtered[safeIndex]) {
        e.preventDefault();
        filtered[safeIndex].onSelect();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [filtered, onClose, safeIndex]);

  const groups: CommandItem["group"][] = ["Actions", "Case Studies", "Navigation"];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Quick navigation command menu"
      className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/65 backdrop-blur-sm"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.98, y: -8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: -8 }}
        transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-xl overflow-hidden rounded-[2px] border border-line bg-surface shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-line px-4 py-3.5">
          <Search size={17} className="shrink-0 text-ink-muted" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to a project, section, or action..."
            className="w-full bg-transparent text-sm text-ink placeholder:text-ink-muted focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command menu"
            className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[2px] border border-line text-ink-muted transition-colors hover:border-line-hover hover:text-ink"
          >
            <X size={14} />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-ink-muted">
              No matching projects or commands.
            </div>
          ) : (
            groups.map((groupName) => {
              const groupItems = filtered.filter((item) => item.group === groupName);
              if (groupItems.length === 0) return null;

              return (
                <div key={groupName} className="mb-2 last:mb-0">
                  <div className="px-3 py-1.5 font-mono text-[11px] font-medium tracking-wider text-ink-muted uppercase">
                    {groupName}
                  </div>
                  <div className="flex flex-col gap-0.5">
                    {groupItems.map((item) => {
                      const flatIndex = filtered.findIndex((f) => f.id === item.id);
                      const isActive = flatIndex === safeIndex;
                      const proj = item.slug ? PROJECTS_DATA[item.slug] : null;

                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(flatIndex)}
                          onClick={item.onSelect}
                          className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-[2px] px-3 py-2.5 text-left transition-colors ${
                            isActive
                              ? "bg-surface-elevated text-ink"
                              : "text-ink-secondary hover:bg-surface-elevated"
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            {proj ? (
                              <ProjectLogo
                                slug={proj.slug}
                                name={proj.name}
                                logo={proj.logo}
                                treatment={proj.logoTreatment}
                                isWordmark={proj.logoIsWordmark}
                                size="sm"
                              />
                            ) : (
                              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[2px] border border-line bg-surface-elevated text-ink-secondary">
                                {item.icon}
                              </div>
                            )}
                            <div className="min-w-0">
                              <div className="truncate text-sm font-medium text-ink">
                                {item.label}
                              </div>
                              <div className="truncate text-xs text-ink-muted">
                                {item.hint}
                              </div>
                            </div>
                          </div>
                          <ArrowUpRight
                            size={14}
                            className={`shrink-0 transition-opacity ${
                              isActive ? "text-accent opacity-100" : "opacity-30"
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-line bg-surface-elevated px-4 py-2.5 font-mono text-[11px] text-ink-muted">
          <span>↑↓ Navigate · ↵ Select</span>
          <span>ESC to close</span>
        </div>
      </motion.div>
    </div>
  );
}

export default function CommandPalette({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {isOpen ? <CommandPaletteDialog onClose={onClose} /> : null}
    </AnimatePresence>
  );
}
