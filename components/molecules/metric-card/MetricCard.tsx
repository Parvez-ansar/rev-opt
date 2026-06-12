"use client";

import type { ReactNode } from "react";
import { Info } from "lucide-react";
import { ResponsiveContainer, LineChart, Line } from "recharts";
import { MetricBadge } from "@/components/atoms/metric-badge/MetricBadge";
import { Tooltip } from "@/components/atoms/tooltip/Tooltip";

type SparklinePoint = { v: number };

type MetricCardProps = {
  icon: ReactNode;
  iconBg: string;
  label: string;
  value: string;
  badge: { value: string; direction: "up" | "down" };
  comparison: string;
  sparklineData: SparklinePoint[];
  sparklineColor: string;
  compact?: boolean;
  tooltip: ReactNode;
};

export function MetricCard({
  icon,
  iconBg,
  label,
  value,
  badge,
  comparison,
  sparklineData,
  sparklineColor,
  compact = false,
  tooltip,
}: MetricCardProps) {
  // ── Compact (mobile carousel) — vertical centered layout ──
  if (compact) {
    return (
      <div
        className="
      bg-surface border border-border rounded-xl overflow-hidden
      min-w-0 py-4 px-3 flex flex-col items-center text-center gap-2
    ">
        {/* Icon circle — smaller */}
        <div
          className={`
        h-10 w-10 rounded-full flex items-center justify-center
        text-white shrink-0 ${iconBg}
      `}>
          <span className="[&>svg]:h-4 [&>svg]:w-4">{icon}</span>
        </div>

        {/* Label */}
        <p className="text-xs font-medium text-muted leading-none">{label}</p>

        {/* Value */}
        <p className="text-xl font-bold text-foreground leading-none tracking-tight">
          {value}
        </p>

        {/* Badge + comparison */}
        <div className="flex flex-col items-center gap-0.5">
          <MetricBadge value={badge.value} direction={badge.direction} />
          <span className="text-xs text-muted">{comparison}</span>
        </div>
      </div>
    );
  }

  // ── Desktop — horizontal header with sparkline ──
  return (
    <div
      className="
      bg-surface border border-border rounded-xl overflow-hidden
      min-w-0 p-4 flex flex-col gap-3
    ">
      {/* Header: icon+label | sparkline */}
      <div className="flex items-center justify-between gap-2 min-w-0">
        <div className="flex items-center gap-2 min-w-0 overflow-hidden">
          <div
            className={`
            h-9 w-9 shrink-0 rounded-full flex items-center justify-center
            text-white ${iconBg}
          `}>
            {icon}
          </div>
          <div className="flex items-center gap-1 min-w-0 overflow-hidden">
            <span className="text-sm font-medium text-muted truncate">
              {label}
            </span>
            <Tooltip content={tooltip}>
              <button
                type="button"
                aria-label={`Info about ${label}`}
                className="shrink-0 inline-flex items-center justify-center rounded-full p-0.5 text-muted hover:text-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                <Info className="shrink-0 h-3 w-3 text-muted" />
              </button>
            </Tooltip>
          </div>
        </div>

        <div className="shrink-0 h-8 w-16">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sparklineData}>
              <Line
                type="monotone"
                dataKey="v"
                stroke={sparklineColor}
                strokeWidth={1.5}
                dot={false}
                isAnimationActive={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Value */}
      <p className="text-2xl font-bold text-foreground leading-none tracking-tight truncate">
        {value}
      </p>

      {/* Footer */}
      <div className="flex items-center gap-2 min-w-0">
        <MetricBadge value={badge.value} direction={badge.direction} />
        <span className="text-xs text-muted truncate min-w-0">
          {comparison}
        </span>
      </div>
    </div>
  );
}
