"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbCardRealEstatePropertyListingCardsComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbCardRealEstatePropertyListingCardsComponent({
  title = "Real Estate Property Listing Cards",
  label,
  accentColor,
  className,
}: PbCardRealEstatePropertyListingCardsComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="card"
      styleKey="real-estate-property-listing-cards"
      index={8}
      accentColor={accentColor}
      className={className}
    />
  );
}
