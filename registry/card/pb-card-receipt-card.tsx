"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCardReceiptCardComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCardReceiptCardComponent({
  title = "Receipt Card",
  label,
  accentColor,
  className,
}: PbCardReceiptCardComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="card"
      styleKey="receipt-card"
      index={16}
      accentColor={accentColor}
      className={className}
    />
  );
}
