"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { cn } from "@/lib/utils";

export function offeringGridClass(count: number) {
  if (count <= 1) return "grid gap-5";
  if (count === 2) return "grid gap-5 sm:grid-cols-2";
  if (count === 3) return "grid gap-5 sm:grid-cols-2 lg:grid-cols-3";
  if (count === 4) return "grid gap-5 sm:grid-cols-2 lg:grid-cols-4";
  if (count === 5) return "grid gap-5 sm:grid-cols-2 lg:grid-cols-3";
  if (count === 6) return "grid gap-5 sm:grid-cols-2 lg:grid-cols-3";
  return "grid gap-5 sm:grid-cols-2 lg:grid-cols-3";
}

type OfferingCardItem = {
  title: string;
  description: string;
  href?: string;
  image: string;
};

export function ServiceOfferingsGrid({
  items,
  className,
}: {
  items: OfferingCardItem[];
  className?: string;
}) {
  return (
    <Stagger className={cn(offeringGridClass(items.length), className)} stagger={0.08}>
      {items.map((item) => {
        const card = (
          <article
            className={cn(
              "group flex h-full flex-col overflow-hidden rounded-2xl border border-border/80 bg-card shadow-[0_8px_24px_rgba(15,23,42,0.04)] transition-[transform,box-shadow,border-color] duration-300",
              item.href &&
                "hover:-translate-y-1.5 hover:border-accent/30 hover:shadow-[0_16px_40px_rgba(11, 31, 58,0.10)]"
            )}
          >
            <div className="relative h-40 overflow-hidden sm:h-44">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <h3 className="text-lg font-semibold leading-snug text-foreground transition-colors duration-300 group-hover:text-primary">
                {item.title}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
              {item.href ? (
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                  Learn more
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              ) : null}
            </div>
          </article>
        );

        return (
          <StaggerItem key={item.title} className="h-full">
            {item.href ? (
              <Link href={item.href} className="block h-full">
                {card}
              </Link>
            ) : (
              card
            )}
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
