"use client";

import { useState } from "react";
import { Tooltip as AppTooltip } from "@/components/atoms/tooltip/Tooltip";
import { Info, MoreHorizontal } from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
const DATA: Record<
  string,
  { date: string; revenue: number; forecast: number; budget: number }[]
> = {
  "7D": [
    { date: "May 12", revenue: 680, forecast: 660, budget: 620 },
    { date: "May 13", revenue: 700, forecast: 675, budget: 625 },
    { date: "May 14", revenue: 740, forecast: 710, budget: 630 },
    { date: "May 15", revenue: 760, forecast: 740, budget: 635 },
    { date: "May 16", revenue: 800, forecast: 780, budget: 640 },
    { date: "May 17", revenue: 850, forecast: 820, budget: 645 },
    { date: "May 18", revenue: 900, forecast: 870, budget: 650 },
  ],
  "30D": [
    { date: "Apr 20", revenue: 300, forecast: 310, budget: 260 },
    { date: "Apr 27", revenue: 420, forecast: 400, budget: 310 },
    { date: "May 4", revenue: 560, forecast: 540, budget: 420 },
    { date: "May 11", revenue: 720, forecast: 700, budget: 600 },
    { date: "May 18", revenue: 900, forecast: 950, budget: 780 },
  ],
  "90D": [
    { date: "Feb 25", revenue: 180, forecast: 200, budget: 190 },
    { date: "Mar 10", revenue: 260, forecast: 280, budget: 240 },
    { date: "Mar 25", revenue: 340, forecast: 350, budget: 300 },
    { date: "Apr 7", revenue: 480, forecast: 460, budget: 380 },
    { date: "Apr 20", revenue: 580, forecast: 570, budget: 470 },
    { date: "May 4", revenue: 720, forecast: 710, budget: 610 },
    { date: "May 18", revenue: 900, forecast: 950, budget: 780 },
  ],
};

const formatY = (v: number) => `₹${v / 100}L`;

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const tooltipFormatter = (value: any, name: any) => {
  const num = typeof value === "number" ? value : 0;
  return [`₹${(num * 1000).toLocaleString("en-IN")}`, String(name)];
};

export function RevenueChart() {
  const [range, setRange] = useState<"7D" | "30D" | "90D">("30D");

  return (
    <div className="bg-surface border border-border rounded-xl p-5 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-semibold text-foreground">
            Revenue Performance
          </span>
          <AppTooltip
            content={
              <div className="flex flex-col gap-1">
                <p className="font-semibold text-foreground">
                  Revenue Performance
                </p>

                <p className="text-muted">
                  This chart shows how your room revenue is performing over time
                  and compares actual results against your forecast and budget.
                </p>

                <p className="text-muted">
                  <span className="font-medium text-foreground">Revenue:</span>{" "}
                  The actual room revenue generated during the selected period.
                </p>

                <p className="text-muted">
                  <span className="font-medium text-foreground">Forecast:</span>{" "}
                  The revenue your system predicted you would achieve.
                </p>

                <p className="text-muted">
                  <span className="font-medium text-foreground">Budget:</span>{" "}
                  The revenue target planned by your property for the same
                  period.
                </p>

                <p className="mt-1 text-muted">
                  <span className="font-medium text-foreground">
                    How to use this:
                  </span>{" "}
                  If Revenue stays above Budget and close to or above Forecast,
                  your pricing and demand strategy is performing well.
                </p>
              </div>
            }>
            <button
              type="button"
              className="
      rounded-md p-0.5
      text-muted
      transition-colors
      hover:text-foreground
      focus:outline-none focus:ring-2 focus:ring-primary/20
    "
              aria-label="Revenue performance information">
              <Info className="h-3.5 w-3.5" />
            </button>
          </AppTooltip>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg border border-border overflow-hidden">
            {(["7D", "30D", "90D"] as const).map((r) => (
              <button
                key={r}
                onClick={() => setRange(r)}
                className={`px-3 py-1 text-xs font-medium transition-colors ${
                  range === r
                    ? "bg-primary text-white"
                    : "text-muted hover:text-foreground hover:bg-background"
                }`}>
                {r}
              </button>
            ))}
          </div>
          <button className="text-muted hover:text-foreground p-0.5 rounded">
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="h-60">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={DATA[range]}
            margin={{ top: 4, right: 8, bottom: 0, left: -8 }}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--theme-text-secondary)"
              vertical={false}
            />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 11, fill: "var(--theme-text-secondary)" }}
              axisLine={false}
              tickLine={false}
              dy={6}
            />
            <YAxis
              tickFormatter={formatY}
              tick={{ fontSize: 11, fill: "var(--theme-text-secondary)" }}
              axisLine={false}
              tickLine={false}
              width={44}
            />
            <Tooltip
              formatter={tooltipFormatter}
              contentStyle={{
                background: "var(--theme-surface)",
                border: "1px solid var(--theme-text-secondary)",
                borderRadius: 8,
                fontSize: 12,
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              }}
              labelStyle={{
                color: "var(--theme-text-primary)",
                fontWeight: 600,
                marginBottom: 4,
              }}
            />
            <Legend
              iconType="plainline"
              wrapperStyle={{
                fontSize: 11,
                paddingTop: 12,
                color: "var(--theme-text-secondary)",
              }}
            />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="var(--theme-primary)"
              strokeWidth={2}
              dot={false}
              name="Revenue"
              isAnimationActive={false}
            />
            <Line
              type="monotone"
              dataKey="forecast"
              stroke="var(--theme-primary)"
              strokeWidth={1.5}
              strokeDasharray="6 4"
              dot={false}
              name="Forecast"
              isAnimationActive={false}
            />
            <Line
              type="monotone"
              dataKey="budget"
              stroke="var(--theme-text-secondary)"
              strokeWidth={1.5}
              strokeDasharray="3 3"
              dot={false}
              name="Budget"
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
