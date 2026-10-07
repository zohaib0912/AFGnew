"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href?: string;
  variant?: "primary" | "secondary" | "outline" | "outlineLight" | "inverse" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  children: React.ReactNode;
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
};

const variants = {
  primary:
    "bg-brand-gradient text-white shadow-sm hover:brightness-105 hover:shadow-md",
  secondary: "bg-brand text-white hover:bg-brand/90",
  outline:
    "border-2 border-brand text-brand hover:bg-brand hover:text-white",
  outlineLight:
    "border-2 border-white text-white hover:bg-white hover:text-brand",
  inverse: "bg-white text-brand hover:bg-white/90",
  ghost: "text-brand hover:bg-surface",
};

const sizes = {
  sm: "rounded-full px-5 py-2 text-sm",
  md: "rounded-full px-6 py-3 text-sm",
  lg: "rounded-full px-8 py-3.5 text-base",
};

const MotionLink = motion.create(Link);

const interaction = {
  whileHover: { y: -1 },
  whileTap: { scale: 0.98 },
  transition: { type: "spring" as const, stiffness: 400, damping: 22 },
};

export function Button({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  type = "button",
  disabled,
  onClick,
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 font-semibold transition-[filter,box-shadow,colors] duration-200 disabled:cursor-not-allowed disabled:opacity-50",
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
    return (
      <MotionLink href={href} className={classes} {...interaction}>
        {children}
      </MotionLink>
    );
  }

  return (
    <motion.button
      type={type}
      className={classes}
      disabled={disabled}
      onClick={onClick}
      {...(disabled ? {} : interaction)}
    >
      {children}
    </motion.button>
  );
}
