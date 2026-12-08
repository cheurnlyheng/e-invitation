"use client";

import type { CSSProperties } from "react";
import Image, { type StaticImageData } from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import roseSpray from "../../../public/ornaments/rose-spray.webp";
import sideCosmos from "../../../public/ornaments/side-cosmos.webp";
import sidePeony from "../../../public/ornaments/side-peony.webp";
import sideRanunculus from "../../../public/ornaments/side-ranunculus.webp";

const SIDE_FLOWERS = {
  cosmos: sideCosmos,
  peony: sidePeony,
  ranunculus: sideRanunculus,
};

/**
 * Where a decorative flower sits. left/top are CSS values relative to the
 * section ("107%", "80px"), width is a percentage of the section width, and
 * the picture is centred on that point before it is rotated / mirrored.
 */
type Place = {
  left: string;
  top: string;
  width: number;
  rotate?: number;
  flipX?: boolean;
  flipY?: boolean;
};

const SHADOW = "drop-shadow(rgba(78, 32, 43, 0.12) 3px 4px 3px)";

const centred = ({ rotate = 0, flipX, flipY }: Place) =>
  `translate(-50%, -50%) rotate(${rotate}deg)${flipX ? " scaleX(-1)" : ""}${flipY ? " scaleY(-1)" : ""}`;

function Pic({ src, className, style }: { src: StaticImageData; className: string; style: CSSProperties }) {
  return (
    <Image
      src={src}
      alt=""
      aria-hidden="true"
      unoptimized
      draggable={false}
      className={`pointer-events-none h-auto max-w-none object-contain ${className}`}
      style={style}
    />
  );
}

/** Large, almost invisible flower behind a section's content. */
export function GhostFlower(p: Place) {
  return (
    <Pic
      src={roseSpray}
      className="absolute -z-10"
      style={{ left: p.left, top: p.top, width: `${p.width}%`, transform: centred(p), opacity: 0.1 }}
    />
  );
}

/**
 * Corner flower that drifts with the page scroll: it is shifted by
 * scrollY * speed, so it moves a little faster or slower than the content.
 */
export function ParallaxFlower(p: Place & { variety: keyof typeof SIDE_FLOWERS; speed: number }) {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, (v) => v * p.speed);
  return (
    <motion.div
      className="pointer-events-none absolute"
      style={{ left: p.left, top: p.top, width: `${p.width}%`, zIndex: 1, y, willChange: "transform" }}
    >
      <Pic src={SIDE_FLOWERS[p.variety]} className="block w-full" style={{ transform: centred(p), filter: SHADOW }} />
    </motion.div>
  );
}
