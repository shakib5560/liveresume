"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, MessageCircle, Mail, X, ArrowRight } from "lucide-react";
import { SITE_CONFIG } from "@/data/site";

interface PrivateRepoModalProps {
  isOpen: boolean;
  onClose: () => void;
  projectName: string;
  clientOrOrg?: string;
}

export default function PrivateRepoModal({
  isOpen,
  onClose,
  projectName,
  clientOrOrg,
}: PrivateRepoModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const whatsappMessage = encodeURIComponent(
    `Hi Shamiul, I visited your portfolio and would like to request read access to the private repository for ${projectName}.`
  );
  const whatsappUrl = `${SITE_CONFIG.whatsappUrl}?text=${whatsappMessage}`;

  const emailSubject = encodeURIComponent(
    `Private Repository Access Request — ${projectName}`
  );
  const emailBody = encodeURIComponent(
    `Hi Shamiul,\n\nI would like to request read access to review the private repository for ${projectName}.\n\nMy GitHub Username: \nOrganization / Purpose: \n\nThank you!`
  );
  const emailUrl = `mailto:${SITE_CONFIG.email}?subject=${emailSubject}&body=${emailBody}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="private-repo-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-[2px] border border-line bg-surface shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-line bg-surface-elevated px-6 py-4">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-accent/40 bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                  <Lock size={11} />
                  Private Repository
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-[2px] border border-line text-ink-muted transition-colors hover:border-line-hover hover:text-ink"
              >
                <X size={15} />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-7">
              <h3
                id="private-repo-title"
                className="font-display text-lg font-semibold text-ink"
              >
                Invitation Required — {projectName}
              </h3>
              {clientOrOrg && (
                <p className="mt-1 font-mono text-xs text-accent">
                  {clientOrOrg}
                </p>
              )}

              <p className="mt-4 text-sm leading-relaxed text-ink-secondary">
                The source repository for{" "}
                <strong className="font-medium text-ink">{projectName}</strong>{" "}
                is maintained privately under commercial client agreements and
                intellectual property terms.
              </p>

              <div className="mt-4 rounded-[2px] border border-line bg-canvas p-4">
                <p className="font-mono text-[11px] font-semibold tracking-wider text-accent uppercase">
                  For Engineering Managers &amp; Reviewers
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                  Request a temporary repository invitation or schedule a live
                  code walkthrough directly via WhatsApp or email.
                </p>
              </div>

              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center justify-between rounded-[2px] bg-[#25D366] px-4 py-3 text-xs font-semibold text-[#06180d] transition-opacity hover:opacity-90"
                >
                  <span className="flex items-center gap-2.5">
                    <MessageCircle size={16} />
                    <span>Ask on WhatsApp ({SITE_CONFIG.phone})</span>
                  </span>
                  <ArrowRight size={15} />
                </a>

                <a
                  href={emailUrl}
                  className="flex min-h-[44px] items-center justify-between rounded-[2px] border border-line bg-canvas px-4 py-3 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <span className="flex items-center gap-2.5">
                    <Mail size={16} />
                    <span>Request via Email ({SITE_CONFIG.email})</span>
                  </span>
                  <ArrowRight size={15} />
                </a>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-line pt-4">
                <span className="font-mono text-[11px] text-ink-muted">
                  Direct: {SITE_CONFIG.phone}
                </span>
                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer rounded-[2px] border border-line px-3 py-1.5 font-mono text-[11px] text-ink-secondary transition-colors hover:border-line-hover hover:text-ink"
                >
                  Close [ESC]
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
