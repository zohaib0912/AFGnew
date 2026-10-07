import { cn } from "@/lib/utils";

type GlassPanelProps = {
  children: React.ReactNode;
  className?: string;
  variant?: "dark" | "light";
  glow?: "security" | "cleaning" | "reception" | "brand" | "none";
};

const glowMap = {
  security: "service-glow-security",
  cleaning: "service-glow-cleaning",
  reception: "service-glow-reception",
  brand: "glow-border",
  none: "",
};

export function GlassPanel({
  children,
  className,
  variant = "light",
  glow = "none",
}: GlassPanelProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl",
        variant === "dark" ? "glass-panel" : "glass-panel-light",
        glow !== "none" && glow !== "brand" && glowMap[glow],
        glow === "brand" && "glow-border",
        className
      )}
    >
      {children}
    </div>
  );
}
