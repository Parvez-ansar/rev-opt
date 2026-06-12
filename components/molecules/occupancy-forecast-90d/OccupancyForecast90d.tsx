"use client";

import { useState } from "react";
import { ChartLegend } from "@/components/atoms/chart-legend/ChartLegend";
import { SegmentedControl } from "@/components/atoms/segmented-control/SegmentedControl";
import { InfoButton } from "@/components/atoms/info-button/InfoButton";
import { OCCUPANCY_SCENARIO_DATA } from "@/lib/forecasting-chart-data";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

type Scenario = keyof typeof OCCUPANCY_SCENARIO_DATA;

const SCENARIO_OPTIONS = [
  { value: "optimistic" as const, label: "Optimistic" },
  { value: "realistic" as const, label: "Realistic" },
  { value: "pessimistic" as const, label: "Pessimistic" },
];

const LEGEND_ITEMS = [
  { label: "Sold", color: "var(--theme-primary)" },
  { label: "On Books", color: "var(--theme-success)" },
  { label: "Pickup", color: "var(--theme-warning)" },
  { label: "Remaining", color: "var(--theme-text-secondary)" },
];

const tooltipContent = (
  <div className="flex flex-col gap-1">
    <p className="font-semibold text-foreground">
      Occupancy Forecast (Next 90 Days)
    </p>
    <p className="text-muted">
      Stacked view of sold rooms, on-the-books reservations, pickup forecast,
      and remaining availability.
    </p>
  </div>
);

export function OccupancyForecast90d() {
  const [scenario, setScenario] = useState<Scenario>("optimistic");
  const data = OCCUPANCY_SCENARIO_DATA[scenario];

  return (
    <div className="bg-surface border border-border rounded-xl p-4 sm:p-5 flex flex-col gap-4 min-w-0 overflow-hidden">
      <div className="flex flex-col gap-3 min-w-0">
        <div className="flex items-start justify-between gap-2 min-w-0">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-foreground leading-snug">
              Occupancy Forecast
            </p>
            <p className="text-sm text-muted leading-snug">(Next 90 Days)</p>
          </div>
          <InfoButton
            label="Occupancy forecast information"
            content={tooltipContent}
          />
        </div>

        <SegmentedControl
          options={SCENARIO_OPTIONS}
          value={scenario}
          onChange={setScenario}
          size="sm"
          className="w-full"
        />

        <ChartLegend items={LEGEND_ITEMS} />
      </div>

      <div className="h-52 sm:h-60 lg:h-64 min-w-0">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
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
              domain={[0, 100]}
              tickFormatter={(value: number) => `${value}%`}
              tick={{ fontSize: 10, fill: "var(--theme-text-secondary)" }}
              axisLine={false}
              tickLine={false}
              ticks={[0, 25, 50, 75, 100]}
              width={36}
            />
            <Tooltip
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              formatter={(value: any, name: any) => [`${value}%`, String(name)]}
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
            <Bar
              dataKey="sold"
              stackId="occupancy"
              fill="var(--theme-primary)"
              name="Sold"
              isAnimationActive={false}
            />
            <Bar
              dataKey="onTheBooks"
              stackId="occupancy"
              fill="var(--theme-success)"
              name="On Books"
              isAnimationActive={false}
            />
            <Bar
              dataKey="pickup"
              stackId="occupancy"
              fill="var(--theme-warning)"
              name="Pickup"
              isAnimationActive={false}
            />
            <Bar
              dataKey="remaining"
              stackId="occupancy"
              fill="var(--theme-text-secondary)"
              radius={[3, 3, 0, 0]}
              name="Remaining"
              isAnimationActive={false}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
