import type { TemplateConfig } from "@/components/templates/TemplateSections";
import { SAAS_AI_CONFIGS } from "./saas-ai";
import { AGENCY_PORTFOLIO_COMMERCE_CONFIGS } from "./agency-portfolio-commerce";
import { FOOD_HEALTH_EDU_CONFIGS } from "./food-health-edu";
import { PROPERTY_FINANCE_LIFESTYLE_CONFIGS } from "./property-finance-lifestyle";

export const ALL_TEMPLATE_CONFIGS: Record<string, TemplateConfig> = {
  ...SAAS_AI_CONFIGS,
  ...AGENCY_PORTFOLIO_COMMERCE_CONFIGS,
  ...FOOD_HEALTH_EDU_CONFIGS,
  ...PROPERTY_FINANCE_LIFESTYLE_CONFIGS,
};
