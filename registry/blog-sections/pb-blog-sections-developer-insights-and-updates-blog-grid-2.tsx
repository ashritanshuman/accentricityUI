"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBlogSectionsDeveloperInsightsAndUpdatesBlogGrid2ComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBlogSectionsDeveloperInsightsAndUpdatesBlogGrid2Component({
  title = "Developer Insights and Updates Blog Grid",
  label,
  accentColor,
  className,
}: PbBlogSectionsDeveloperInsightsAndUpdatesBlogGrid2ComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="blog-sections"
      styleKey="developer-insights-and-updates-blog-grid"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
