import React from "react";
import {
  BLOCK_REGISTRY,
  BlockType,
  HeroBlockProps,
  CTABlockProps,
  FeaturesBlockProps,
  TestimonialBlockProps,
} from "@repo/blocks";
import { Entry, EntrySkeletonType } from "contentful";

type BlockProps =
  | HeroBlockProps
  | CTABlockProps
  | FeaturesBlockProps
  | TestimonialBlockProps;

interface BlockRendererProps {
  blocks: Entry<EntrySkeletonType>[];
}

export function BlockRenderer({ blocks }: BlockRendererProps) {
  if (!blocks || blocks.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-gray-500">No blocks to display</p>
      </div>
    );
  }

  return (
    <>
      {blocks.map((block, index) => {
        const contentType = block.sys.contentType.sys.id as BlockType;
        const BlockComponent = BLOCK_REGISTRY[
          contentType
        ] as React.ComponentType<BlockProps>;

        if (!BlockComponent) {
          console.warn(`No component found for block type: ${contentType}`);
          return (
            <div
              key={block.sys.id}
              className="bg-yellow-50 border border-yellow-200 p-4 m-4"
            >
              <p className="text-yellow-800">
                Unknown block type: {contentType}
              </p>
            </div>
          );
        }

        // Pass all fields from Contentful as props
        return (
          <BlockComponent
            key={`${contentType}-${block.sys.id}-${index}`}
            {...(block.fields as unknown as BlockProps)}
          />
        );
      })}
    </>
  );
}
