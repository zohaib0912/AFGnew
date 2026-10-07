"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type CardProps = {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  id?: string;
};

export function Card({ children, className, hover = true, id }: CardProps) {
  return (
    <motion.div
      id={id}
      className={cn(
        "rounded-2xl border border-border bg-card p-6 shadow-sm",
        hover && "hover:shadow-xl",
        className
      )}
      whileHover={
        hover
          ? { y: -8, transition: { type: "spring", stiffness: 300, damping: 20 } }
          : undefined
      }
    >
      {children}
    </motion.div>
  );
}
