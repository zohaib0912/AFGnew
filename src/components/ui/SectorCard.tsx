import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Sector } from "@/data/sectors";
import { SectorVisual } from "@/components/sector/SectorVisual";

export function SectorCard({ sector }: { sector: Sector }) {
  return (
    <Link
      href={`/sectors/${sector.slug}`}
      className="group relative block aspect-[4/3] overflow-hidden rounded-2xl transition-transform duration-300 hover:-translate-y-1.5"
    >
      <SectorVisual
        image={sector.image}
        title={sector.title}
        sizes="(max-width: 768px) 100vw, 33vw"
        className="transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/10 transition-colors duration-300 group-hover:from-black/80" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
        <h3 className="font-serif text-2xl font-semibold">{sector.title}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-white/85">{sector.description}</p>
        <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold">
          Explore
          <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
