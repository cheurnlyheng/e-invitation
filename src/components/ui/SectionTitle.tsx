import type { ReactNode } from "react";
import { PILL_PATH } from "@/lib/title-frame";

function pillImage(stroke: string, fill = "none") {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="314.254" height="53.2163" viewBox="0 0 314.254 53.2163" preserveAspectRatio="none" fill="${fill}"><path d="${PILL_PATH}" stroke="${stroke}" stroke-width="2" stroke-miterlimit="10"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

const PILL_IMAGE = pillImage("#eab66e");
const PILL_MASK = pillImage("white", "white");

/** Section heading in the notched pill. `small` is the slightly smaller venue variant. */
export function SectionTitle({ children, small = false }: { children: ReactNode; small?: boolean }) {
  const size = small ? "text-[18px] md:text-[22px]" : "text-[20px] md:text-[24px]";
  const Tag = small ? "h3" : "h2";
  return (
    <Tag
      className={`relative z-10 mx-auto flex w-full max-w-[400px] items-center justify-center border border-transparent px-4 py-[14px] text-center font-tnr font-bold uppercase text-[var(--light-gold)] ${size}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-leaf"
        style={{
          backgroundImage: `${PILL_IMAGE}, linear-gradient(#2f071d35, #2f071d35), var(--embossed-stars)`,
          backgroundPosition: "center",
          backgroundSize: "100% 100%, 100% 100%, 66px auto",
          backgroundRepeat: "no-repeat, no-repeat, repeat",
          maskImage: PILL_MASK,
          maskSize: "100% 100%",
        }}
      />
      <span dir="auto">{children}</span>
    </Tag>
  );
}
