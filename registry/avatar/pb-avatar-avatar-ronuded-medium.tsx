"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbAvatarAvatarRonudedMediumComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbAvatarAvatarRonudedMediumComponent({
  title = "Avatar ronuded medium",
  label,
  accentColor,
  className,
}: PbAvatarAvatarRonudedMediumComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="avatar"
      styleKey="avatar-ronuded-medium"
      index={11}
      accentColor={accentColor}
      className={className}
    />
  );
}
