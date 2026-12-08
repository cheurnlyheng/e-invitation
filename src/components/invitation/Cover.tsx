"use client";

import { useEffect } from "react";
import Image from "next/image";
import { motion, useIsPresent, useReducedMotion } from "motion/react";
import { Blossoms } from "@/components/decor/Blossoms";
import { ui } from "@/config/strings";
import { useGuestName } from "@/lib/use-guest-name";
import { LangSwitch } from "./LangSwitch";
import { useT } from "./context";

const turnEase = [0.45, 0, 0.25, 1] as const;

const quickFade = {
  opacity: 0,
  transition: { duration: 0.16 },
};

/** Full-screen cover. Opening it also starts the invitation music. */
export function Cover({ onOpen }: { onOpen: () => void }) {
  const { t } = useT();
  const guest = useGuestName();
  const isPresent = useIsPresent();
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const html = document.documentElement;
    const previousOverflow = html.style.overflow;
    html.style.overflow = "hidden";

    return () => {
      html.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <motion.div
      inert={!isPresent}
      className="invitation-cover invitation-backdrop fixed inset-0 z-50 overflow-y-auto overflow-x-hidden"
      exit={
        reducedMotion
          ? quickFade
          : {
              opacity: 0,
              transition: {
                delay: 1.65,
                duration: 1.05,
                ease: "easeInOut",
              },
            }
      }
    >
      <Blossoms count={8} />

      <div className="relative z-[2] grid min-h-full place-items-center px-4 pb-7 pt-16 sm:px-8">
        <motion.div
          className="absolute right-4 top-4 z-10"
          exit={quickFade}
        >
          <LangSwitch />
        </motion.div>

        <motion.div
          className="w-full max-w-[650px] text-center"
          initial={{ opacity: 0, y: reducedMotion ? 0 : 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reducedMotion ? 0.16 : 1.15,
            ease: [0.25, 0.8, 0.25, 1],
          }}
        >
          <h1 className="sr-only">{t(ui.card.eyebrow)}</h1>

          <div style={{ perspective: 1500 }}>
            <motion.div
              className="invitation-card-art relative isolate @container"
              style={{ transformOrigin: "left center" }}
              initial={{ rotateY: 0, opacity: 1 }}
              exit={
                reducedMotion
                  ? quickFade
                  : {
                      rotateY: -82,
                      opacity: [1, 1, 0],
                      transition: {
                        rotateY: {
                          delay: 0.3,
                          duration: 2.15,
                          ease: turnEase,
                        },
                        opacity: {
                          delay: 0.3,
                          duration: 2.15,
                          times: [0, 0.76, 1],
                          ease: "easeInOut",
                        },
                      },
                    }
              }
            >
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
                <p
                  title={guest}
                  className="absolute inset-x-[22%] top-[70.7%] flex h-[7.5%] items-center justify-center font-lora text-[clamp(0.6875rem,4cqw,1.5rem)] font-semibold leading-tight text-[var(--light-gold)]"
                >
                  <span className="truncate" dir="auto">
                    {guest}
                  </span>
                </p>
              )}

              {!reducedMotion && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-hidden rounded-[2px]"
                >
                  <motion.div
                    className="absolute inset-0"
                    initial={{ x: "-100%" }}
                    exit={{
                      x: "100%",
                      transition: { duration: 1.55, ease: "easeInOut" },
                    }}
                    style={{
                      background:
                        "linear-gradient(105deg, transparent 35%, rgba(255, 231, 176, 0.08) 44%, rgba(255, 238, 198, 0.32) 50%, transparent 61%)",
                    }}
                  />
                </div>
              )}
            </motion.div>
          </div>

          <motion.button
            type="button"
            onClick={onOpen}
            exit={
              reducedMotion
                ? quickFade
                : {
                    opacity: 0,
                    y: 5,
                    transition: { duration: 0.3, ease: "easeOut" },
                  }
            }
            className="invitation-star-control mt-5 min-h-11 cursor-pointer rounded-full border border-[var(--gold)] px-8 font-lora text-sm font-semibold text-[var(--light-gold)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--light-gold)]"
          >
            {t(ui.cover.open)}
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
}