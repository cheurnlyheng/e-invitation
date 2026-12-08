"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Blossoms } from "@/components/decor/Blossoms";
import { ui } from "@/config/strings";
import { useGuestName } from "@/lib/use-guest-name";
import { LangSwitch } from "./LangSwitch";
import { useT } from "./context";

/** Full-screen cover. Opening it also starts the invitation music. */
export function Cover({ opened, onOpen }: { opened: boolean; onOpen: () => void }) {
  const { t } = useT();
  const guest = useGuestName();

  useEffect(() => {
    if (opened) return;
    const html = document.documentElement;
    const previousOverflow = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = previousOverflow;
    };
  }, [opened]);

  return (
    <AnimatePresence>
      {!opened && (
        <motion.div
          key="cover"
          className="invitation-cover invitation-backdrop fixed inset-0 z-50 overflow-y-auto"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <Blossoms count={8} />
          <div className="relative z-[2] grid min-h-full place-items-center px-4 pb-7 pt-16 sm:px-8">
            <LangSwitch className="absolute right-4 top-4 z-10" />

            <motion.div
              className="w-full max-w-[650px] text-center"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="sr-only">{t(ui.card.eyebrow)}</h1>
              <div className="invitation-card-art relative @container">
                <Image
                  src="/ornaments/invitation-cover.webp"
                  width={860}
                  height={760}
                  alt=""
                  unoptimized
                  preload
                  className="h-auto w-full rounded-[2px]"
                />
                <Image
                  src="/ornaments/cover-khmer-lettering.webp"
                  width={420}
                  height={319}
                  alt="ដាលីន និង សុខច័ន្ទ"
                  lang="km"
                  unoptimized
                  loading="eager"
                  className="pointer-events-none absolute left-1/2 top-[35.1%] h-auto w-[14.2%] -translate-x-1/2"
                />
                {guest && (
                  <p className="absolute inset-x-[22%] top-[70.7%] flex h-[7.5%] items-center justify-center font-lora text-[clamp(0.6875rem,4cqw,1.5rem)] font-semibold leading-tight text-[var(--light-gold)]" title={guest}>
                    <span className="truncate" dir="auto">{guest}</span>
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={onOpen}
                className="invitation-star-control mt-5 min-h-11 cursor-pointer rounded-full border border-[var(--gold)] px-8 font-lora text-sm font-semibold text-[var(--light-gold)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--light-gold)]"
              >
                {t(ui.cover.open)}
              </button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
