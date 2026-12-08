import { invitation } from "@/config/invitation";
import { ui } from "@/config/strings";
import { formatDateRange } from "@/lib/format";
import type { Lang } from "@/lib/i18n";
import { PILL_PATH } from "@/lib/title-frame";

/**
 * Draws the shareable invitation card: wedding artwork, the couple's names, the date,
 * the guest's name and a QR code that opens the guest's personal link. Everything is
 * drawn on one canvas so the same file can be previewed, downloaded and printed.
 */

export const CARD_W = 1440;
export const CARD_H = 2160;

const CRIMSON = "#a01840";
const GOLD = "#eab66e";
const LIGHT_GOLD = "#ffdf9c";
const PAPER = "#fff8ed";

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Could not load ${src}`));
    img.src = src;
  });
}

function drawFlower(
  ctx: CanvasRenderingContext2D,
  image: HTMLImageElement,
  { x, y, width, angle = 0, flipX = false, flipY = false, opacity = 1 }: {
    x: number; y: number; width: number; angle?: number; flipX?: boolean; flipY?: boolean; opacity?: number;
  },
) {
  const height = width * image.naturalHeight / image.naturalWidth;
  ctx.save();
  ctx.globalAlpha = opacity;
  ctx.translate(x, y);
  ctx.rotate(angle * Math.PI / 180);
  ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1);
  ctx.drawImage(image, -width / 2, -height / 2, width, height);
  ctx.restore();
}

/** The font stacks the page already loads (next/font puts them in CSS variables on <html>). */
function fonts() {
  const css = getComputedStyle(document.documentElement);
  const v = (name: string, fallback: string) => css.getPropertyValue(name).trim() || fallback;
  const khmer = v("--font-battambang", "serif");
  const moul = v("--font-moul", "serif");
  return {
    names: `${v("--font-carattere", "cursive")}, ${moul}, cursive`,
    amp: `${v("--font-ms-madi", "cursive")}, ${moul}, cursive`,
    body: `${v("--font-lora-g", "Georgia")}, ${khmer}, serif`,
  };
}

/** Canvas can only use a web font once it has loaded, and only for the letters it has been asked about. */
async function loadFonts(f: ReturnType<typeof fonts>, text: string) {
  await Promise.all([
    document.fonts.load(`100px ${f.names}`, text),
    document.fonts.load(`100px ${f.amp}`, "&"),
    document.fonts.load(`400 40px ${f.body}`, text),
    document.fonts.load(`600 40px ${f.body}`, text),
    document.fonts.load(`700 40px ${f.body}`, text),
  ]);
  await document.fonts.ready;
}

/** Shrinks the font size until the text fits in maxWidth. Returns the size used. */
function fit(ctx: CanvasRenderingContext2D, text: string, family: string, weight: string, size: number, maxWidth: number): number {
  let s = size;
  for (; s > 18; s -= 2) {
    ctx.font = `${weight} ${s}px ${family}`;
    if (ctx.measureText(text).width <= maxWidth) break;
  }
  ctx.font = `${weight} ${s}px ${family}`;
  return s;
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

async function drawQr(ctx: CanvasRenderingContext2D, url: string, x: number, y: number, size: number) {
  // loaded on demand: only the dashboard ever needs the QR library
  const QRCode = (await import("qrcode")).default;
  // "Q" error correction: still scans if the card is a little scuffed or folded
  const qr = QRCode.create(url, { errorCorrectionLevel: "Q" });
  const n = qr.modules.size;
  const quiet = 4; // modules of empty space around the code, as the QR standard asks
  const cell = Math.floor(size / (n + quiet * 2)); // whole pixels keep the edges crisp for scanners
  const code = cell * n;
  const ox = x + Math.round((size - code) / 2);
  const oy = y + Math.round((size - code) / 2);
  ctx.fillStyle = "#171014";
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (qr.modules.get(r, c)) ctx.fillRect(ox + c * cell, oy + r * cell, cell, cell);
}

function heart(ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number) {
  const s = size / 24;
  ctx.save();
  ctx.translate(cx - 12 * s, cy - 12 * s);
  ctx.scale(s, s);
  ctx.fill(new Path2D("M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"));
  ctx.restore();
}

export type CardOptions = {
  /** Where the QR code leads. */
  url: string;
  /** The guest's name for a personal card; leave empty for the general card. */
  guest?: string;
  lang: Lang;
};

async function renderCardCanvas({ url, guest = "", lang }: CardOptions): Promise<HTMLCanvasElement> {
  const { groom, bride } = invitation.couple;
  const names = [groom.name[lang], bride.name[lang]];
  const eyebrow = ui.card.eyebrow[lang];
  const date = formatDateRange(invitation.schedule[0].date, invitation.schedule[1].date, lang);
  const invites = ui.cover.invites[lang];
  const scan = ui.card.scan[lang];

  const f = fonts();
  const [tile, roses, peony, ranunculus] = await Promise.all([
    loadImage("/ornaments/embossed-crimson-tile.webp"),
    loadImage("/ornaments/rose-spray.webp"),
    loadImage("/ornaments/side-peony.webp"),
    loadImage("/ornaments/side-ranunculus.webp"),
  ]);
  await loadFonts(f, [...names, eyebrow, date, invites, scan, guest, "&"].join(" "));

  const canvas = document.createElement("canvas");
  canvas.width = CARD_W;
  canvas.height = CARD_H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas is not available in this browser");
  const cx = CARD_W / 2;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  const paper = ctx.createRadialGradient(cx, 920, 180, cx, 920, 1400);
  paper.addColorStop(0, PAPER);
  paper.addColorStop(1, "#f6eddf");
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, CARD_W, CARD_H);
  drawFlower(ctx, roses, { x: 115, y: 580, width: 1120, angle: -159, flipY: true, opacity: 0.11 });
  drawFlower(ctx, roses, { x: 1320, y: 1720, width: 1120, angle: -21, opacity: 0.11 });
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, CARD_W - 48, CARD_H - 48);
  drawFlower(ctx, peony, { x: 1315, y: 810, width: 450 });
  drawFlower(ctx, ranunculus, { x: 120, y: 1290, width: 360, angle: 5, flipX: true });

  const titleFrame = new Path2D();
  titleFrame.addPath(new Path2D(PILL_PATH), new DOMMatrix([700 / 314.254, 0, 0, 132 / 53.2163, cx - 350, 140]));
  const pattern = ctx.createPattern(tile, "repeat");
  ctx.fillStyle = pattern ?? CRIMSON;
  ctx.fill(titleFrame);
  ctx.fillStyle = "#2f071d35";
  ctx.fill(titleFrame);
  ctx.lineWidth = 4;
  ctx.stroke(titleFrame);

  ctx.fillStyle = LIGHT_GOLD;
  const title = lang === "en" ? eyebrow.toUpperCase() : eyebrow;
  if (lang === "en") ctx.letterSpacing = "5px";
  fit(ctx, title, f.body, "600", 49, 610);
  ctx.textBaseline = "middle";
  ctx.fillText(title, cx, 206);
  ctx.textBaseline = "alphabetic";
  ctx.letterSpacing = "0px";

  ctx.fillStyle = CRIMSON;
  const nameSize = lang === "km" ? 122 : 154;
  fit(ctx, names[0], f.names, "400", nameSize, 760);
  ctx.fillText(names[0], cx, 435);
  ctx.font = `400 110px ${f.amp}`;
  ctx.fillText("&", cx, 565);
  fit(ctx, names[1], f.names, "400", nameSize, 760);
  ctx.fillText(names[1], cx, 740);

  // divider
  const dy = 835;
  for (const dir of [-1, 1]) {
    const g = ctx.createLinearGradient(cx + dir * 70, 0, cx + dir * 330, 0);
    g.addColorStop(0, CRIMSON);
    g.addColorStop(1, `${CRIMSON}00`);
    ctx.fillStyle = g;
    ctx.fillRect(dir === -1 ? cx - 330 : cx + 70, dy, 260, 3);
  }
  ctx.fillStyle = CRIMSON;
  heart(ctx, cx, dy + 1, 44);

  // date and guest
  fit(ctx, date, f.body, "400", 52, 680);
  ctx.fillText(date, cx, 942);
  if (guest) {
    ctx.font = `400 44px ${f.body}`;
    ctx.fillText(invites, cx, 1018);
    fit(ctx, guest, f.body, "700", 86, 780);
    ctx.fillText(guest, cx, 1135, 780);
  }

  // QR on a white card
  const panel = 560;
  const px = cx - panel / 2;
  const py = guest ? 1220 : 1040;
  ctx.save();
  ctx.shadowColor = "#50202e16";
  ctx.shadowBlur = 20;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = "#ffffff";
  roundRect(ctx, px, py, panel, panel, 40);
  ctx.fill();
  ctx.restore();
  await drawQr(ctx, url, px + 20, py + 20, panel - 40);

  ctx.fillStyle = CRIMSON;
  fit(ctx, scan, f.body, "400", 40, 740);
  ctx.fillText(scan, cx, py + panel + 80);

  return canvas;
}

export async function renderCard(options: CardOptions): Promise<string> {
  return (await renderCardCanvas(options)).toDataURL("image/png");
}

export async function renderCardPng(options: CardOptions): Promise<Blob> {
  const canvas = await renderCardCanvas(options);
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("Could not export the card as a PNG"));
    }, "image/png");
  });
}

/** "Maly & Piseth" -> "invitation-Maly-Piseth.png" */
export function cardFileName(guest: string): string {
  const slug = guest.replace(/[\\/:*?"<>|&]+/g, " ").trim().replace(/\s+/g, "-").slice(0, 60);
  return slug ? `invitation-${slug}.png` : "invitation.png";
}
