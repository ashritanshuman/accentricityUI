"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbAvatarAvatarSquareComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbAvatarAvatarSquareComponent({
  title = "Avatar Square",
  label,
  accentColor,
  className,
}: PbAvatarAvatarSquareComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="avatar"
      styleKey="avatar-square"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
