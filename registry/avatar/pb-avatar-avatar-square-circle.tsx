"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbAvatarAvatarSquareCircleComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbAvatarAvatarSquareCircleComponent({
  title = "Avatar Square Circle",
  label,
  accentColor,
  className,
}: PbAvatarAvatarSquareCircleComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="avatar"
      styleKey="avatar-square-circle"
      index={7}
      accentColor={accentColor}
      className={className}
    />
  );
}
