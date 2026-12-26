"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCarouselSectionsInteractiveTeamMemberProfileCarouselComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCarouselSectionsInteractiveTeamMemberProfileCarouselComponent({
  title = "Interactive Team Member Profile Carousel",
  label,
  accentColor,
  className,
}: PbCarouselSectionsInteractiveTeamMemberProfileCarouselComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="carousel-sections"
      styleKey="interactive-team-member-profile-carousel"
      index={4}
      accentColor={accentColor}
      className={className}
    />
  );
}
