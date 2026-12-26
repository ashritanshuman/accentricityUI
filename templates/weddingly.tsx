"use client";

import React from "react";
import { WebsiteTemplateShell } from "@/components/templates/TemplateSections";
import { ALL_TEMPLATE_CONFIGS } from "@/data/template-configs";

export function WeddinglyTemplate() {
  const config = ALL_TEMPLATE_CONFIGS["weddingly"];
  if (!config) return null;
  return <WebsiteTemplateShell config={config} />;
}
