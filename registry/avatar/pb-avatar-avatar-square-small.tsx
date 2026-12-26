"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbAvatarAvatarSquareSmallComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbAvatarAvatarSquareSmallComponent({
  title = "Avatar Square Small",
  label,
  accentColor,
  className,
}: PbAvatarAvatarSquareSmallComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="avatar"
      styleKey="avatar-square-small"
      index={9}
      accentColor={accentColor}
      className={className}
    />
  );
}
