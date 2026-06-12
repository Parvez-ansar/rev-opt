"use client";

import { Info } from "lucide-react";
import { Tooltip as AppTooltip } from "@/components/atoms/tooltip/Tooltip";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  LabelList,
} from "recharts";

const DATA = [
  { date: "May 12", value: 72 },
  { date: "May 13", value: 75 },
  { date: "May 14", value: 78 },
  { date: "May 15", value: 80 },
  { date: "May 18", value: 83 },
  { date: "May 19", value: 85 },
  { date: "May 20", value: 87 },
  { date: "May 21", value: 88 },
  { date: "May 22", value: 86 },
  { date: "May 23", value: 82 },
  { date: "May 24", value: 78 },
  { date: "May 25", value: 74 },
  { date: "May 26", value: 70 },
  { date: "May 27", value: 68 },
];

export function OccupancyForecast() {
  return (
    <div className="bg-surface border border-border rounded-xl p-5 flex flex-col gap-4">
      <div className="flex items-center gap-1.5">
        <span className="text-sm font-semibold text-foreground">
          Occupancy Forecast
        </span>
        <span className="text-sm text-muted">(Next 14 Days)</span>
        <AppTooltip
          content={
            <div className="flex flex-col gap-1">
              <p className="font-semibold text-foreground">
                Occupancy Forecast
              </p>

              <p className="text-muted">
                This chart predicts how many of your available rooms are
                expected to be occupied over the next 14 days.
              </p>

              <p className="text-muted">
                <span className="font-medium text-foreground">Occupancy:</span>{" "}
                The percentage of available rooms that are booked.
              </p>

              <p className="text-muted">
                <span className="font-medium text-foreground">Forecast:</span>{" "}
                Estimates are based on current bookings, historical trends, and
                demand patterns.
              </p>

              <p className="mt-1 text-muted">
                <span className="font-medium text-foreground">
                  How to use this:
                </span>{" "}
                Higher occupancy may justify increasing room rates, while lower
                occupancy can indicate opportunities for promotions or pricing
                adjustments.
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
            aria-label="Occupancy forecast information">
            <Info className="h-3.5 w-3.5" />
          </button>
        </AppTooltip>
      </div>

      <div className="h-60 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={DATA}
            margin={{
              top: 20,
              right: 12,
              bottom: 0,
              left: 0,
            }}
            barCategoryGap="20%">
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
              interval={2}
              dy={6}
            />
            <YAxis
              domain={[0, 100]}
              tickFormatter={(v: number) => `${v}%`}
              tick={{
                fontSize: 11,
                fill: "var(--theme-text-secondary)",
              }}
              axisLine={false}
              tickLine={false}
              ticks={[0, 25, 50, 75, 100]}
              width={48}
            />
            <Tooltip
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              formatter={(value: any) => [`${value}%`, "Occupancy"]}
              contentStyle={{
                background: "var(--theme-surface)",
                border: "1px solid var(--theme-border)",
                borderRadius: 8,
                fontSize: 12,
                boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              }}
              labelStyle={{
                color: "var(--theme-text-primary)",
                fontWeight: 600,
              }}
              cursor={{ fill: "var(--theme-border)", opacity: 0.4 }}
            />
            <Bar
              dataKey="value"
              fill="var(--theme-primary)"
              radius={[3, 3, 0, 0]}
              isAnimationActive={false}>
              <LabelList
                dataKey="value"
                position="top"
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                formatter={(v: any) => `${v}%`}
                style={{
                  fontSize: 9,
                  fill: "var(--theme-text-secondary)",
                  fontWeight: 500,
                }}
              />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
