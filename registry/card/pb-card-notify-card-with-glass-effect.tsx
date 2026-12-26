"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCardNotifyCardWithGlassEffectComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCardNotifyCardWithGlassEffectComponent({
  title = "Notify Card with Glass Effect",
  label,
  accentColor,
  className,
}: PbCardNotifyCardWithGlassEffectComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="card"
      styleKey="notify-card-with-glass-effect"
      index={14}
      accentColor={accentColor}
      className={className}
    />
  );
}
