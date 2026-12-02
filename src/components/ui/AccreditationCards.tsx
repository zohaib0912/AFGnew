import Image from "next/image";
import { cn } from "@/lib/utils";
import { accreditation } from "@/data/homepage";

type AccreditationCardsProps = {
  className?: string;
};

const VISIBLE = 5;
const GAP_REM = 1;

function AccreditationCard({
  logo,
}: {
  logo: (typeof accreditation.logos)[number];
}) {
  return (
    <article
      className="flex aspect-[5/3] shrink-0 flex-col items-center justify-center gap-1.5 rounded-xl border border-border/60 bg-white px-3 py-2 sm:rounded-[1.15rem] sm:px-4 sm:py-3"
      style={{
        width: `calc((100cqi - ${(VISIBLE - 1) * GAP_REM}rem) / ${VISIBLE})`,
      }}
      title={`${logo.name} — ${logo.caption}`}
    >
      <Image
        src={logo.src}
        alt={logo.alt}
        width={140}
        height={80}
        className="max-h-[58%] w-auto max-w-[82%] object-contain"
        sizes="(max-width: 640px) 18vw, 12vw"
      />
      <p className="line-clamp-2 px-0.5 text-center text-[9px] font-medium leading-tight text-muted sm:text-[10px]">
        {logo.caption}
      </p>
    </article>
  );
}

/** Seamless infinite loop — second set is for animation only, not a longer list. */
export function AccreditationCards({ className }: AccreditationCardsProps) {
  const logos = accreditation.logos;
  const track = [...logos, ...logos];

  return (
    <div
      className={cn(
        "@container relative w-full max-w-full overflow-hidden",
        className
      )}
      aria-label="Accreditations"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-background to-transparent sm:w-12" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-background to-transparent sm:w-12" />

      <div
        className="flex w-max max-w-none animate-marquee-rtl motion-reduce:animate-none motion-reduce:justify-center motion-reduce:w-full"
        style={{ gap: `${GAP_REM}rem` }}
      >
        {track.map((logo, index) => (
          <AccreditationCard key={`${logo.src}-${index}`} logo={logo} />
        ))}
      </div>
    </div>
  );
}
