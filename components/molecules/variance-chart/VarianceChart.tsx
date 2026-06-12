"use client";

import { ChartLegend } from "@/components/atoms/chart-legend/ChartLegend";
import { WidgetHeader } from "@/components/molecules/widget-header/WidgetHeader";
import { VARIANCE_DATA } from "@/lib/forecasting-chart-data";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  Cell,
} from "recharts";

const formatY = (value: number) => `₹ ${value}L`;

const tooltipContent = (
  <div className="flex flex-col gap-1">
    <p className="font-semibold text-foreground">
      Forecast vs Budget Variance (Next 90 Days)
    </p>
    <p className="text-muted">
      Shows favorable and unfavorable variance between forecast and budget over
      time. Bars above zero are favorable; below zero are unfavorable.
    </p>
  </div>
);

export function VarianceChart() {
  return (
    <div className="bg-surface border border-border rounded-xl p-4 sm:p-5 flex flex-col gap-4 min-w-0 overflow-hidden">
      <WidgetHeader
        title="Forecast vs Budget Variance"
        subtitle="(Next 90 Days)"
        tooltip={tooltipContent}
        actions={
          <ChartLegend
            align="end"
            items={[
              { label: "Favorable", color: "var(--theme-success)" },
              { label: "Unfavorable", color: "var(--theme-danger)" },
              {
                label: "Break-even",
                color: "var(--theme-text-secondary)",
                dashed: true,
              },
            ]}
          />
        }
      />

      <div className="h-52 sm:h-60 lg:h-64 min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={VARIANCE_DATA}
            margin={{ top: 4, right: 4, bottom: 0, left: 0 }}
            barCategoryGap="8%">
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--theme-border)"
              vertical={false}
            />
            <XAxis
              dataKey="date"
              tick={{ fontSize: 10, fill: "var(--theme-text-secondary)" }}
              axisLine={false}
              tickLine={false}
              dy={6}
              interval="preserveStartEnd"
              minTickGap={4}
            />
            <YAxis
              domain={[-6, 6]}
              tickFormatter={formatY}
              tick={{ fontSize: 10, fill: "var(--theme-text-secondary)" }}
              axisLine={false}
              tickLine={false}
              width={40}
            />
            <Tooltip
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              formatter={(value: any) => [`₹ ${value}L`, "Variance"]}
              contentStyle={{
                background: "var(--theme-surface)",
                border: "1px solid var(--theme-border)",
                borderRadius: 8,
                fontSize: 12,
              }}
              labelStyle={{
                color: "var(--theme-text-primary)",
                fontWeight: 600,
              }}
              cursor={{ fill: "var(--theme-border)", opacity: 0.4 }}
            />
            <ReferenceLine
              y={0}
              stroke="var(--theme-text-secondary)"
              strokeDasharray="4 4"
            />
            <Bar dataKey="variance" radius={[3, 3, 0, 0]} isAnimationActive={false}>
              {VARIANCE_DATA.map((entry) => (
                <Cell
                  key={entry.date}
                  fill={
                    entry.variance >= 0
                      ? "var(--theme-success)"
                      : "var(--theme-danger)"
                  }
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
