"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { AnimatedCounter } from "@/components/motion/AnimatedCounter";

type StatBarProps = {
  label: string;
  value: number;
};

export function StatBar({ label, value }: StatBarProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref}>
      <div className="mb-2 flex items-end justify-between">
        <span className="font-semibold text-primary-light">{label}</span>
        <span className="text-2xl font-bold text-accent">
          <AnimatedCounter value={value} suffix="%" />
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-border">
        <motion.div
          className="h-full rounded-full bg-brand-gradient"
          initial={{ width: 0 }}
          animate={inView ? { width: `${value}%` } : { width: 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}
