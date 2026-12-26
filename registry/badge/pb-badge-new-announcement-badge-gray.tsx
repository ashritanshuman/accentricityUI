"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBadgeNewAnnouncementBadgeGrayComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBadgeNewAnnouncementBadgeGrayComponent({
  title = "New Announcement Badge Gray",
  label,
  accentColor,
  className,
}: PbBadgeNewAnnouncementBadgeGrayComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="badge"
      styleKey="new-announcement-badge-gray"
      index={8}
      accentColor={accentColor}
      className={className}
    />
  );
}
