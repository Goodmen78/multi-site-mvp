import React from "react";
import { Star } from "lucide-react";
import { Card, CardContent } from "@repo/ui";

export interface TestimonialBlockProps {
  quote: string;
  authorName: string;
  authorTitle?: string;
  authorImage?: {
    fields: {
      file: {
        url: string;
      };
      title: string;
    };
  };
  rating?: number;
}

export function TestimonialBlock({
  quote,
  authorName,
  authorTitle,
  authorImage,
  rating = 5,
}: TestimonialBlockProps) {
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <Card className="border-2">
          <CardContent className="p-8 md:p-12">
            <div className="flex gap-1 mb-6">
              {[...Array(rating)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-yellow-400 text-yellow-400"
                />
              ))}
            </div>

            <blockquote className="text-2xl md:text-3xl mb-8 font-medium leading-relaxed">
              "{quote}"
            </blockquote>

            <div className="flex items-center gap-4">
              <div className="relative flex size-16 shrink-0 overflow-hidden rounded-full bg-muted p-4">
                {authorImage ? (
                  <img
                    src={`https:${authorImage.fields.file.url}`}
                    alt={authorImage.fields.title}
                    className="aspect-square size-full object-cover"
                  />
                ) : (
                  <div className="flex size-full items-center justify-center text-lg font-semibold p-4">
                    {getInitials(authorName)}
                  </div>
                )}
              </div>
              <div>
                <div className="font-semibold text-lg">{authorName}</div>
                {authorTitle && (
                  <div className="text-muted-foreground">{authorTitle}</div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
