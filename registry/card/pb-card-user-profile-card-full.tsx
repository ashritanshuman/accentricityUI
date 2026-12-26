"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCardUserProfileCardFullComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCardUserProfileCardFullComponent({
  title = "User Profile Card Full",
  label,
  accentColor,
  className,
}: PbCardUserProfileCardFullComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="card"
      styleKey="user-profile-card-full"
      index={15}
      accentColor={accentColor}
      className={className}
    />
  );
}
