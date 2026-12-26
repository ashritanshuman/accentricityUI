"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbAvatarAvatarGroupComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbAvatarAvatarGroupComponent({
  title = "Avatar Group",
  label,
  accentColor,
  className,
}: PbAvatarAvatarGroupComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="avatar"
      styleKey="avatar-group"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
