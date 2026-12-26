"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCtaCallToActionWithStarOnGithubComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCtaCallToActionWithStarOnGithubComponent({
  title = "Call to Action with Star on Github",
  label,
  accentColor,
  className,
}: PbCtaCallToActionWithStarOnGithubComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="cta"
      styleKey="call-to-action-with-star-on-github"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
