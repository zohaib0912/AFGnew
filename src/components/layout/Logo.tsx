import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

export const LOGO_SRC = "/images/logo.webp";
export const LOGO_WHITE_SRC = "/images/logo-white.webp";

const LOGO_SIZE = { width: 560, height: 197 } as const;
const LOGO_WHITE_SIZE = { width: 560, height: 221 } as const;

type LogoProps = {
  className?: string;
  height?: number;
  variant?: "default" | "white";
  blend?: boolean;
};

export function Logo({
  className,
  height = 48,
  variant = "default",
  blend = false,
}: LogoProps) {
  const isWhite = variant === "white";
  const intrinsic = isWhite ? LOGO_WHITE_SIZE : LOGO_SIZE;
  const width = Math.round((intrinsic.width / intrinsic.height) * height);

  return (
    <Link
      href="/"
      className={cn("inline-flex shrink-0 items-center bg-transparent", className)}
    >
      <Image
        src={isWhite ? LOGO_WHITE_SRC : LOGO_SRC}
        alt="Allied Force Group — Facilities Management"
        width={width}
        height={height}
        priority
        className={cn(
          "h-auto w-auto max-w-[200px] object-contain [transform:translateZ(0)] sm:max-w-[240px] md:max-w-[280px]",
          blend && !isWhite && "mix-blend-lighten"
        )}
        style={{ height, maxHeight: height, width: "auto" }}
      />
    </Link>
  );
}
