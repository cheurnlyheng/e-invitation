"use client";

import { useState, useSyncExternalStore } from "react";
import type { Lang } from "@/lib/i18n";
import { QrCardBatch } from "./QrCardBatch";
import { QrCardSheet, type CardTarget } from "./QrCardSheet";

const KEY = "ei:admin:guests";

// The guest list lives in this browser only; it is a convenience for making links, not site data.
const listeners = new Set<() => void>();
const read = () => {
  try {
    return window.localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
};
const write = (v: string) => {
  try {
    window.localStorage.setItem(KEY, v);
  } catch {
    // storage blocked: the list just won't be remembered
  }
  listeners.forEach((l) => l());
};
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => {
    listeners.delete(cb);
  };
};

/** Make one link and QR card per guest. */
export function GuestLinks() {
  const text = useSyncExternalStore(subscribe, read, () => "");
  const origin = useSyncExternalStore(subscribe, () => window.location.origin, () => "");
  const [copied, setCopied] = useState("");
  const [card, setCard] = useState<CardTarget | null>(null);
  const [cardOpen, setCardOpen] = useState(false);
  const [batchLang, setBatchLang] = useState<Lang>("km");
  const showCard = (guest: string, url: string) => {
    setCard({ guest, url });
    setCardOpen(true);
  };

  const names = [...new Set(text.split("\n").map((n) => n.trim()).filter(Boolean))];
  const link = (name?: string) => (name ? `${origin}/?to=${encodeURIComponent(name)}` : origin + "/");
  const cards = names.map((guest) => ({ guest, url: link(guest) }));

  async function copy(id: string, value: string) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(id);
      setTimeout(() => setCopied(""), 1500);
    } catch {
      window.prompt("Copy this:", value);
    }
  }

  return (
    <div className="space-y-4">
      <section className="rounded-2xl border border-black/10 bg-white p-4 shadow-sm">
        <h2 className="text-sm font-semibold">Guest list</h2>
        <p className="mt-0.5 text-xs text-ink/55">Enter one name per line to create personalized links and QR cards.</p>
        <textarea
          value={text}
          onChange={(e) => write(e.target.value)}
          rows={5}
          placeholder={"Sokha\nMaly & Piseth\nUncle Vannak"}
          className="mt-3 w-full rounded-xl border border-black/15 px-3.5 py-2.5 text-sm outline-none focus:border-leaf focus:ring-2 focus:ring-leaf/25"
        />
        <div className="mt-2 flex flex-wrap gap-2">
          <button type="button" disabled={!names.length} onClick={() => copy("all", names.map((n) => `${n}: ${link(n)}`).join("\n"))} className="rounded-full bg-leaf px-4 py-1.5 text-sm font-medium text-white disabled:opacity-40">
            {copied === "all" ? "Copied" : `Copy all ${names.length || ""} links`}
          </button>
          <button type="button" onClick={() => copy("generic", link())} className="rounded-full bg-white px-4 py-1.5 text-sm text-leaf ring-1 ring-leaf/40 hover:bg-leaf/10">
            {copied === "generic" ? "Copied" : "Copy the general link (no name)"}
          </button>
          <button type="button" onClick={() => showCard("", link())} className="rounded-full bg-white px-4 py-1.5 text-sm text-leaf ring-1 ring-leaf/40 hover:bg-leaf/10">
            QR card for the general link
          </button>
        </div>
        {names.length > 0 && (
          <div className="mt-4 border-t border-black/10 pt-4">
            <div className="flex flex-wrap items-start gap-x-3 gap-y-2">
              <label className="flex min-h-8 items-center gap-2 text-sm">
                Card language
                <select
                  value={batchLang}
                  onChange={(e) => setBatchLang(e.target.value === "en" ? "en" : "km")}
                  className="rounded-md border border-black/15 bg-white px-2 py-1 text-ink"
                >
                  <option value="km">ខ្មែរ</option>
                  <option value="en">English</option>
                </select>
              </label>
              <QrCardBatch key={JSON.stringify([origin, batchLang, names])} cards={cards} lang={batchLang} />
            </div>
          </div>
        )}
      </section>

      {names.length > 0 && (
        <ul className="divide-y divide-black/5 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm">
          {cards.map(({ guest, url }) => (
            <li key={guest} className="px-4 py-3">
              <p className="truncate font-medium">{guest}</p>
              <p className="mt-0.5 truncate text-xs text-ink/50">{url}</p>
              <div className="mt-2 flex gap-2">
                <button type="button" onClick={() => copy(guest, url)} className="rounded-full bg-white px-3 py-1 text-xs text-leaf ring-1 ring-leaf/40 hover:bg-leaf/10">
                  {copied === guest ? "Copied" : "Copy link"}
                </button>
                <button type="button" onClick={() => showCard(guest, url)} className="rounded-full bg-leaf px-3 py-1 text-xs font-medium text-white hover:brightness-110">
                  QR card · PNG
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <QrCardSheet open={cardOpen} target={card} onClose={() => setCardOpen(false)} />
    </div>
  );
}
