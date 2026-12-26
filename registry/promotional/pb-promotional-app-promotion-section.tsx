"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPromotionalAppPromotionSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPromotionalAppPromotionSectionComponent({
  title = "App Promotion Section",
  label,
  accentColor,
  className,
}: PbPromotionalAppPromotionSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="promotional"
      styleKey="app-promotion-section"
      index={6}
      accentColor={accentColor}
      className={className}
    />
  );
}
