"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTeamSectionsMinimalTeamGridComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTeamSectionsMinimalTeamGridComponent({
  title = "Minimal Team Grid",
  label,
  accentColor,
  className,
}: PbTeamSectionsMinimalTeamGridComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="team-sections"
      styleKey="minimal-team-grid"
      index={7}
      accentColor={accentColor}
      className={className}
    />
  );
}
