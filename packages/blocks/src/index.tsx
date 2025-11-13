import { HeroBlock, type HeroBlockProps } from "./HeroBlock/HeroBlock";
import { CTABlock, type CTABlockProps } from "./CTABlock/CTABlock";
import {
  FeaturesBlock,
  type FeaturesBlockProps,
} from "./FeaturesBlock/FeaturesBlock";
import {
  TestimonialBlock,
  type TestimonialBlockProps,
} from "./TestimonialBlock/TestimonialBlock";

export const BLOCK_REGISTRY = {
  heroBlock: HeroBlock,
  ctaBlock: CTABlock,
  featuresBlock: FeaturesBlock,
  testimonialBlock: TestimonialBlock,
} as const;

export type BlockType = keyof typeof BLOCK_REGISTRY;

export type {
  HeroBlockProps,
  CTABlockProps,
  FeaturesBlockProps,
  TestimonialBlockProps,
};

export { HeroBlock, CTABlock, FeaturesBlock, TestimonialBlock };
