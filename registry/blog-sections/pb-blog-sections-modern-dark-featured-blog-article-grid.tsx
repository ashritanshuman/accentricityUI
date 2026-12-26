"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBlogSectionsModernDarkFeaturedBlogArticleGridComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBlogSectionsModernDarkFeaturedBlogArticleGridComponent({
  title = "Modern Dark Featured Blog Article Grid",
  label,
  accentColor,
  className,
}: PbBlogSectionsModernDarkFeaturedBlogArticleGridComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="blog-sections"
      styleKey="modern-dark-featured-blog-article-grid"
      index={8}
      accentColor={accentColor}
      className={className}
    />
  );
}
