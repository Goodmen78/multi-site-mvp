import React from "react";
import { Button } from "@repo/ui";

export interface CTABlockProps {
  title: string;
  description?: string;
  buttonText: string;
  buttonLink: string;
  variant?: "primary" | "secondary" | "outline";
}

export function CTABlock({
  title,
  description,
  buttonText,
  buttonLink,
  variant = "primary",
}: CTABlockProps) {
  const buttonVariant = variant === "primary" ? "default" : variant;

  return (
    <section className="py-16 px-4 bg-muted/50">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>

        {description && (
          <p className="text-xl text-muted-foreground mb-8">{description}</p>
        )}

        <Button asChild size="lg" variant={buttonVariant} className="p-4">
          <a href={buttonLink}>{buttonText}</a>
        </Button>
      </div>
    </section>
  );
}
