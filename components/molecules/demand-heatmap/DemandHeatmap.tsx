"use client";

import { Info, ChevronLeft, ChevronRight } from "lucide-react";
import { Tooltip as AppTooltip } from "@/components/atoms/tooltip/Tooltip";

type DemandLevel = "low" | "medium" | "high" | "peak" | "today" | "other";

type CalendarDay = { day: number; demand: DemandLevel };

const DEMAND_CLASSES: Record<DemandLevel, string> = {
  low: "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300",
  medium:
    "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300",
  high: "bg-orange-200 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300",
  peak: "bg-red-400 text-white dark:bg-red-600",
  today: "bg-primary text-white ring-2 ring-primary ring-offset-1 font-bold",
  other: "text-muted opacity-40",
};

const WEEKS: CalendarDay[][] = [
  [
    { day: 27, demand: "other" },
    { day: 28, demand: "other" },
    { day: 29, demand: "other" },
    { day: 30, demand: "other" },
    { day: 1, demand: "peak" },
    { day: 2, demand: "peak" },
    { day: 3, demand: "peak" },
  ],
  [
    { day: 4, demand: "high" },
    { day: 5, demand: "low" },
    { day: 6, demand: "low" },
    { day: 7, demand: "low" },
    { day: 8, demand: "medium" },
    { day: 9, demand: "high" },
    { day: 10, demand: "high" },
  ],
  [
    { day: 11, demand: "medium" },
    { day: 12, demand: "today" },
    { day: 13, demand: "medium" },
    { day: 14, demand: "medium" },
    { day: 15, demand: "high" },
    { day: 16, demand: "peak" },
    { day: 17, demand: "high" },
  ],
  [
    { day: 18, demand: "medium" },
    { day: 19, demand: "low" },
    { day: 20, demand: "low" },
    { day: 21, demand: "medium" },
    { day: 22, demand: "high" },
    { day: 23, demand: "peak" },
    { day: 24, demand: "high" },
  ],
  [
    { day: 25, demand: "low" },
    { day: 26, demand: "low" },
    { day: 27, demand: "low" },
    { day: 28, demand: "medium" },
    { day: 29, demand: "medium" },
    { day: 30, demand: "high" },
    { day: 31, demand: "peak" },
  ],
];

const LEGEND = [
  { label: "Low", cls: "bg-green-100 dark:bg-green-900/40" },
  { label: "Medium", cls: "bg-yellow-100 dark:bg-yellow-900/40" },
  { label: "High", cls: "bg-orange-200 dark:bg-orange-900/40" },
  { label: "Peak", cls: "bg-red-400 dark:bg-red-600" },
];

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export function DemandHeatmap() {
  return (
    <div className="bg-surface border border-border rounded-xl p-5 flex flex-col gap-4 h-full">
      {/* Title */}
      <div className="flex items-center gap-1.5">
        <span className="text-sm font-semibold text-foreground">
          Market Demand Heatmap
        </span>
        <AppTooltip
          content={
            <div className="flex flex-col gap-1">
              <p className="font-semibold text-foreground">
                Market Demand Heatmap
              </p>

              <p className="text-muted">
                This calendar highlights expected demand levels throughout the
                month.
              </p>

              <p className="text-muted">
                Colours help you quickly identify periods of low demand and
                high-demand opportunities.
              </p>

              <p className="mt-1 text-muted">
                <span className="font-medium text-foreground">
                  How to use this:
                </span>{" "}
                Increase rates during peak periods and consider promotions
                during low demand days to maximize revenue.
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
            aria-label="Market demand heatmap information">
            <Info className="h-3.5 w-3.5" />
          </button>
        </AppTooltip>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 flex-wrap">
        {LEGEND.map(({ label, cls }) => (
          <div key={label} className="flex items-center gap-1.5">
            <span className={`h-3 w-3 rounded-[3px] shrink-0 ${cls}`} />
            <span className="text-xs text-muted">{label}</span>
          </div>
        ))}
      </div>

      {/* Month nav */}
      <div className="flex items-center justify-between">
        <button className="p-1 rounded text-muted hover:text-foreground hover:bg-background transition-colors">
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="text-sm font-semibold text-foreground">May 2025</span>
        <button className="p-1 rounded text-muted hover:text-foreground hover:bg-background transition-colors">
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>

      {/* Calendar */}
      <div className="grid grid-cols-7 gap-1">
        {WEEKDAYS.map((d) => (
          <div
            key={d}
            className="text-center text-xs font-medium text-muted py-1">
            {d}
          </div>
        ))}
        {WEEKS.flat().map((cell, i) => (
          <div
            key={i}
            className={`
              aspect-square flex items-center justify-center rounded-md text-xs font-medium
              transition-transform hover:scale-105 cursor-default
              ${DEMAND_CLASSES[cell.demand]}
            `}>
            {cell.day}
          </div>
        ))}
      </div>
    </div>
  );
}
