"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbPricingAiPricingPlanSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbPricingAiPricingPlanSectionComponent({
  title = "AI Pricing Plan Section",
  label,
  accentColor,
  className,
}: PbPricingAiPricingPlanSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="pricing"
      styleKey="ai-pricing-plan-section"
      index={14}
      accentColor={accentColor}
      className={className}
    />
  );
}
