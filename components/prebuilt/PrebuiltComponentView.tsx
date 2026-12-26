"use client";

import React from "react";
import { PrebuiltButtonControl, PrebuiltInputOrControl, type PrebuiltControlProps } from "./ButtonAndInputPresets";
import { PrebuiltCardPreset, PrebuiltFeedbackControl } from "./CardAndFeedbackPresets";
import { PrebuiltHeroSection, PrebuiltMarketingSection } from "./MarketingSectionPresets";
import { PrebuiltEditorialSection } from "./EditorialAndMediaPresets";

export type PrebuiltComponentViewProps = PrebuiltControlProps;

export function PrebuiltComponentView(props: PrebuiltComponentViewProps) {
  const { category } = props;

  if (category === "buttons") {
    return <PrebuiltButtonControl {...props} />;
  }
  if (
    ["inputs", "search-bar", "checkbox", "toggle-switch", "breadcrumbs", "pagination", "tabs", "tooltips", "menu", "dropdowns"].includes(category)
  ) {
    return <PrebuiltInputOrControl {...props} />;
  }
  if (category === "card") {
    return <PrebuiltCardPreset {...props} />;
  }
  if (["alert", "avatar", "badge", "banner", "promotional", "cookie-policy", "progress-bar", "socials", "modal"].includes(category)) {
    return <PrebuiltFeedbackControl {...props} />;
  }
  if (category === "hero-section") {
    return <PrebuiltHeroSection {...props} />;
  }
  if (["navbar", "pricing", "faq-sections", "testimonial", "trusted-brand", "forms", "login-form", "newsletter", "footer", "cta", "feature-sections"].includes(category)) {
    return <PrebuiltMarketingSection {...props} />;
  }
  return <PrebuiltEditorialSection {...props} />;
}
