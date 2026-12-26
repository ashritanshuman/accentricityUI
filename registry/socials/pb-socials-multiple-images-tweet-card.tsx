"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbSocialsMultipleImagesTweetCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbSocialsMultipleImagesTweetCardComponent({
  title = "Multiple Images Tweet Card",
  label,
  accentColor,
  className,
}: PbSocialsMultipleImagesTweetCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="socials"
      styleKey="multiple-images-tweet-card"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
