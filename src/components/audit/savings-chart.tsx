"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  Cell,
} from "recharts";

type SavingsChartProps = {
  currentSpend: number;
  optimizedSpend: number;
};

export function SavingsChart({
  currentSpend,
  optimizedSpend,
}: SavingsChartProps) {
  const data = [
    {
      name: "Current",
      amount: currentSpend,
    },
    {
      name: "Optimized",
      amount: optimizedSpend,
    },
  ];

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-2xl backdrop-blur-xl">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-gray-400">
            Spend Analytics
          </p>

          <h3 className="mt-2 text-4xl font-bold text-white">
            Cost Optimization
          </h3>
        </div>

        <div className="rounded-full bg-green-500/10 px-4 py-2 text-sm font-semibold text-green-400">
          AI Optimized
        </div>
      </div>

      {/* Chart */}
      <div className="h-[260px] w-full">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <BarChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: -20,
              bottom: 0,
            }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgba(255,255,255,0.05)"
              vertical={false}
            />

            <XAxis
              dataKey="name"
              stroke="#888"
              tickLine={false}
              axisLine={false}
            />

            <YAxis
              stroke="#888"
              tickLine={false}
              axisLine={false}
            />

            <Tooltip
              cursor={{
                fill: "rgba(255,255,255,0.03)",
              }}
              contentStyle={{
                background: "#0f172a",
                border:
                  "1px solid rgba(255,255,255,0.1)",
                borderRadius: "16px",
                color: "white",
              }}
            />

            <Bar
              dataKey="amount"
              radius={[14, 14, 0, 0]}
              maxBarSize={120}
            >
              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={
                    entry.name === "Current"
                      ? "#3b82f6"
                      : "#22c55e"
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Footer Stats */}
      <div className="mt-8 grid grid-cols-2 gap-4">
        <div className="rounded-2xl border border-white/10 bg-black/30 p-5">
          <p className="text-sm text-gray-400">
            Current Spend
          </p>

          <h4 className="mt-2 text-3xl font-bold text-white">
            ${currentSpend}
          </h4>
        </div>

        <div className="rounded-2xl border border-green-500/20 bg-green-500/10 p-5">
          <p className="text-sm text-green-300">
            Optimized Spend
          </p>

          <h4 className="mt-2 text-3xl font-bold text-green-400">
            ${optimizedSpend}
          </h4>
        </div>
      </div>
    </div>
  );
}