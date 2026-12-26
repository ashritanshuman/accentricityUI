"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBannerGradientTicketBannerComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBannerGradientTicketBannerComponent({
  title = "Gradient Ticket Banner",
  label,
  accentColor,
  className,
}: PbBannerGradientTicketBannerComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="banner"
      styleKey="gradient-ticket-banner"
      index={12}
      accentColor={accentColor}
      className={className}
    />
  );
}
