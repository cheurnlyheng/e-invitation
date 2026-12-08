import type { ReactNode } from "react";

// Use the same outline for the gold frame and the mask that clips its pattern.
const PILL_PATH =
  "M304.822 9.61606C304.793 4.85174 301 1 296.332 1H17.9225C13.254 1 9.46125 4.85174 9.43226 9.61606C4.76958 9.64568 1 13.5211 1 18.2914V34.925C1 39.6952 4.76958 43.5707 9.43226 43.6003C9.46125 48.3646 13.254 52.2163 17.9225 52.2163H296.332C301 52.2163 304.793 48.3646 304.822 43.6003C309.485 43.5707 313.254 39.6952 313.254 34.925V18.2914C313.254 13.5211 309.485 9.64568 304.822 9.61606Z";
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
