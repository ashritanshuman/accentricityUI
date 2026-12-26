"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbAvatarAvatarRonudedFullComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbAvatarAvatarRonudedFullComponent({
  title = "Avatar ronuded full",
  label,
  accentColor,
  className,
}: PbAvatarAvatarRonudedFullComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="avatar"
      styleKey="avatar-ronuded-full"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
