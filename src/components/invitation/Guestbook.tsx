"use client";

import { useEffect, useRef, useState } from "react";
import { ui } from "@/config/strings";
import { submitWish, useWishes, type Wish } from "@/lib/api";
import { formatStamp } from "@/lib/format";
import { GhostFlower } from "@/components/decor/Flower";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useT } from "./context";

const EMOJI = ["🪄", "💐", "💍", "🥂", "💚", "✨", "🌸"];
const VISIBLE_WISH_COUNT = 4;
const field =
  "w-full rounded-[6px] border border-leaf bg-transparent px-4 py-3 font-roboto text-sm text-ink outline-none placeholder:text-ink/45 focus:ring-2 focus:ring-leaf/25";

export function Guestbook() {
  const { lang, t } = useT();
  const wishes = useWishes();
  const viewport = useRef<HTMLDivElement>(null);
  const firstWishes = useRef<HTMLDivElement>(null);
  const hasMore = wishes.length > VISIBLE_WISH_COUNT;
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "invalid" | "error">("idle");

  useEffect(() => {
    const scrollArea = viewport.current;
    const firstGroup = firstWishes.current;
    if (!hasMore || !scrollArea || !firstGroup) return;

    const resize = new ResizeObserver(() => {
      scrollArea.style.maxHeight = `${Math.ceil(firstGroup.getBoundingClientRect().height)}px`;
    });
    resize.observe(firstGroup);
    return () => {
      resize.disconnect();
      scrollArea.style.maxHeight = "";
    };
  }, [hasMore]);

  function renderWish(wish: Wish) {
    return (
      <div key={wish.id} className="rounded-[6px] border p-4 text-sm" style={{ borderColor: "color-mix(in srgb, var(--antique-gold) 38%, transparent)", backgroundColor: "color-mix(in srgb, var(--leaf) 5%, transparent)" }}>
        <div className="flex items-start justify-between gap-3">
          <span className="break-words font-semibold text-leaf">{wish.name}</span>
          <span className="shrink-0 text-xs opacity-70">{formatStamp(wish.createdAt, lang)}</span>
        </div>
        <p className="mt-2 whitespace-pre-line break-words leading-relaxed">{wish.message}</p>
      </div>
    );
  }

  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (state === "sending") return;
    if (!name.trim() || !message.trim()) {
      setState("invalid");
      return;
    }
    setState("sending");
    try {
      await submitWish({ name, message });
    } catch {
      setState("error");
      return;
    }
    setName("");
    setMessage("");
    setState("sent");
    setTimeout(() => setState("idle"), 3500);
  }

  return (
    <section className="relative isolate flex w-full flex-col items-center">
      <GhostFlower left="78.36%" top="80%" width={76.43} rotate={-21.09} />

      <section className="relative z-10 w-full px-4 font-tnr text-ink sm:px-6">
        <SectionTitle>{t(ui.guestbook.title)}</SectionTitle>

        <form onSubmit={send} className="mx-auto mt-8 w-full max-w-[600px] md:mt-10">
          <div className="mb-4">
            <input value={name} onChange={(e) => setName(e.target.value)} maxLength={60} placeholder={t(ui.guestbook.name)} className={field} />
          </div>
          <textarea value={message} onChange={(e) => setMessage(e.target.value)} maxLength={400} rows={4} placeholder={t(ui.guestbook.message)} className={`${field} resize-none`} />
          <div className="mt-4 flex items-center justify-between text-xs">
            <div className="flex items-center space-x-1 text-xs">
              <button
                type="button"
                aria-label="Add emoji"
                onClick={() => setMessage((m) => m + EMOJI[(m.length + 1) % EMOJI.length])}
                className="rounded-lg p-2 text-base leading-none text-leaf transition-all duration-200 hover:scale-110"
                style={{ backgroundColor: "color-mix(in srgb, var(--leaf) 8%, transparent)" }}
              >
                🪄
              </button>
              <span className="pl-2 font-roboto text-sm text-leaf" aria-live="polite">
                {state === "sent" && t(ui.guestbook.sent)}
                {state === "invalid" && t(ui.guestbook.required)}
                {state === "error" && t(ui.guestbook.error)}
              </span>
            </div>
            <button
              type="submit"
              disabled={state === "sending"}
              className="invitation-star-control rounded-full px-6 py-2 text-sm font-semibold uppercase text-btn-text transition-transform hover:scale-105 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span>{t(state === "sending" ? ui.guestbook.sending : ui.guestbook.send)}</span>
            </button>
          </div>
        </form>

        {wishes.length > 0 && (
          <div
            ref={viewport}
            role={hasMore ? "region" : undefined}
            aria-label={hasMore ? t(ui.guestbook.title) : undefined}
            tabIndex={hasMore ? 0 : undefined}
            data-no-autoscroll={hasMore ? "" : undefined}
            className={`mx-auto mt-8 w-full max-w-[600px] space-y-3 ${hasMore ? "overflow-y-auto overscroll-y-contain" : ""}`}
          >
            <div ref={firstWishes} className="space-y-3">
              {wishes.slice(0, VISIBLE_WISH_COUNT).map(renderWish)}
            </div>
            {hasMore && <div className="space-y-3">{wishes.slice(VISIBLE_WISH_COUNT).map(renderWish)}</div>}
          </div>
        )}
      </section>
    </section>
  );
}

