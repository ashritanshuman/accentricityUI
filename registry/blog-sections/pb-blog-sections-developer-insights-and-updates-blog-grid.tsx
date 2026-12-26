"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBlogSectionsDeveloperInsightsAndUpdatesBlogGridComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBlogSectionsDeveloperInsightsAndUpdatesBlogGridComponent({
  title = "Developer Insights And Updates Blog Grid",
  label,
  accentColor,
  className,
}: PbBlogSectionsDeveloperInsightsAndUpdatesBlogGridComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="blog-sections"
      styleKey="developer-insights-and-updates-blog-grid"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
