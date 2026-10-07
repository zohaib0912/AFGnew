import Image from "next/image";
import { cn } from "@/lib/utils";

type SectorVisualProps = {
  image?: string;
  title: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

/**
 * Renders sector photography when we have a real image, or a branded
 * navy/electric-blue gradient panel with the sector name when we don't
 * (Logistics & Industrial, Vacant Property, Data Centres, Rail) — rather than
 * showing a mismatched stock photo.
 */
export function SectorVisual({
  image,
  title,
  className,
  sizes = "100vw",
  priority,
}: SectorVisualProps) {
  if (image) {
    return (
      <Image
        src={image}
        alt={title}
        fill
        priority={priority}
        sizes={sizes}
        className={cn("object-cover", className)}
      />
    );
  }

  return (
    <div
      className={cn(
        "absolute inset-0 flex items-end justify-start bg-[linear-gradient(135deg,var(--chrome)_0%,var(--brand-start)_55%,var(--brand-end)_100%)] p-5",
        className
      )}
      aria-hidden="true"
    >
      <span className="text-lg font-semibold leading-tight text-white/90 sm:text-xl">
        {title}
      </span>
    </div>
  );
}
