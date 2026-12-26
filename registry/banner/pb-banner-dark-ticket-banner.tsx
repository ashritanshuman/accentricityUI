"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBannerDarkTicketBannerComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBannerDarkTicketBannerComponent({
  title = "Dark Ticket Banner",
  label,
  accentColor,
  className,
}: PbBannerDarkTicketBannerComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="banner"
      styleKey="dark-ticket-banner"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
