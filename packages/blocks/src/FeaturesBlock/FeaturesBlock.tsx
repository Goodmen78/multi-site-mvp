import React from "react";
import { Zap, Shield, Headphones, Star } from "lucide-react";

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export interface FeaturesBlockProps {
  title: string;
  subtitle?: string;
  features: Feature[];
}

const iconMap: Record<string, any> = {
  zap: Zap,
  shield: Shield,
  headphones: Headphones,
  star: Star,
};

export function FeaturesBlock({
  title,
  subtitle,
  features,
}: FeaturesBlockProps) {
  return (
    <div className="flex items-center justify-center py-12">
      <div>
        <h2 className="text-4xl sm:text-5xl font-semibold tracking-tight text-center">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-4 text-xl text-center text-foreground/80">
            {subtitle}
          </p>
        )}
        <div className="mt-10 sm:mt-16 flex  p-4">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon] || Star;
            return (
              <div
                key={index}
                className="flex flex-col border rounded-xl py-6 px-5"
              >
                <div className="w-min h-min p-4 bg-amber-100 rounded-full">
                  <Icon className="size-5" />
                </div>
                <span className="text-lg font-semibold">{feature.title}</span>
                <p className="mt-1 text-foreground/80 text-[15px]">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
