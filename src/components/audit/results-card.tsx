"use client";

import type { AuditResult } from "@/types/result";

import CountUp from "react-countup";

import jsPDF from "jspdf";

import html2canvas from "html2canvas";

import { motion } from "framer-motion";

import { Card } from "@/components/ui/card";

import { SavingsChart } from "./savings-chart";

type ResultsCardProps = {
  result: AuditResult;
};

export function ResultsCard({
  result,
}: ResultsCardProps) {
  const optimizedSpend =
    result.currentSpend -
    result.estimatedSavings;

  // Download PDF
  async function downloadPDF() {
  const report =
    document.getElementById(
      "pdf-content"
    );

  if (!report) return;

  const canvas = await html2canvas(report, {
    scale: 2,
    useCORS: true,
    backgroundColor: "#020817",
  });

  const imgData =
    canvas.toDataURL("image/png");

  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
  });

  const imgWidth = 210;

  const pageHeight = 295;

  const imgHeight =
    (canvas.height * imgWidth) /
    canvas.width;

  let heightLeft = imgHeight;

  let position = 0;

  pdf.addImage(
    imgData,
    "PNG",
    0,
    position,
    imgWidth,
    imgHeight
  );

  heightLeft -= pageHeight;

  while (heightLeft > 0) {
    position =
      heightLeft - imgHeight;

    pdf.addPage();

    pdf.addImage(
      imgData,
      "PNG",
      0,
      position,
      imgWidth,
      imgHeight
    );

    heightLeft -= pageHeight;
  }

  pdf.save(
    "credex-audit-report.pdf"
  );
}

  return (
    <div id="audit-report">
      <motion.div
        initial={{
          opacity: 0,
          y: 40,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.6,
        }}
        className="space-y-8"
      >
        {/* Download Button */}
        <div className="flex justify-end">
          <button
            onClick={downloadPDF}
            className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10"
          >
            Download PDF Report
          </button>
        </div>

        {/* HERO */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.95,
          }}
          animate={{
            opacity: 1,
            scale: 1,
          }}
          transition={{
            delay: 0.1,
          }}
        >
          <Card className="relative overflow-hidden rounded-3xl border border-green-500/20 bg-green-500/10 p-10 shadow-2xl backdrop-blur-xl">
            {/* Glow */}
            <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-green-500/10 blur-3xl" />

            <div className="relative z-10">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-green-300">
                Estimated Savings
              </p>

              <h2 className="mt-6 text-7xl font-bold tracking-tight text-green-400">
                <CountUp
                  end={result.estimatedSavings}
                  duration={2}
                  prefix="$"
                />
              </h2>

              <p className="mt-5 text-lg text-gray-300">
                Annual Savings
                <span className="ml-3 font-semibold text-white">
                  <CountUp
                    end={result.annualSavings}
                    duration={2}
                    prefix="$"
                  />
                </span>
              </p>
            </div>
          </Card>
        </motion.div>

        {/* ANALYTICS */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.15,
          }}
          className="grid gap-6 md:grid-cols-2"
        >
          <Card className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-xl backdrop-blur-xl">
            <p className="text-sm text-gray-400">
              Current Monthly Spend
            </p>

            <h3 className="mt-4 text-5xl font-bold text-white">
              <CountUp
                end={result.currentSpend}
                duration={2}
                prefix="$"
              />
            </h3>
          </Card>

          <Card className="rounded-3xl border border-green-500/20 bg-green-500/10 p-6 shadow-xl backdrop-blur-xl">
            <p className="text-sm text-green-300">
              Optimized Monthly Spend
            </p>

            <h3 className="mt-4 text-5xl font-bold text-green-400">
              <CountUp
                end={optimizedSpend}
                duration={2}
                prefix="$"
              />
            </h3>
          </Card>
        </motion.div>

        {/* CHART */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.2,
          }}
        >
          <SavingsChart
            currentSpend={result.currentSpend}
            optimizedSpend={
              optimizedSpend
            }
          />
        </motion.div>

        {/* RECOMMENDATION */}
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            delay: 0.25,
          }}
        >
          <Card className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-2xl backdrop-blur-xl">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-gray-400">
                  AI Recommendation
                </p>

                <h3 className="mt-3 text-5xl font-bold text-white">
                  {result.recommendedPlan}
                </h3>
              </div>

              <div className="rounded-full border border-blue-500/20 bg-blue-500/10 px-5 py-2 text-sm font-semibold text-blue-300">
                Optimized
              </div>
            </div>

            <div className="mt-8 rounded-2xl border border-white/5 bg-black/30 p-6">
              <p className="leading-8 text-gray-300">
                {result.reason}
              </p>
            </div>
          </Card>
        </motion.div>
      </motion.div>
    </div>
  );
}