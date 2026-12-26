"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCardBlogCardComponentComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCardBlogCardComponentComponent({
  title = "Blog Card Component",
  label,
  accentColor,
  className,
}: PbCardBlogCardComponentComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="card"
      styleKey="blog-card-component"
      index={9}
      accentColor={accentColor}
      className={className}
    />
  );
}
