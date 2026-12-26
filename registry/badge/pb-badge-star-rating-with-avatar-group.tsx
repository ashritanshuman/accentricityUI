"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBadgeStarRatingWithAvatarGroupComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBadgeStarRatingWithAvatarGroupComponent({
  title = "Star Rating with Avatar Group",
  label,
  accentColor,
  className,
}: PbBadgeStarRatingWithAvatarGroupComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="badge"
      styleKey="star-rating-with-avatar-group"
      index={10}
      accentColor={accentColor}
      className={className}
    />
  );
}
