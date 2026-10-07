"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { ElementType, ReactNode } from "react";

type Direction = "up" | "down" | "left" | "right" | "none";

type RevealProps = {
  children: ReactNode;
  direction?: Direction;
  delay?: number;
  duration?: number;
  distance?: number;
  once?: boolean;
  className?: string;
  as?: "div" | "section" | "span" | "li" | "article";
  trigger?: "view" | "load";
};

const offset = (direction: Direction, distance: number) => {
  switch (direction) {
    case "up":
      return { y: distance };
    case "down":
      return { y: -distance };
    case "left":
      return { x: distance };
    case "right":
      return { x: -distance };
    default:
      return {};
  }
};

export function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 0.65,
  distance = 28,
  once = true,
  className,
  as = "div",
  trigger = "view",
}: RevealProps) {
  const reduceMotion = useReducedMotion();
  const Tag = as as ElementType;

  if (reduceMotion) {
    return <Tag className={className}>{children}</Tag>;
  }

  const MotionTag = motion[as];
  const variants: Variants = {
    hidden: { opacity: 0, ...offset(direction, distance) },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      {...(trigger === "view"
        ? {
            whileInView: "visible",
            // Lenient root so first paint / late image loads still reveal content
            viewport: { once, margin: "0px 0px -8% 0px", amount: 0.05 },
          }
        : { animate: "visible" })}
    >
      {children}
    </MotionTag>
  );
}
