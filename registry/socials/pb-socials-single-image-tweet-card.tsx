"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbSocialsSingleImageTweetCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbSocialsSingleImageTweetCardComponent({
  title = "Single Image Tweet Card",
  label,
  accentColor,
  className,
}: PbSocialsSingleImageTweetCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="socials"
      styleKey="single-image-tweet-card"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
