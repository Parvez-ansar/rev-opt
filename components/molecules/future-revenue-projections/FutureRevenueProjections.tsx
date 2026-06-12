"use client";

import { ChartLegend } from "@/components/atoms/chart-legend/ChartLegend";
import { WidgetHeader } from "@/components/molecules/widget-header/WidgetHeader";
import { FUTURE_REVENUE_DATA } from "@/lib/forecasting-chart-data";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

const formatY = (value: number) => `₹ ${value}L`;

const tooltipContent = (
  <div className="flex flex-col gap-1">
    <p className="font-semibold text-foreground">
      Future Revenue Projections (Next 90 Days)
    </p>
    <p className="text-muted">
      Compares expected forecast, actual revenue to date, and budget targets
      across the next 90 days.
    </p>
  </div>
);

export function FutureRevenueProjections() {
  return (
    <div className="bg-surface border border-border rounded-xl p-4 sm:p-5 flex flex-col gap-4 h-full min-w-0 overflow-hidden">
      <WidgetHeader
        title="Future Revenue Projections"
        subtitle="(Next 90 Days)"
        tooltip={tooltipContent}
        actions={
          <ChartLegend
            align="end"
            items={[
              { label: "Expected (Forecast)", color: "var(--theme-primary)" },
              { label: "Actual", color: "var(--theme-success)" },
              {
                label: "Budget",
                color: "var(--theme-text-secondary)",
                dashed: true,
              },
            ]}
          />
        }
      />

      <div className="h-52 sm:h-60 lg:h-64 min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={FUTURE_REVENUE_DATA}
            margin={{ top: 4, right: 4, bottom: 0, left: 0 }}>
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
              minTickGap={8}
            />
            <YAxis
              tickFormatter={formatY}
              tick={{ fontSize: 10, fill: "var(--theme-text-secondary)" }}
              axisLine={false}
              tickLine={false}
              width={40}
            />
            <Tooltip
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              formatter={(value: any, name: any) => [
                `₹ ${value}L`,
                String(name),
              ]}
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
            />
            <Line
              type="monotone"
              dataKey="expected"
              stroke="var(--theme-primary)"
              strokeWidth={2}
              dot={{ r: 3, fill: "var(--theme-primary)" }}
              name="Expected (Forecast)"
              isAnimationActive={false}
            />
            <Line
              type="monotone"
              dataKey="actual"
              stroke="var(--theme-success)"
              strokeWidth={2}
              dot={false}
              name="Actual"
              isAnimationActive={false}
            />
            <Line
              type="monotone"
              dataKey="budget"
              stroke="var(--theme-text-secondary)"
              strokeWidth={1.5}
              strokeDasharray="4 4"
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
