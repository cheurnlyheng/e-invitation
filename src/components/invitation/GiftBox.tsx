"use client";

import { useState, type CSSProperties } from "react";
import Image from "next/image";
import { invitation, type GiftAccount } from "@/config/invitation";
import { ui } from "@/config/strings";
import { GhostFlower } from "@/components/decor/Flower";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Sheet } from "@/components/ui/Sheet";
import { useT } from "./context";

const SHADOW = "drop-shadow(rgba(0, 0, 0, 0.25) 0px 2px 3px)";

// Little gifts around the box: file, size (px width), position, rotation, stacking
const DECOR = [
  { n: 1, file: "double_dragon_blue", w: 34, left: -20, top: 10, rot: -22, z: 1, dim: [112, 115] },
  { n: 2, file: "crystal_floral_green", w: 38, left: 168, top: 2, rot: 20, z: 1, dim: [112, 136] },
  { n: 3, file: "hoa_tinh_red", w: 26, left: -16, top: 120, rot: -18, z: 1, dim: [112, 112] },
  { n: 4, file: "jasmine_white", w: 24, left: 182, top: 114, rot: 14, z: 1, dim: [112, 120] },
  { n: 5, file: "double_dragon_red", w: 44, left: -8, top: 172, rot: 8, z: 3, dim: [112, 115] },
  { n: 6, file: "baroque_v2_darkgreen", w: 26, left: 26, top: 182, rot: -10, z: 3, dim: [112, 117] },
  { n: 7, file: "minimalism_darkblue", w: 40, left: 118, top: 176, rot: -14, z: 3, dim: [112, 111] },
] as const;

// Confetti pieces (colour, shape) that burst while the box is hovered / focused
const CONFETTI: { cls: string; style: CSSProperties }[] = [
  { cls: "igb-c1", style: { width: 11, height: 5.5, marginLeft: -5.5, marginTop: -2.75, backgroundColor: "#ec4899", borderRadius: 2 } },
  { cls: "igb-c2", style: { width: 10, height: 10, marginLeft: -5, marginTop: -5, backgroundColor: "var(--ink)", borderRadius: "50%" } },
  { cls: "igb-c3", style: { width: 11, height: 5.5, marginLeft: -5.5, marginTop: -2.75, backgroundColor: "#22c55e", borderRadius: 2 } },
  { cls: "igb-c4", style: { width: 9, height: 9, marginLeft: -4.5, marginTop: -4.5, backgroundColor: "#3b82f6", borderRadius: "50%" } },
  { cls: "igb-c5", style: { width: 12, height: 6, marginLeft: -6, marginTop: -3, backgroundColor: "#a855f7", borderRadius: 2 } },
  { cls: "igb-c6", style: { width: 0, height: 0, marginLeft: -5, marginTop: -5, borderLeft: "5px solid transparent", borderRight: "5px solid transparent", borderBottom: "10px solid #facc15" } },
  { cls: "igb-c7", style: { width: 10, height: 5, marginLeft: -5, marginTop: -2.5, backgroundColor: "var(--leaf)", borderRadius: 2 } },
  { cls: "igb-c8", style: { width: 9, height: 9, marginLeft: -4.5, marginTop: -4.5, backgroundColor: "#f97316", borderRadius: "50%" } },
];

const SPARKLES = [
  { cls: "igb-sparkle", style: { top: "8%", left: "14%", fontSize: 22 } },
  { cls: "igb-sparkle-2", style: { top: "18%", right: "10%", fontSize: 16 } },
  { cls: "igb-sparkle-3", style: { top: "32%", left: "5%", fontSize: 14 } },
  { cls: "igb-sparkle-4", style: { top: "26%", right: "5%", fontSize: 14 } },
];

const accountAction = "inline-flex min-h-11 items-center rounded-full bg-leaf/10 px-3.5 text-sm font-medium text-leaf transition-colors hover:bg-leaf/15";

function GiftQr({ id, bank, src }: { id: string; bank: string; src: string }) {
  const { t } = useT();
  const [image, setImage] = useState<{ file: File; url: string }>();
  const [shareFailed, setShareFailed] = useState(false);
  const canShare = image && typeof navigator.share === "function" && navigator.canShare?.({ files: [image.file] });

  async function prepareQr(img: HTMLImageElement) {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const context = canvas.getContext("2d");
      if (!context) return;
      context.drawImage(img, 0, 0);
      const url = canvas.toDataURL("image/png");
      const blob = await (await fetch(url)).blob();
      setImage({ file: new File([blob], `${id}-qr.png`, { type: "image/png" }), url });
    } catch {
      // The original image stays available if PNG conversion fails.
    }
  }

  async function share() {
    if (!image) return;
    setShareFailed(false);
    try {
      await navigator.share({ files: [image.file] });
    } catch (error) {
      if (!(error instanceof Error && error.name === "AbortError")) setShareFailed(true);
    }
  }

  return (
    <>
      <div className="grid aspect-square w-full max-w-64 place-items-center rounded-xl border border-leaf/20 bg-white p-3 shadow-sm">
        {/* Keep the original QR pixels so the same image can be saved and scanned. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src} alt={`${bank} QR`} onLoad={(event) => void prepareQr(event.currentTarget)} className="size-full object-contain" />
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {canShare && <button type="button" onClick={share} className={accountAction}>{t(ui.gift.saveQr)}</button>}
        {(!canShare || shareFailed) && (
          <a href={image?.url ?? src} download={image?.file.name ?? true} className={accountAction}>
            {t(canShare ? ui.gift.downloadQr : ui.gift.saveQr)}
          </a>
        )}
        <a href={src} target="_blank" rel="noopener" className={accountAction}>{t(ui.gift.openQr)}</a>
      </div>
      {shareFailed && <p role="status" className="text-center text-xs text-ink">{t(ui.gift.saveQrFallback)}</p>}
    </>
  );
}

function Account({ a }: { a: GiftAccount }) {
  const { t } = useT();
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(a.accountNumber.replace(/\s/g, ""));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard blocked: the number is still visible to copy by hand
    }
  }

  return (
    <div className="flex min-w-0 flex-col items-center gap-3 rounded-2xl border border-leaf/15 p-4 text-center">
      <h4 className="text-base font-semibold text-leaf [text-wrap:balance]">
        {t(a.label)} · {a.bank}
      </h4>
      {a.qr && <GiftQr id={a.id} bank={a.bank} src={a.qr} />}
      <div className="space-y-0.5 text-sm">
        <p className="font-semibold">{a.accountName}</p>
        <p className="break-all font-mono">{a.accountNumber}</p>
      </div>
      <button type="button" onClick={copy} className={accountAction}>
        {copied ? `✓ ${t(ui.gift.copied)}` : t(ui.gift.copy)}
      </button>
    </div>
  );
}

/** Gift box. Hover / focus makes it pop and burst confetti; tapping opens the bank details. */
export function GiftBox() {
  const { t } = useT();
  const [open, setOpen] = useState(false);

  return (
    <section className="relative isolate flex w-full flex-col items-center">
      <GhostFlower left="25.07%" top="92%" width={76.43} rotate={-148.4} flipY />

      <div className="relative z-10 flex w-full flex-col items-center justify-center gap-8 md:gap-10">
        <div className="w-full px-4 sm:px-6">
          <SectionTitle>{t(ui.gift.title)}</SectionTitle>
        </div>

        <button type="button" aria-label={t(ui.gift.open)} onClick={() => setOpen(true)} className="group relative size-[260px] cursor-pointer border-none bg-transparent outline-none">
          <div className="relative flex h-full w-full items-end justify-center pb-[26px]">
            {SPARKLES.map((s) => (
              <span key={s.cls} className={`${s.cls} pointer-events-none absolute z-20`} style={{ ...s.style, color: "var(--ink)" }}>
                ✦
              </span>
            ))}

            <div className="pointer-events-none absolute z-0" style={{ bottom: 187, left: "50%" }}>
              {CONFETTI.map((c) => (
                <div key={c.cls} className={`igb-confetti ${c.cls}`} style={{ position: "absolute", left: "50%", top: 0, opacity: 0, pointerEvents: "none", willChange: "transform, opacity", ...c.style }} />
              ))}
            </div>

            <div className="igb-bob relative" style={{ width: 200, height: 220 }}>
              <div className="igb-shadow pointer-events-none absolute" style={{ left: "50%", bottom: -8, width: 144, height: 12, marginLeft: -72, borderRadius: "50%", backgroundColor: "rgba(0,0,0,0.45)", filter: "blur(4px)", zIndex: 0 }} />
              {DECOR.filter((d) => d.z === 1).map((d) => (
                <Image key={d.n} src={`/ref/gift/${d.file}.webp`} width={d.dim[0]} height={d.dim[1]} alt="" unoptimized className={`igb-decor igb-decor-${d.n} pointer-events-none absolute`} style={{ left: d.left, top: d.top, width: d.w, height: "auto", zIndex: d.z, transform: `rotate(${d.rot}deg)`, filter: SHADOW }} />
              ))}
              <Image
                src="/ornaments/rose-gift-box.webp"
                width={512}
                height={512}
                alt=""
                unoptimized
                className="igb-box pointer-events-none absolute bottom-0 left-1/2 z-[2] -ml-[85px] h-auto w-[170px]"
              />
              {DECOR.filter((d) => d.z === 3).map((d) => (
                <Image key={d.n} src={`/ref/gift/${d.file}.webp`} width={d.dim[0]} height={d.dim[1]} alt="" unoptimized className={`igb-decor igb-decor-${d.n} pointer-events-none absolute`} style={{ left: d.left, top: d.top, width: d.w, height: "auto", zIndex: d.z, transform: `rotate(${d.rot}deg)`, filter: SHADOW }} />
              ))}
            </div>
          </div>
          <p className="igb-hint absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap text-xs font-medium" style={{ color: "var(--ink)" }}>
            <span>{t(ui.gift.tap)}</span>
          </p>
        </button>
      </div>

      <Sheet open={open} onClose={() => setOpen(false)} title={t(ui.gift.title)} closeLabel={t(ui.gift.close)} tone="green">
        {invitation.gifts.some((account) => account.mock) && (
          <p className="mb-4 text-center text-sm font-medium text-ink">{t(ui.gift.mockQr)}</p>
        )}
        <div className="grid gap-5 font-roboto text-ink sm:grid-cols-2">
          {invitation.gifts.map((a) => (
            <Account key={a.id} a={a} />
          ))}
        </div>
      </Sheet>
    </section>
  );
}
