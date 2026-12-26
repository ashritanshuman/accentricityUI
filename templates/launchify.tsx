"use client";

import React from "react";
import { WebsiteTemplateShell } from "@/components/templates/TemplateSections";
import { ALL_TEMPLATE_CONFIGS } from "@/data/template-configs";

export function LaunchifyTemplate() {
  const config = ALL_TEMPLATE_CONFIGS["launchify"];
  if (!config) return null;
  return <WebsiteTemplateShell config={config} />;
}
