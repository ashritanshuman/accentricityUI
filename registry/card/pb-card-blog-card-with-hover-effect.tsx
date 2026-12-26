"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCardBlogCardWithHoverEffectComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCardBlogCardWithHoverEffectComponent({
  title = "Blog Card with Hover Effect",
  label,
  accentColor,
  className,
}: PbCardBlogCardWithHoverEffectComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="card"
      styleKey="blog-card-with-hover-effect"
      index={7}
      accentColor={accentColor}
      className={className}
    />
  );
}
