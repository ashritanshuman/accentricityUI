"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBlogSectionsFeaturedBlogArticleGridSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBlogSectionsFeaturedBlogArticleGridSectionComponent({
  title = "Featured Blog Article Grid Section",
  label,
  accentColor,
  className,
}: PbBlogSectionsFeaturedBlogArticleGridSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="blog-sections"
      styleKey="featured-blog-article-grid-section"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
