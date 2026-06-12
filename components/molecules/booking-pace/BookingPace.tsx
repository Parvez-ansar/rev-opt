"use client";

import { Info, ChevronDown } from "lucide-react";
import { Tooltip as AppTooltip } from "@/components/atoms/tooltip/Tooltip";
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
const DATA = [
  { day: "-30 Days", current: 10, last: 8 },
  { day: "-25 Days", current: 18, last: 14 },
  { day: "-20 Days", current: 28, last: 22 },
  { day: "-15 Days", current: 45, last: 36 },
  { day: "-10 Days", current: 62, last: 52 },
  { day: "-5 Days", current: 85, last: 72 },
  { day: "Check-in", current: 118, last: 95 },
];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const tooltipFormatter = (value: any, name: any) => [`${value}%`, String(name)];

export function BookingPace() {
  return (
    <div className="bg-surface border border-border rounded-xl p-5 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-semibold text-foreground">
            Booking Pace
          </span>

          <AppTooltip
            content={
              <div className="flex flex-col gap-1">
                <p className="font-semibold text-foreground">Booking Pace</p>

                <p className="text-muted">
                  Booking pace shows how quickly reservations are being made
                  before the arrival date compared with the same period last
                  year.
                </p>

                <p className="text-muted">
                  <span className="font-medium text-foreground">
                    Current Year:
                  </span>{" "}
                  Reservations currently on the books for the selected arrival
                  window.
                </p>

                <p className="text-muted">
                  <span className="font-medium text-foreground">
                    Last Year:
                  </span>{" "}
                  Reservations that were on the books at the same point in time
                  last year.
                </p>

                <p className="mt-1 text-muted">
                  <span className="font-medium text-foreground">
                    How to use this:
                  </span>{" "}
                  If this year&apos;s pace is ahead of last year, demand may be
                  stronger and you can consider increasing rates. If it is
                  behind, promotions or price adjustments may help stimulate
                  bookings.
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
              aria-label="Booking pace information">
              <Info className="h-3.5 w-3.5" />
            </button>
          </AppTooltip>
        </div>
        <button className="flex items-center gap-1.5 text-xs text-muted border border-border rounded-lg px-2.5 py-1.5 hover:text-foreground transition-colors whitespace-nowrap">
          14 Days to Arrival
          <ChevronDown className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Chart */}
      <div className="h-60">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={DATA}
            margin={{ top: 4, right: 8, bottom: 0, left: -8 }}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--theme-border)"
              vertical={false}
            />
            <XAxis
              dataKey="day"
              tick={{ fontSize: 10, fill: "var(--theme-text-secondary)" }}
              axisLine={false}
              tickLine={false}
              dy={6}
            />
            <YAxis
              tickFormatter={(v: number) => `${v}%`}
              tick={{ fontSize: 11, fill: "var(--theme-text-secondary)" }}
              axisLine={false}
              tickLine={false}
              width={40}
            />
            <Tooltip
              formatter={tooltipFormatter}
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
              dataKey="current"
              stroke="var(--theme-primary)"
              strokeWidth={2}
              dot={false}
              name="Current Year"
              isAnimationActive={false}
            />
            <Line
              type="monotone"
              dataKey="last"
              stroke="var(--theme-secondary)"
              strokeWidth={1.5}
              strokeDasharray="6 4"
              dot={false}
              name="Last Year"
              isAnimationActive={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
