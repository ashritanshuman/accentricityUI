"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTeamSectionsTeamSectionGridComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTeamSectionsTeamSectionGridComponent({
  title = "Team Section Grid",
  label,
  accentColor,
  className,
}: PbTeamSectionsTeamSectionGridComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="team-sections"
      styleKey="team-section-grid"
      index={3}
      accentColor={accentColor}
      className={className}
    />
  );
}
