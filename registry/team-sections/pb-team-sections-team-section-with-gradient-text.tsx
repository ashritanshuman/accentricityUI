"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTeamSectionsTeamSectionWithGradientTextComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTeamSectionsTeamSectionWithGradientTextComponent({
  title = "Team Section with Gradient Text",
  label,
  accentColor,
  className,
}: PbTeamSectionsTeamSectionWithGradientTextComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="team-sections"
      styleKey="team-section-with-gradient-text"
      index={10}
      accentColor={accentColor}
      className={className}
    />
  );
}
