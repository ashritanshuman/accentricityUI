"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTeamSectionsTeamSectionShowcaseComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTeamSectionsTeamSectionShowcaseComponent({
  title = "Team Section Showcase",
  label,
  accentColor,
  className,
}: PbTeamSectionsTeamSectionShowcaseComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="team-sections"
      styleKey="team-section-showcase"
      index={2}
      accentColor={accentColor}
      className={className}
    />
  );
}
