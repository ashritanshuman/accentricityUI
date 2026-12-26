"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbSocialsVideoTweetCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbSocialsVideoTweetCardComponent({
  title = "Video Tweet Card",
  label,
  accentColor,
  className,
}: PbSocialsVideoTweetCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="socials"
      styleKey="video-tweet-card"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
