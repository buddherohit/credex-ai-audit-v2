export type AuditResult = {
  currentSpend: number;

  recommendedPlan: string;

  estimatedSavings: number;

  annualSavings: number;

  reason: string;
};