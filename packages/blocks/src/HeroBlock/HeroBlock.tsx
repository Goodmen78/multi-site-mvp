import React from "react";
import { Button } from "@repo/ui";

export interface HeroBlockProps {
  heading: string;
  subheading?: string;
  ctaText?: string;
  ctaLink?: string;
  backgroundImage?: {
    fields: {
      file: {
        url: string;
      };
      title: string;
    };
  };
  alignment?: "left" | "center" | "right";
}

export function HeroBlock({
  heading,
  subheading,
  ctaText,
  ctaLink,
  backgroundImage,
  alignment = "center",
}: HeroBlockProps) {
  const alignmentClasses = {
    left: "text-left items-start",
    center: "text-center items-center",
    right: "text-right items-end",
  };

  return (
    <section className="relative min-h-[500px] flex items-center justify-center g-linear-to-br from-blue-600 to-purple-700">
      {backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(https:${backgroundImage.fields.file.url})`,
          }}
        >
          <div className="absolute inset-0 bg-black/40" />
        </div>
      )}

      <div
        className={`relative z-10 container mx-auto px-4 flex flex-col ${alignmentClasses[alignment]} max-w-4xl`}
      >
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
          {heading}
        </h1>

        {subheading && (
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl drop-shadow">
            {subheading}
          </p>
        )}

        {ctaText && ctaLink && (
          <Button asChild size="lg" className="shadow-lg">
            <a href={ctaLink}>{ctaText}</a>
          </Button>
        )}
      </div>
    </section>
  );
}
