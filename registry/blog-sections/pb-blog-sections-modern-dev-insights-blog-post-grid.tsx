"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBlogSectionsModernDevInsightsBlogPostGridComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBlogSectionsModernDevInsightsBlogPostGridComponent({
  title = "Modern Dev Insights Blog Post Grid",
  label,
  accentColor,
  className,
}: PbBlogSectionsModernDevInsightsBlogPostGridComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="blog-sections"
      styleKey="modern-dev-insights-blog-post-grid"
      index={7}
      accentColor={accentColor}
      className={className}
    />
  );
}
