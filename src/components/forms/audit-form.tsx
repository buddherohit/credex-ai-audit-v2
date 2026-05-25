"use client";

import { useEffect, useState } from "react";

import { useForm } from "react-hook-form";

import { z } from "zod";

import { zodResolver } from "@hookform/resolvers/zod";

import { aiTools } from "@/data/tools";

import { generateAudit } from "@/lib/audit-engine";

import type { AuditResult } from "@/types/result";

import { ResultsCard } from "@/components/audit/results-card";

import { Card } from "@/components/ui/card";

import { Input } from "@/components/ui/input";

import { Button } from "@/components/ui/button";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const formSchema = z.object({
  tool: z.string(),

  plan: z.string(),

  monthlySpend: z.coerce.number(),

  seats: z.coerce.number(),

  teamSize: z.coerce.number(),

  useCase: z.string(),
});

type AuditFormData = z.infer<typeof formSchema>;

export function AuditForm() {
  // Loading state
  const [loading, setLoading] =
    useState(false);

  // Result state
  const [result, setResult] =
    useState<AuditResult | null>(null);

  const form = useForm<AuditFormData>({
    resolver: zodResolver(formSchema) as any,

    defaultValues: {
      tool: "",
      plan: "",
      monthlySpend: 0,
      seats: 1,
      teamSize: 1,
      useCase: "",
    },
  });

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
  } = form;

  // Register custom select fields
  useEffect(() => {
    register("tool");
    register("plan");
    register("useCase");
  }, [register]);

  const selectedTool = watch("tool");

  const selectedPlan = watch("plan");

  const selectedUseCase = watch("useCase");

  const toolData = aiTools.find(
    (tool) => tool.name === selectedTool
  );

  // Load saved form
  useEffect(() => {
    const saved =
      localStorage.getItem("audit-form");

    if (saved) {
      reset(JSON.parse(saved));
    }
  }, [reset]);

  // Save form automatically
  useEffect(() => {
    localStorage.setItem(
      "audit-form",
      JSON.stringify({
        tool: selectedTool,
        plan: selectedPlan,
        useCase: selectedUseCase,
      })
    );
  }, [
    selectedTool,
    selectedPlan,
    selectedUseCase,
  ]);

  // Submit form
  async function onSubmit(
    values: AuditFormData
  ) {
    setLoading(true);

    // Fake delay
    await new Promise((resolve) =>
      setTimeout(resolve, 1500)
    );

    const auditResult = generateAudit(values);

    setResult(auditResult);

    setLoading(false);
  }

  return (
    <>
      <Card className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-2xl backdrop-blur-xl">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6"
        >
          {/* AI Tool */}
          <div className="space-y-2">
            <label className="text-sm text-gray-300">
              AI Tool
            </label>

            <Select
              value={selectedTool}
              onValueChange={(value: any) =>
                setValue("tool", value)
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select AI Tool" />
              </SelectTrigger>

              <SelectContent>
                {aiTools.map((tool) => (
                  <SelectItem
                    key={tool.name}
                    value={tool.name}
                  >
                    {tool.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Plan */}
          <div className="space-y-2">
            <label className="text-sm text-gray-300">
              Plan
            </label>

            <Select
              value={selectedPlan}
              onValueChange={(value: any) =>
                setValue("plan", value)
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select Plan" />
              </SelectTrigger>

              <SelectContent>
                {toolData?.plans.map((plan) => (
                  <SelectItem
                    key={plan}
                    value={plan}
                  >
                    {plan}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Monthly Spend */}
          <div className="space-y-2">
            <label className="text-sm text-gray-300">
              Monthly Spend ($)
            </label>

            <Input
              type="number"
              placeholder="500"
              {...register("monthlySpend")}
            />
          </div>

          {/* Seats */}
          <div className="space-y-2">
            <label className="text-sm text-gray-300">
              Number of Seats
            </label>

            <Input
              type="number"
              placeholder="5"
              {...register("seats")}
            />
          </div>

          {/* Team Size */}
          <div className="space-y-2">
            <label className="text-sm text-gray-300">
              Team Size
            </label>

            <Input
              type="number"
              placeholder="20"
              {...register("teamSize")}
            />
          </div>

          {/* Use Case */}
          <div className="space-y-2">
            <label className="text-sm text-gray-300">
              Primary Use Case
            </label>

            <Select
              value={selectedUseCase}
              onValueChange={(value: any) =>
                setValue("useCase", value)
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="Select Use Case" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="coding">
                  Coding
                </SelectItem>

                <SelectItem value="writing">
                  Writing
                </SelectItem>

                <SelectItem value="research">
                  Research
                </SelectItem>

                <SelectItem value="data">
                  Data Analysis
                </SelectItem>

                <SelectItem value="mixed">
                  Mixed
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="h-12 w-full rounded-xl bg-blue-500 text-base font-semibold transition-all hover:bg-blue-400 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading
              ? "Analyzing AI Stack..."
              : "Generate Audit Report"}
          </Button>
        </form>
      </Card>

      {/* Results */}
      {result && (
        <div className="mt-10">
          <ResultsCard result={result} />
        </div>
      )}
    </>
  );
}