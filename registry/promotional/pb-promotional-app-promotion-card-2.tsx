"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPromotionalAppPromotionCard2ComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPromotionalAppPromotionCard2Component({
  title = "App Promotion Card (Style 2)",
  label,
  accentColor,
  className,
}: PbPromotionalAppPromotionCard2ComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="promotional"
      styleKey="app-promotion-card"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
