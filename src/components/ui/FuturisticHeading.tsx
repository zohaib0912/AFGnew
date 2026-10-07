import { cn } from "@/lib/utils";

type FuturisticHeadingProps = {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
};

export function FuturisticHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light = false,
  className,
}: FuturisticHeadingProps) {
  return (
    <div
      className={cn(
        "mb-14 max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-4 flex items-center gap-3",
            align === "center" && "justify-center"
          )}
        >
          <span className="h-px w-8 bg-brand-gradient" />
          <p
            className={cn(
              "font-mono text-xs font-semibold uppercase tracking-[0.25em]",
              light ? "text-accent-light" : "text-accent"
            )}
          >
            {eyebrow}
          </p>
          <span className="h-px w-8 bg-brand-gradient" />
        </div>
      )}
      <h2
        className={cn(
          "text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl",
          light ? "text-white" : "text-primary"
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 text-lg leading-relaxed",
            light ? "text-muted-light" : "text-muted"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
