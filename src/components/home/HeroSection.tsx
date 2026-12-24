"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useReducedMotion } from "motion/react";
import { Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { homeHero } from "@/data/home";
import { mediaAlt } from "@/data/media";
import { siteConfig, telHref } from "@/data/site";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";

function shouldSkipVideo(): boolean {
  if (typeof navigator === "undefined") return false;
  const connection = (
    navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }
  ).connection;
  if (connection?.saveData) return true;
  if (connection?.effectiveType === "slow-2g" || connection?.effectiveType === "2g") {
    return true;
  }
  return false;
}

function HeroVideo({ src, poster }: { src: string; poster: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (shouldSkipVideo()) return;

    let cancelled = false;
    let idleId: number | undefined;
    let timeoutId: ReturnType<typeof setTimeout> | undefined;

    const enable = () => {
      if (!cancelled) setReady(true);
    };

    const ric = window.requestIdleCallback;
    if (typeof ric === "function") {
      idleId = ric(enable, { timeout: 1800 });
    } else {
      timeoutId = setTimeout(enable, 900);
    }

    return () => {
      cancelled = true;
      if (idleId !== undefined && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (timeoutId !== undefined) clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    const video = videoRef.current;
    if (!video) return;
    video.play().catch(() => {
      // Autoplay can be blocked; poster image remains visible underneath.
    });
  }, [ready]);

  if (!ready) return null;

  return (
    <video
      ref={videoRef}
      className="absolute inset-0 h-full w-full object-cover"
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      poster={poster}
      aria-hidden
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-x-clip px-0 pt-[5.75rem] sm:px-4 sm:pt-28 md:pt-32 lg:px-5">
      <div className="relative isolate min-h-[min(72svh,640px)] overflow-hidden rounded-none bg-chrome sm:min-h-[calc(100svh-7.5rem)] sm:rounded-[1.75rem] lg:rounded-[2rem]">
        <div className="absolute inset-0 overflow-hidden rounded-[inherit] bg-chrome">
          <Image
            src={homeHero.image}
            alt={mediaAlt[homeHero.image] ?? ""}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          {homeHero.video && !reduceMotion ? (
            <HeroVideo src={homeHero.video} poster={homeHero.image} />
          ) : null}
        </div>
        <div
          className="absolute inset-0 rounded-[inherit]"
          style={{ background: "rgba(11, 31, 58, 0.7)" }}
        />
        <div className="relative z-10 flex min-h-[min(72svh,640px)] items-center justify-center px-4 py-12 text-center sm:min-h-[calc(100svh-7.5rem)] sm:px-10 sm:py-16 lg:px-16">
          <Stagger
            className="mx-auto w-full max-w-4xl text-white"
            trigger="load"
            stagger={0.12}
            delayChildren={0.2}
          >
            <StaggerItem>
              <p className="mb-4 inline-flex max-w-full rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] sm:mb-5 sm:px-4 sm:text-xs sm:tracking-[0.18em]">
                {homeHero.eyebrow}
              </p>
            </StaggerItem>
            <StaggerItem>
              <h1 className="px-0 font-serif text-[1.65rem] font-semibold leading-[1.18] sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
                {homeHero.titleLead}{" "}
                <span className="text-accent-light">{homeHero.titleAccent}</span>
              </h1>
            </StaggerItem>
            <StaggerItem>
              <p className="mx-auto mt-4 hidden max-w-2xl text-sm leading-relaxed text-white/85 sm:mt-6 sm:block sm:text-base md:text-lg">
                {homeHero.description}
              </p>
            </StaggerItem>
            <StaggerItem>
              <div className="mt-6 flex w-full flex-col items-stretch justify-center gap-2.5 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                <Button
                  href="/request-a-quote"
                  size="sm"
                  className="w-full px-4 sm:w-auto sm:px-8 sm:py-3.5 sm:text-base"
                >
                  Discuss Your Requirements
                </Button>
                <Button
                  href="/services"
                  variant="outlineLight"
                  size="sm"
                  className="w-full px-4 sm:w-auto sm:px-8 sm:py-3.5 sm:text-base"
                >
                  Our Services
                </Button>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="mt-6 flex flex-col items-center justify-center gap-2 text-xs text-white/85 sm:mt-8 sm:flex-row sm:flex-wrap sm:gap-5 sm:text-sm">
                <span className="text-center leading-snug">
                  Based in London
                </span>
                <a
                  href={telHref(siteConfig.phoneAlt)}
                  className="inline-flex flex-wrap items-center justify-center gap-1.5 font-semibold"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  <span>{siteConfig.phoneAlt}</span>
                  <span className="font-medium opacity-90">{siteConfig.phoneAltLabel}</span>
                </a>
              </div>
            </StaggerItem>
          </Stagger>
        </div>
      </div>
    </section>
  );
}
