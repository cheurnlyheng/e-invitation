"use client";

import { invitation, type ScheduleItem } from "@/config/invitation";
import { ui } from "@/config/strings";
import { num } from "@/lib/format";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { useT } from "./context";

function Row({ item, first, last }: { item: ScheduleItem; first: boolean; last: boolean }) {
  const { lang, t } = useT();
  const [h, m] = item.time.split(":");
  // the vertical rule runs from this dot to the next row's dot (and from the previous one)
  const line = `absolute left-1/2 w-px -translate-x-1/2 bg-leaf ${first ? "top-1/2" : "-top-8 md:-top-10"} ${last ? "bottom-1/2" : "-bottom-8 md:-bottom-10"}`;

  return (
    <li className="contents">
      <span className="pt-0.5 text-right text-[16px] leading-snug tracking-wide text-leaf tabular-nums md:text-[17px]">
        {num(h, lang)}:{num(m, lang)}
      </span>
      <span aria-hidden="true" className="relative flex items-center justify-center self-stretch">
        <span className={line} />
        <span className="relative block size-2.5 rounded-full bg-leaf" style={{ boxShadow: "color-mix(in srgb, var(--leaf) 13%, transparent) 0 0 0 2px" }} />
      </span>
      <span className="pt-0.5 text-start text-[13px] leading-snug text-leaf md:text-[15px]">
        <span>{t(item.label)}</span>
      </span>
    </li>
  );
}

/** Vertical timeline of the wedding day. */
export function Schedule() {
  const { t } = useT();
  const items = invitation.schedule;

  return (
    <section className="relative isolate flex w-full flex-col items-center">
      <div className="relative z-10 flex w-full flex-col items-center gap-8 px-4 sm:px-6 md:gap-10">
        <SectionTitle>{t(ui.schedule.title)}</SectionTitle>
        <ol className="relative mx-auto grid w-full max-w-[460px] grid-cols-[minmax(0,1fr)_16px_minmax(0,1.5fr)] items-center gap-x-4 gap-y-8 font-tnr md:grid-cols-[minmax(0,1fr)_16px_minmax(0,1fr)] md:gap-x-8 md:gap-y-10">
          {items.map((item, i) => (
            <Row key={item.time + i} item={item} first={i === 0} last={i === items.length - 1} />
          ))}
        </ol>
      </div>
    </section>
  );
}
