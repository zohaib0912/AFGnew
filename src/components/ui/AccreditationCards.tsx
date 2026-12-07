import type { CSSProperties } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { accreditation } from "@/data/homepage";

type AccreditationCardsProps = {
  className?: string;
};

const GAP_REM = 1;
/** How many cards should fit in the viewport on large screens. */
const VISIBLE = 3;
/** Enough repeats so one half of the track always covers the viewport. */
const MIN_SET_SIZE = 6;

function buildLoopSet(logos: typeof accreditation.logos) {
  if (logos.length === 0) return [];
  const copies = Math.max(2, Math.ceil(MIN_SET_SIZE / logos.length));
  return Array.from({ length: copies }, () => logos).flat();
}

function AccreditationCard({
  logo,
}: {
  logo: (typeof accreditation.logos)[number];
}) {
  return (
    <article
      className="flex aspect-[5/3] w-[min(14rem,calc((100cqi-(var(--acc-gaps))*1rem)/var(--acc-visible)))] shrink-0 flex-col items-center justify-center gap-1.5 rounded-xl border border-border/60 bg-white px-3 py-2 sm:rounded-[1.15rem] sm:px-4 sm:py-3"
      title={`${logo.name} — ${logo.caption}`}
    >
      <Image
        src={logo.src}
        alt={logo.alt}
        width={140}
        height={80}
        className="max-h-[58%] w-auto max-w-[82%] object-contain"
        sizes="(max-width: 640px) 40vw, 14rem"
      />
      <p className="line-clamp-2 px-0.5 text-center text-[9px] font-medium leading-tight text-muted sm:text-[10px]">
        {logo.caption}
      </p>
    </article>
  );
}

/** Seamless infinite loop — second set is for animation only. */
export function AccreditationCards({ className }: AccreditationCardsProps) {
  const set = buildLoopSet(accreditation.logos);
  const track = [...set, ...set];

  return (
    <div
      className={cn(
        "@container relative w-full max-w-full overflow-hidden",
        className
      )}
      style={
        {
          "--acc-visible": VISIBLE,
          "--acc-gaps": VISIBLE - 1,
        } as CSSProperties
      }
      aria-label="Accreditations"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-background to-transparent sm:w-12" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-background to-transparent sm:w-12" />

      <div
        className="flex w-max max-w-none animate-marquee-rtl will-change-transform motion-reduce:animate-none motion-reduce:w-full motion-reduce:justify-center motion-reduce:flex-wrap"
        style={{ gap: `${GAP_REM}rem` }}
      >
        {track.map((logo, index) => (
          <AccreditationCard key={`${logo.src}-${index}`} logo={logo} />
        ))}
      </div>
    </div>
  );
}
