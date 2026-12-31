"use client";

import Image from "next/image";
import { invitation } from "@/config/invitation";
import { ui } from "@/config/strings";
import { Blossoms } from "@/components/decor/Blossoms";
import { formatDateRange } from "@/lib/format";
import { HERO_CLIP_PATH } from "./hero-clip";
import { useT } from "./context";

const CLIP_ID = "hero-clip";

/** SVG definition of the hero photo's outline; render once per page. */
export function HeroClipDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" className="pointer-events-none absolute">
      <defs>
        <clipPath id={CLIP_ID} clipPathUnits="objectBoundingBox">
          <path d={HERO_CLIP_PATH} />
        </clipPath>
      </defs>
    </svg>
  );
}

export function Header({ opened }: { opened: boolean }) {
  const { lang, t } = useT();
  const { groom, bride } = invitation.couple;
  const hero = invitation.photos.hero;
  // Request enough pixels for both the frame's cover crop and the portrait zoom.
  const cropScale = hero.zoom * Math.max(1, (hero.width * 1142) / (hero.height * 724));
  const heroSizes = `(min-width: 425px) ${Math.ceil(385 * cropScale)}px, calc(${(100 * cropScale).toFixed(2)}vw - ${(40 * cropScale).toFixed(2)}px)`;

  return (
    <header className="invitation-hero relative z-20 flex w-full flex-col items-center px-5 pb-12 pt-18 text-center sm:px-9 sm:pb-14">
      {opened && <Blossoms count={8} seed={27} />}
      <div className="relative z-10 flex w-full flex-col items-center">
        <p className="font-tnr text-sm uppercase tracking-[0.18em] km:tracking-normal sm:text-base">{t(ui.card.eyebrow)}</p>
        <h1 className="mt-3 font-names text-[clamp(2rem,8vw,4rem)] leading-tight km:leading-relaxed">
          {t(groom.name)} <span className="font-amp">&amp;</span> {t(bride.name)}
        </h1>
        <p className="mt-2 font-lora text-sm sm:text-base">
          {formatDateRange(invitation.schedule[0].date, invitation.schedule[1].date, lang)}
        </p>

        <div className="relative mt-7 aspect-[724/1142] w-full max-w-[385px]">
          <div className="absolute inset-0" style={{ clipPath: `url(#${CLIP_ID})` }}>
            <Image
              src={hero.src}
              alt=""
              fill
              sizes={heroSizes}
              className="object-cover"
              style={{ transform: `scale(${hero.zoom})`, transformOrigin: hero.origin }}
            />
            <svg aria-hidden="true" viewBox="0 0 1 1" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full">
              <path d={HERO_CLIP_PATH} fill="none" stroke="var(--gold)" strokeWidth="5" vectorEffect="non-scaling-stroke" />
            </svg>
          </div>
        </div>
      </div>
    </header>
  );
}
