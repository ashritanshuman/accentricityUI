"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBlogSectionsModernDarkBlogPostGridSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBlogSectionsModernDarkBlogPostGridSectionComponent({
  title = "Modern Dark Blog Post Grid Section",
  label,
  accentColor,
  className,
}: PbBlogSectionsModernDarkBlogPostGridSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="blog-sections"
      styleKey="modern-dark-blog-post-grid-section"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
