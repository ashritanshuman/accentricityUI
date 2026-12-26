"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCtaStarOnGithubCtaComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCtaStarOnGithubCtaComponent({
  title = "Star on Github CTA",
  label,
  accentColor,
  className,
}: PbCtaStarOnGithubCtaComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="cta"
      styleKey="star-on-github-cta"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
