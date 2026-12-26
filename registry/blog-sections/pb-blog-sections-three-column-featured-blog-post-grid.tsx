"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBlogSectionsThreeColumnFeaturedBlogPostGridComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBlogSectionsThreeColumnFeaturedBlogPostGridComponent({
  title = "Three Column Featured Blog Post Grid",
  label,
  accentColor,
  className,
}: PbBlogSectionsThreeColumnFeaturedBlogPostGridComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="blog-sections"
      styleKey="three-column-featured-blog-post-grid"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
