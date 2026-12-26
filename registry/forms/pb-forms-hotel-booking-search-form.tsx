"use client";

import React from "react";
import { PrebuiltComponentView } from "@/components/prebuilt/PrebuiltComponentView";

export interface PbFormsHotelBookingSearchFormComponentProps {
  title?: string;
  label?: string;
  accentColor?: string;
  className?: string;
}

export function PbFormsHotelBookingSearchFormComponent({
  title = "Hotel Booking Search Form",
  label,
  accentColor,
  className,
}: PbFormsHotelBookingSearchFormComponentProps) {
  return (
    <PrebuiltComponentView
      title={title}
      label={label}
      category="forms"
      styleKey="hotel-booking-search-form"
      index={5}
      accentColor={accentColor}
      className={className}
    />
  );
}
