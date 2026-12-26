"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbBadgeAvatarGroupWithTrustLabelComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbBadgeAvatarGroupWithTrustLabelComponent({
  title = "Avatar Group with Trust Label",
  label,
  accentColor,
  className,
}: PbBadgeAvatarGroupWithTrustLabelComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="badge"
      styleKey="avatar-group-with-trust-label"
      index={16}
      accentColor={accentColor}
      className={className}
    />
  );
}
