"use client";

import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/i18n";
import type { CardTarget } from "./QrCardSheet";
import { cardFileName, renderCardPng } from "./qr-card";

export function QrCardBatch({ cards, lang }: { cards: CardTarget[]; lang: Lang }) {
  const job = useRef<AbortController | null>(null);
  const [progress, setProgress] = useState<number | null>(null);
  const [archive, setArchive] = useState<Blob | null>(null);
  const [error, setError] = useState("");

  useEffect(() => () => job.current?.abort(), []);

  async function prepare() {
    if (job.current || !cards.length) return;
    const controller = new AbortController();
    job.current = controller;
    setProgress(0);
    setError("");

    let currentGuest = "";
    try {
      const { zipSync } = await import("fflate");
      const files: Record<string, Uint8Array> = {};
      const digits = String(cards.length).length;

      for (const [index, card] of cards.entries()) {
        controller.signal.throwIfAborted();
        currentGuest = card.guest;
        const png = await renderCardPng({ ...card, lang });
        const position = String(index + 1).padStart(digits, "0");
        files[`${position}-${cardFileName(card.guest)}`] = new Uint8Array(await png.arrayBuffer());
        controller.signal.throwIfAborted();
        setProgress(index + 1);
      }

      currentGuest = "";
      setArchive(new Blob([zipSync(files, { level: 0 })], { type: "application/zip" }));
    } catch {
      if (!controller.signal.aborted) {
        setError(currentGuest ? `Could not make the card for ${currentGuest}. Check the name and try again.` : "Could not make the ZIP. Please try again.");
      }
    } finally {
      job.current = null;
      if (!controller.signal.aborted) setProgress(null);
    }
  }

  function download() {
    if (!archive) return;
    const url = URL.createObjectURL(archive);
    const link = document.createElement("a");
    link.href = url;
    link.download = `invitation-qr-cards-${lang}.zip`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
  }

  return (
    <div>
      <button
        type="button"
        disabled={!cards.length || progress !== null}
        onClick={archive ? download : prepare}
        className="rounded-full bg-leaf px-4 py-1.5 text-sm font-medium text-white disabled:opacity-40"
      >
        {archive ? "Download ZIP" : "Prepare all QR cards"}
      </button>
      {progress !== null && <p role="status" className="mt-2 text-xs text-ink/70">Prepared {progress} of {cards.length} cards</p>}
      {error && <p role="alert" className="mt-2 text-xs text-red-700">{error}</p>}
    </div>
  );
}
