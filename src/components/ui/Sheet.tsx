"use client";

import { useEffect, useId, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Portal } from "./Portal";

/**
 * Modal that slides up from the bottom on phones and centres on larger screens.
 * Closes on backdrop click, the X button and Escape. `tone="green"` is the
 * gift-box style; `light` is used for the QR card.
 */
export function Sheet({
  open,
  onClose,
  title,
  closeLabel,
  tone = "light",
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  closeLabel: string;
  tone?: "light" | "green";
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      html.style.overflow = prev;
    };
  }, [open, onClose]);

  const green = tone === "green";
  const titleId = useId();

  return (
    <Portal>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-end justify-center bg-black/55 backdrop-blur-[2px] sm:items-center sm:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby={titleId}
              className={`relative w-full overflow-y-auto overscroll-contain shadow-2xl ${
                green
                  ? "max-h-[calc(100dvh-0.75rem)] rounded-t-2xl bg-paper sm:max-h-[calc(100dvh-2rem)] sm:max-w-3xl sm:rounded-2xl"
                  : "max-h-[90vh] max-w-[440px] rounded-t-[28px] bg-[#fffdf3] font-roboto sm:rounded-[28px]"
              }`}
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", damping: 32, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className={green ? "invitation-star-control sticky top-0 z-20 px-14 py-5 [--star-tile-size:74px]" : "px-6 pt-6"}>
                <h3 id={titleId} className={green ? "text-center font-tnr text-xl font-bold uppercase text-[var(--light-gold)] sm:text-2xl" : "pr-10 text-xl font-semibold text-ink"}>
                  {title}
                </h3>
                <button
                  type="button"
                  aria-label={closeLabel}
                  onClick={onClose}
                  className={`absolute grid size-8 place-items-center rounded-full text-base leading-none transition ${
                    green
                      ? "right-3 top-1/2 -translate-y-1/2 text-white/80 hover:bg-white/20 hover:text-white"
                      : "right-4 top-4 bg-black/5 text-ink/70 hover:bg-black/10"
                  }`}
                >
                  ✕
                </button>
              </div>
              <div className={green ? "px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-5 sm:px-6 sm:pb-6" : "px-6 pb-7 pt-4"}>{children}</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Portal>
  );
}
