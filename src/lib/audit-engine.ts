import { pricingData } from "@/data/pricing";

type AuditInput = {
  tool: string;
  plan: string;
  monthlySpend: number;
  seats: number;
  teamSize: number;
  useCase: string;
};

export type AuditResult = {
  currentSpend: number;
  recommendedPlan: string;
  estimatedSavings: number;
  annualSavings: number;
  reason: string;
};

export function generateAudit(
  input: AuditInput
): AuditResult {
  let recommendedPlan = input.plan;

  let estimatedSavings = 0;

  let reason =
    "Your current configuration appears optimized.";

  // ChatGPT downgrade logic
  if (
    input.tool === "ChatGPT" &&
    input.plan === "Team" &&
    input.teamSize <= 2
  ) {
    recommendedPlan = "Plus";

    estimatedSavings =
      (30 - 20) * input.seats;

    reason =
      "ChatGPT Team may be unnecessary for small teams. Plus offers similar value at lower cost.";
  }

  // Cursor downgrade logic
  if (
    input.tool === "Cursor" &&
    input.plan === "Business" &&
    input.teamSize <= 5
  ) {
    recommendedPlan = "Pro";

    estimatedSavings =
      (40 - 20) * input.seats;

    reason =
      "Cursor Pro is likely sufficient for smaller engineering teams.";
  }

  // Claude Max logic
  if (
    input.tool === "Claude" &&
    input.plan === "Max"
  ) {
    recommendedPlan = "Pro";

    estimatedSavings =
      (100 - 20) * input.seats;

    reason =
      "Claude Max pricing is significantly higher than Pro for most workflows.";
  }

  return {
    currentSpend: input.monthlySpend,

    recommendedPlan,

    estimatedSavings,

    annualSavings:
      estimatedSavings * 12,

    reason,
  };
}