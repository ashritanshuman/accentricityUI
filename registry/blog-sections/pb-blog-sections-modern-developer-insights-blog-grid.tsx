"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBlogSectionsModernDeveloperInsightsBlogGridComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBlogSectionsModernDeveloperInsightsBlogGridComponent({
  title = "Modern Developer Insights Blog Grid",
  label,
  accentColor,
  className,
}: PbBlogSectionsModernDeveloperInsightsBlogGridComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="blog-sections"
      styleKey="modern-developer-insights-blog-grid"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
