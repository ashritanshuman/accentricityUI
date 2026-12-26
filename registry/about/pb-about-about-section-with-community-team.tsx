"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbAboutAboutSectionWithCommunityTeamComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbAboutAboutSectionWithCommunityTeamComponent({
  title = "About Section with Community Team",
  label,
  accentColor,
  className,
}: PbAboutAboutSectionWithCommunityTeamComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="about"
      styleKey="about-section-with-community-team"
      index={1}
      accentColor={accentColor}
      className={className}
    />
  );
}
