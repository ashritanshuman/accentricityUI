"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbAvatarAvatarRonudedFullOverlapComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbAvatarAvatarRonudedFullOverlapComponent({
  title = "Avatar ronuded full overlap",
  label,
  accentColor,
  className,
}: PbAvatarAvatarRonudedFullOverlapComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="avatar"
      styleKey="avatar-ronuded-full-overlap"
      index={8}
      accentColor={accentColor}
      className={className}
    />
  );
}
