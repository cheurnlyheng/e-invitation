"use client";

import { invitation, type ScheduleItem } from "@/config/invitation";
import { ui } from "@/config/strings";
import { formatDate, num } from "@/lib/format";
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

/** A separate timeline for each day of the wedding. */
export function Schedule() {
  const { lang, t } = useT();

  return (
    <section className="relative isolate flex w-full flex-col items-center">
      <div className="relative z-10 flex w-full flex-col items-center gap-8 px-4 sm:px-6 md:gap-10">
        <SectionTitle>{t(ui.schedule.title)}</SectionTitle>
        {invitation.schedule.map(({ date, items }, day) => (
          <div key={date} className="w-full max-w-[460px] space-y-6 md:space-y-8">
            <h3 className="text-center font-tnr text-base font-semibold text-leaf md:text-lg">
              {t(ui.schedule.day)}{num(day + 1, lang)} · <time dateTime={date}>{formatDate(date, lang)}</time>
            </h3>
            <ol className="mx-auto grid grid-cols-[3.5rem_16px_minmax(0,1fr)] items-center gap-x-3 gap-y-8 font-tnr md:grid-cols-[5rem_16px_minmax(0,1fr)] md:gap-x-6 md:gap-y-10">
              {items.map((item, i) => (
                <Row key={item.time} item={item} first={i === 0} last={i === items.length - 1} />
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
