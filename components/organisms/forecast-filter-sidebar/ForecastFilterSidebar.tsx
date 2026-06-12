"use client";

import { useState } from "react";
import { Calendar, RotateCcw } from "lucide-react";
import { SegmentedControl } from "@/components/atoms/segmented-control/SegmentedControl";
import { SelectInput } from "@/components/atoms/select-input/SelectInput";
import { RangeSlider } from "@/components/atoms/range-slider/RangeSlider";

type Scenario = "optimistic" | "realistic" | "pessimistic";

const SCENARIO_OPTIONS = [
  { value: "optimistic" as const, label: "Optimistic" },
  { value: "realistic" as const, label: "Realistic" },
  { value: "pessimistic" as const, label: "Pessimistic" },
];

const DEFAULT_FILTERS = {
  scenario: "optimistic" as Scenario,
  roomCategory: "all",
  segment: "all",
  sourceMarket: "all",
  currency: "inr",
  bookingWindow: [0, 90] as [number, number],
  leadTime: [0, 180] as [number, number],
};

export function ForecastFilterSidebar() {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  function resetFilters() {
    setFilters(DEFAULT_FILTERS);
  }

  return (
    <aside className="bg-surface border border-border rounded-xl p-4 sm:p-5 flex flex-col gap-5 min-w-0 xl:sticky xl:top-4">
      <h2 className="text-sm font-semibold text-foreground">
        Filter &amp; Scenario
      </h2>

      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-muted">Scenario</span>
        <SegmentedControl
          options={SCENARIO_OPTIONS}
          value={filters.scenario}
          onChange={(scenario) => setFilters((prev) => ({ ...prev, scenario }))}
          className="w-full"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-medium text-muted">Date Range</span>
        <div className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground">
          <Calendar className="h-4 w-4 text-muted shrink-0" />
          <span className="truncate">May 14 – Aug 11, 2025</span>
        </div>
      </div>

      <div className="flex flex-col gap-5 sm:grid sm:grid-cols-2 sm:gap-4 sm:[&>*]:min-w-0 xl:flex xl:flex-col xl:gap-5">
        <RangeSlider
          label="Booking Window (Days)"
          min={0}
          max={90}
          value={filters.bookingWindow}
          onChange={(bookingWindow) =>
            setFilters((prev) => ({ ...prev, bookingWindow }))
          }
        />

        <RangeSlider
          label="Lead Time (Days)"
          min={0}
          max={180}
          value={filters.leadTime}
          onChange={(leadTime) =>
            setFilters((prev) => ({ ...prev, leadTime }))
          }
        />
      </div>

      <div className="flex flex-col gap-5 sm:grid sm:grid-cols-2 sm:gap-4 sm:[&>*]:min-w-0 xl:flex xl:flex-col xl:gap-5">
        <SelectInput
          label="Room Category"
          value={filters.roomCategory}
          onChange={(roomCategory) =>
            setFilters((prev) => ({ ...prev, roomCategory }))
          }
          options={[
            { value: "all", label: "All Categories" },
            { value: "standard", label: "Standard" },
            { value: "deluxe", label: "Deluxe" },
            { value: "suite", label: "Suite" },
          ]}
        />

        <SelectInput
          label="Segment"
          value={filters.segment}
          onChange={(segment) => setFilters((prev) => ({ ...prev, segment }))}
          options={[
            { value: "all", label: "All Segments" },
            { value: "leisure", label: "Leisure" },
            { value: "business", label: "Business" },
            { value: "group", label: "Group" },
          ]}
        />

        <SelectInput
          label="Source Market"
          value={filters.sourceMarket}
          onChange={(sourceMarket) =>
            setFilters((prev) => ({ ...prev, sourceMarket }))
          }
          options={[
            { value: "all", label: "All Markets" },
            { value: "domestic", label: "Domestic" },
            { value: "international", label: "International" },
          ]}
        />

        <SelectInput
          label="Currency"
          value={filters.currency}
          onChange={(currency) =>
            setFilters((prev) => ({ ...prev, currency }))
          }
          options={[{ value: "inr", label: "INR (₹)" }]}
        />
      </div>

      <button
        type="button"
        onClick={resetFilters}
        className="mt-1 flex w-full items-center justify-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-background">
        <RotateCcw className="h-4 w-4" />
        Reset Filters
      </button>
    </aside>
  );
}
