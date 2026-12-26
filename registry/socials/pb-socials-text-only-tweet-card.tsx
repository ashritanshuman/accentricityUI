"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbSocialsTextOnlyTweetCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbSocialsTextOnlyTweetCardComponent({
  title = "Text Only Tweet Card",
  label,
  accentColor,
  className,
}: PbSocialsTextOnlyTweetCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="socials"
      styleKey="text-only-tweet-card"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
