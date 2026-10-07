"use client";

import { Button } from "./Button";
import { Container } from "./Container";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";

type CTABandProps = {
  title: string;
  subtitle?: string;
  buttonText: string;
  buttonHref: string;
  variant?: "primary" | "accent";
};

export function CTABand({
  title,
  subtitle,
  buttonText,
  buttonHref,
  variant = "primary",
}: CTABandProps) {
  const branded = variant === "accent";

  return (
    <section
      className={cn(
        "py-16 sm:py-20",
        branded ? "bg-brand-gradient" : "border-t border-border bg-surface"
      )}
    >
      <Container className="text-center">
        <Reveal>
          <h2
            className={cn(
              "font-serif text-3xl font-semibold sm:text-4xl",
              branded ? "text-white" : "text-foreground"
            )}
          >
            {title}
          </h2>
          {subtitle ? (
            <p
              className={cn(
                "mx-auto mt-4 max-w-2xl text-lg",
                branded ? "text-white/85" : "text-muted"
              )}
            >
              {subtitle}
            </p>
          ) : null}
          <div className="mt-8">
            <Button href={buttonHref} size="lg" variant={branded ? "inverse" : "primary"}>
              {buttonText}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
