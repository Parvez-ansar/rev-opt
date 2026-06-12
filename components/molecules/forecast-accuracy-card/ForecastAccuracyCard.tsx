"use client";

import { MetricBadge } from "@/components/atoms/metric-badge/MetricBadge";
import { InfoButton } from "@/components/atoms/info-button/InfoButton";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const SPARKLINE_DATA = [
  { v: 8.2 },
  { v: 7.8 },
  { v: 7.5 },
  { v: 7.1 },
  { v: 6.8 },
  { v: 6.5 },
  { v: 6.2 },
  { v: 6.0 },
];

const tooltipContent = (
  <div className="flex flex-col gap-1">
    <p className="font-semibold text-foreground">Forecast Accuracy (90 Days)</p>
    <p className="text-muted">
      Weighted MAPE measures how closely your forecasts matched actual results
      over the last 90 days. Lower error means higher accuracy.
    </p>
  </div>
);

export function ForecastAccuracyCard() {
  return (
    <div className="bg-surface border border-border rounded-xl p-4 sm:p-5 flex flex-col gap-4 h-full min-w-0 overflow-hidden">
      <div className="flex items-start gap-1.5 min-w-0">
        <span className="text-sm font-semibold text-foreground leading-snug">
          Forecast Accuracy (90 Days)
        </span>
        <InfoButton
          label="Forecast accuracy information"
          content={tooltipContent}
        />
      </div>

      <div className="flex flex-wrap items-end gap-2 sm:gap-3">
        <span className="text-3xl sm:text-4xl font-bold text-primary leading-none">
          94%
        </span>
        <MetricBadge value="6%" direction="up" />
      </div>
      <p className="text-xs text-muted -mt-2">vs last 90 days</p>

      <div className="flex flex-col gap-1 mt-auto">
        <div className="h-16">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={SPARKLINE_DATA}>
              <defs>
                <linearGradient id="mapeGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="0%"
                    stopColor="var(--theme-primary)"
                    stopOpacity={0.3}
                  />
                  <stop
                    offset="100%"
                    stopColor="var(--theme-primary)"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <XAxis hide />
              <YAxis hide domain={["dataMin", "dataMax"]} />
              <Tooltip
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                formatter={(value: any) => [`${value}%`, "MAPE"]}
                contentStyle={{
                  background: "var(--theme-surface)",
                  border: "1px solid var(--theme-border)",
                  borderRadius: 8,
                  fontSize: 12,
                }}
              />
              <Area
                type="monotone"
                dataKey="v"
                stroke="var(--theme-primary)"
                strokeWidth={2}
                fill="url(#mapeGradient)"
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <span className="text-xs text-muted">Weighted MAPE</span>
      </div>
    </div>
  );
}
