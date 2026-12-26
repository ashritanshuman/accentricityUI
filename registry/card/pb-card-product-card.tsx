"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCardProductCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCardProductCardComponent({
  title = "Product Card",
  label,
  accentColor,
  className,
}: PbCardProductCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="card"
      styleKey="product-card"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
