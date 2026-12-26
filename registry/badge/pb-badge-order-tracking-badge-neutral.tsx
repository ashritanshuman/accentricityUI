"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBadgeOrderTrackingBadgeNeutralComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBadgeOrderTrackingBadgeNeutralComponent({
  title = "Order Tracking Badge (Neutral)",
  label,
  accentColor,
  className,
}: PbBadgeOrderTrackingBadgeNeutralComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="badge"
      styleKey="order-tracking-badge-neutral"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
