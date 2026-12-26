"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTeamSectionsOurTeamSectionComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTeamSectionsOurTeamSectionComponent({
  title = "Our Team Section",
  label,
  accentColor,
  className,
}: PbTeamSectionsOurTeamSectionComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="team-sections"
      styleKey="our-team-section"
      index={8}
      accentColor={accentColor}
      className={className}
    />
  );
}
