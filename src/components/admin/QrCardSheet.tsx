"use client";

import { useEffect, useState } from "react";
import type { Lang } from "@/lib/i18n";
import { Sheet } from "@/components/ui/Sheet";
import { cardFileName, renderCardPng } from "./qr-card";

export type CardTarget = { guest: string; url: string };

/** `file` is the same picture as a File, made ahead of time so the share menu can open straight from a tap. */
type Result = { key: string; objectUrl: string; file: File } | { key: string; failed: true };

const LANGS: { id: Lang; label: string }[] = [
  { id: "km", label: "ខ្មែរ" },
  { id: "en", label: "English" },
];

/** Shows the QR invitation card with a direct PNG download and native sharing when available. */
export function QrCardSheet({ open, target, onClose }: { open: boolean; target: CardTarget | null; onClose: () => void }) {
  const [lang, setLang] = useState<Lang>("km");
  const [result, setResult] = useState<Result | null>(null);
  const [copied, setCopied] = useState(false);
  const [shareFailed, setShareFailed] = useState(false);

  const url = target?.url ?? "";
  const guest = target?.guest ?? "";
  const key = `${url}|${guest}|${lang}`;

  useEffect(() => {
    if (!open || !url) return;
    let live = true;
    const k = `${url}|${guest}|${lang}`;
    renderCardPng({ url, guest, lang })
      .then((blob) => {
        if (!live) return;
        const file = new File([blob], cardFileName(guest), { type: "image/png" });
        setResult({ key: k, objectUrl: URL.createObjectURL(blob), file });
      })
      .catch(() => live && setResult({ key: k, failed: true }));
    return () => {
      live = false;
    };
  }, [open, url, guest, lang]);

  const objectUrl = result && "objectUrl" in result ? result.objectUrl : undefined;
  useEffect(() => () => {
    if (objectUrl) URL.revokeObjectURL(objectUrl);
  }, [objectUrl]);

  const ready = result?.key === key ? result : null;
  const card = ready && "file" in ready ? ready : null;
  const local = /^https?:\/\/(localhost|127\.|192\.168\.|10\.)/.test(url);
  const canShare = card && typeof navigator.share === "function" && navigator.canShare?.({ files: [card.file] });

  async function saveToPhotos() {
    if (!card) return;
    setShareFailed(false);
    try {
      await navigator.share({ files: [card.file] });
    } catch (e) {
      // closing the menu without choosing anything is not an error
      if (!(e instanceof DOMException && e.name === "AbortError")) setShareFailed(true);
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      window.prompt("Copy this:", url);
    }
  }

  const secondary = "flex-1 rounded-xl border border-leaf/40 px-4 py-3 text-center text-sm font-semibold text-leaf transition hover:bg-leaf/10 active:scale-[0.99]";

  return (
    <Sheet open={open} onClose={onClose} title={guest ? `Card for ${guest}` : "Card for the general link"} closeLabel="Close">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm text-ink/60">Card language</span>
          <div role="group" aria-label="Card language" className="flex overflow-hidden rounded-full border border-leaf/40 text-sm">
            {LANGS.map((l) => (
              <button key={l.id} type="button" aria-pressed={lang === l.id} onClick={() => setLang(l.id)} className={`px-3.5 py-1 transition ${lang === l.id ? "bg-leaf text-white" : "text-ink hover:bg-leaf/10"}`}>
                {l.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid min-h-48 place-items-center overflow-hidden rounded-2xl border border-black/10 bg-[#fffbed]">
          {card ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={card.objectUrl} alt={`Invitation card with a QR code for ${guest || "the general link"}`} className="max-h-[42vh] w-auto max-w-full object-contain" />
          ) : ready ? (
            <p className="px-4 py-10 text-center text-sm text-red-600">Could not make the card. Please try again.</p>
          ) : (
            <p className="px-4 py-10 text-center text-sm text-ink/55">Making the card…</p>
          )}
        </div>

        <p className="break-all text-xs text-ink/55">
          The QR code opens: <span className="text-ink/80">{url}</span>
        </p>
        {local && <p className="rounded-xl bg-amber-50 px-3 py-2 text-xs text-amber-800">This address only works on this computer. Open the dashboard on the live site before downloading cards for guests.</p>}

        <div className="space-y-2">
          <div className="flex gap-2">
            {card ? (
              <a
                href={card.objectUrl}
                download={card.file.name}
                className="flex-1 rounded-xl bg-leaf py-3 text-center text-base font-semibold text-white transition active:scale-[0.99]"
              >
                Download PNG
              </a>
            ) : (
              <span className="flex-1 rounded-xl bg-leaf/35 py-3 text-center text-base font-semibold text-white">Download PNG</span>
            )}
            <button type="button" onClick={copy} className="rounded-xl border border-leaf/40 px-4 py-3 text-sm font-semibold text-leaf hover:bg-leaf/10">
              {copied ? "Copied" : "Copy link"}
            </button>
          </div>
          {canShare && <button type="button" onClick={saveToPhotos} className={`${secondary} w-full`}>Share or save PNG</button>}
        </div>

        {shareFailed && <p role="status" className="text-xs text-red-600">The share menu could not open. Use Download PNG or press and hold the image to save it.</p>}
      </div>
    </Sheet>
  );
}
