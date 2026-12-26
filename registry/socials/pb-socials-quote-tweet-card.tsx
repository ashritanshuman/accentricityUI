"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbSocialsQuoteTweetCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbSocialsQuoteTweetCardComponent({
  title = "Quote Tweet Card",
  label,
  accentColor,
  className,
}: PbSocialsQuoteTweetCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="socials"
      styleKey="quote-tweet-card"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
