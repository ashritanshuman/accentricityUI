"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBadgeAnnouncementBadgeWithSparkleComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBadgeAnnouncementBadgeWithSparkleComponent({
  title = "Announcement Badge with Sparkle",
  label,
  accentColor,
  className,
}: PbBadgeAnnouncementBadgeWithSparkleComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="badge"
      styleKey="announcement-badge-with-sparkle"
      index={14}
      accentColor={accentColor}
      className={className}
    />
  );
}
