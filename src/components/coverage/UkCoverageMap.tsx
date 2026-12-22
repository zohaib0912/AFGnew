"use client";

import { useId, useState } from "react";
import { MapPin } from "lucide-react";
import {
  UK_MAP_VIEWBOX,
  ukMapPins,
  ukRegions,
  type UkRegion,
} from "@/data/uk-coverage";
import { cn } from "@/lib/utils";

const DEFAULT_REGION = "london-south-east";

type UkCoverageMapProps = {
  className?: string;
};

export function UkCoverageMap({ className }: UkCoverageMapProps) {
  const titleId = useId();
  const glowId = useId();
  const [activeId, setActiveId] = useState(DEFAULT_REGION);
  const active = ukRegions.find((r) => r.id === activeId) ?? ukRegions[0];

  if (!active) return null;

  return (
    <div
      className={cn(
        "grid overflow-hidden rounded-[1.75rem] border border-border/80 bg-card shadow-[0_20px_50px_-28px_rgba(11,31,58,0.2)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]",
        className
      )}
    >
      <div className="relative border-b border-border/80 bg-[#f4f6f8] p-5 sm:p-7 lg:border-b-0 lg:border-r">
        <p className="mb-3 text-center text-[11px] font-semibold uppercase tracking-[0.18em] text-accent sm:text-left">
          Full UK map · hover a region
        </p>

        <div className="mx-auto w-full max-w-[380px] sm:max-w-[420px]">
          <svg
            viewBox={UK_MAP_VIEWBOX}
            role="img"
            aria-labelledby={titleId}
            className="h-auto w-full"
          >
            <title id={titleId}>United Kingdom coverage map</title>
            <desc>
              Geographic map of Great Britain with ten Allied Force Group
              regions. Hover or focus a region to read its coverage details.
            </desc>

            <defs>
              <filter
                id={glowId}
                x="-80%"
                y="-80%"
                width="260%"
                height="260%"
              >
                <feGaussianBlur stdDeviation="2.4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {ukRegions.map((region) => (
              <RegionPath
                key={region.id}
                region={region}
                active={region.id === activeId}
                onActivate={() => setActiveId(region.id)}
              />
            ))}

            {ukMapPins.map((pin) => {
              const activePin = pin.regionId === activeId;
              return (
                <g
                  key={pin.id}
                  aria-hidden="true"
                  pointerEvents="none"
                  filter={`url(#${glowId})`}
                  opacity={activePin ? 1 : 0.72}
                >
                  <circle
                    cx={pin.x}
                    cy={pin.y}
                    r={pin.isHq ? 7 : 5}
                    fill={pin.isHq ? "#1e6fd9" : "#3fa9f5"}
                  />
                  <circle
                    cx={pin.x}
                    cy={pin.y}
                    r={pin.isHq ? 12 : 9}
                    fill="none"
                    stroke={pin.isHq ? "#1e6fd9" : "#3fa9f5"}
                    strokeWidth="1.75"
                    opacity="0.55"
                  />
                  <text
                    x={pin.x + (pin.isHq ? 14 : 11)}
                    y={pin.y + 3.5}
                    fill="#0b1f3a"
                    fontSize={pin.isHq ? 11 : 9.5}
                    fontWeight="700"
                    fontFamily="var(--font-sans), system-ui, sans-serif"
                    style={{ paintOrder: "stroke" }}
                    stroke="#f4f6f8"
                    strokeWidth="3"
                  >
                    {pin.label}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        <p className="mt-3 text-center text-xs leading-relaxed text-muted sm:text-left">
          Hover or tap any region. Blue pins mark key cities — HQ is Canary
          Wharf.
        </p>
      </div>

      <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Selected region
        </p>
        <h3 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {active.title}
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
          {active.description}
        </p>

        <div className="mt-6">
          <p className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-foreground/70">
            <MapPin className="h-3.5 w-3.5 text-accent" />
            Example locations
          </p>
          <ul className="flex flex-wrap gap-2">
            {active.cities.map((city) => (
              <li
                key={city}
                className="rounded-full border border-border bg-surface px-3 py-1.5 text-sm font-medium text-foreground"
              >
                {city}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-foreground/70">
            All ten regions
          </p>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {ukRegions.map((region) => (
              <li key={region.id}>
                <button
                  type="button"
                  onClick={() => setActiveId(region.id)}
                  onMouseEnter={() => setActiveId(region.id)}
                  className={cn(
                    "w-full rounded-xl border px-3 py-2.5 text-left text-xs font-semibold transition-colors sm:text-sm",
                    region.id === activeId
                      ? "border-accent bg-accent/10 text-accent"
                      : "border-border/80 bg-background text-foreground hover:border-accent/40 hover:bg-surface"
                  )}
                >
                  {region.shortLabel}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function RegionPath({
  region,
  active,
  onActivate,
}: {
  region: UkRegion;
  active: boolean;
  onActivate: () => void;
}) {
  return (
    <path
      d={region.path}
      role="button"
      tabIndex={0}
      aria-label={`${region.title}. ${region.cities.join(", ")}. ${region.description}`}
      aria-pressed={active}
      onMouseEnter={onActivate}
      onFocus={onActivate}
      onClick={onActivate}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onActivate();
        }
      }}
      className={cn(
        "cursor-pointer outline-none transition-[fill,stroke] duration-200",
        active
          ? "fill-[#1e6fd9] stroke-white stroke-[1.75]"
          : "fill-[#9aa3ad] stroke-white stroke-[1.5] hover:fill-[#7f8b97]"
      )}
    />
  );
}
