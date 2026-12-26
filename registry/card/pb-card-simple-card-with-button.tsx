"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCardSimpleCardWithButtonComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCardSimpleCardWithButtonComponent({
  title = "Simple Card with Button",
  label,
  accentColor,
  className,
}: PbCardSimpleCardWithButtonComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="card"
      styleKey="simple-card-with-button"
      index={20}
      accentColor={accentColor}
      className={className}
    />
  );
}
