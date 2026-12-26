"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbTeamSectionsInteractiveTeamMemberCardCarouselComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbTeamSectionsInteractiveTeamMemberCardCarouselComponent({
  title = "Interactive Team Member Card Carousel",
  label,
  accentColor,
  className,
}: PbTeamSectionsInteractiveTeamMemberCardCarouselComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="team-sections"
      styleKey="interactive-team-member-card-carousel"
      index={11}
      accentColor={accentColor}
      className={className}
    />
  );
}
