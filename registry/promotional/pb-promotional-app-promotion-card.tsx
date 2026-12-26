"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPromotionalAppPromotionCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPromotionalAppPromotionCardComponent({
  title = "App Promotion Card",
  label,
  accentColor,
  className,
}: PbPromotionalAppPromotionCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="promotional"
      styleKey="app-promotion-card"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
