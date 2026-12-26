"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbAvatarAvatarRonudedMediumSmallSizeComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbAvatarAvatarRonudedMediumSmallSizeComponent({
  title = "Avatar ronuded medium Small size",
  label,
  accentColor,
  className,
}: PbAvatarAvatarRonudedMediumSmallSizeComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="avatar"
      styleKey="avatar-ronuded-medium-small-size"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
