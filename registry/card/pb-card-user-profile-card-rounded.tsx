"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCardUserProfileCardRoundedComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCardUserProfileCardRoundedComponent({
  title = "User Profile Card Rounded",
  label,
  accentColor,
  className,
}: PbCardUserProfileCardRoundedComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="card"
      styleKey="user-profile-card-rounded"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
