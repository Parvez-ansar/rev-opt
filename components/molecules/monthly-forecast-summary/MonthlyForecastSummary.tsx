import type { CSSProperties } from "react";
import { WidgetHeader } from "@/components/molecules/widget-header/WidgetHeader";

type RowVariant = "default" | "success" | "highlight";

type ForecastRow = {
  metric: string;
  may: string;
  jun: string;
  jul: string;
  aug: string;
  total: string;
  variant?: RowVariant;
};

const COLUMNS = [
  { label: "May 2025", sublabel: "(Actual)" },
  { label: "Jun 2025", sublabel: "(Forecast)" },
  { label: "Jul 2025", sublabel: "(Forecast)" },
  { label: "Aug 2025", sublabel: "(Forecast)" },
  { label: "Total (90 Days)", sublabel: null },
] as const;

const ROWS: ForecastRow[] = [
  {
    metric: "Expected Revenue (₹)",
    may: "₹ 17,45,000",
    jun: "₹ 18,20,000",
    jul: "₹ 19,50,000",
    aug: "₹ 20,80,000",
    total: "₹ 75,95,000",
  },
  {
    metric: "Budget Revenue (₹)",
    may: "₹ 16,20,000",
    jun: "₹ 16,80,000",
    jul: "₹ 17,50,000",
    aug: "₹ 18,20,000",
    total: "₹ 68,70,000",
  },
  {
    metric: "Variance (₹)",
    may: "+ ₹ 1,25,000",
    jun: "+ ₹ 1,40,000",
    jul: "+ ₹ 2,00,000",
    aug: "+ ₹ 2,60,000",
    total: "+ ₹ 7,25,000",
    variant: "success",
  },
  {
    metric: "Variance (%)",
    may: "+7.72%",
    jun: "+8.33%",
    jul: "+11.43%",
    aug: "+14.29%",
    total: "+10.55%",
    variant: "success",
  },
  {
    metric: "Occupancy (%)",
    may: "62.5%",
    jun: "65.0%",
    jul: "68.0%",
    aug: "70.0%",
    total: "66.4%",
    variant: "highlight",
  },
  {
    metric: "ADR (₹)",
    may: "₹ 6,250",
    jun: "₹ 6,400",
    jul: "₹ 6,550",
    aug: "₹ 6,700",
    total: "₹ 6,475",
    variant: "highlight",
  },
  {
    metric: "RevPAR (₹)",
    may: "₹ 3,906",
    jun: "₹ 4,160",
    jul: "₹ 4,454",
    aug: "₹ 4,690",
    total: "₹ 4,303",
    variant: "highlight",
  },
];

const METRIC_CELL_CLASS =
  "border border-border bg-surface px-3 py-2.5 text-left text-xs font-medium text-foreground";

const VALUE_CELL_BASE =
  "border border-border px-3 py-2.5 text-center text-xs font-medium tabular-nums";

const tooltipContent = (
  <div className="flex flex-col gap-1">
    <p className="font-semibold text-foreground">Monthly Forecast Summary</p>
    <p className="text-muted">
      Month-by-month breakdown of forecast metrics compared to budget across
      the 90-day window.
    </p>
  </div>
);

function parseNumericValue(value: string): number {
  const normalized = value.replace(/[₹+%\s]/g, "").replace(/,/g, "");
  return Number.parseFloat(normalized) || 0;
}

function getValueIntensity(value: string, rowValues: string[]): number {
  const numbers = rowValues.map(parseNumericValue);
  const min = Math.min(...numbers);
  const max = Math.max(...numbers);

  if (max === min) return 1;

  const current = parseNumericValue(value);
  return (current - min) / (max - min);
}

function getValueCellStyle(
  variant: RowVariant | undefined,
  value: string,
  rowValues: string[],
): CSSProperties | undefined {
  if (!variant || variant === "default") return undefined;

  const intensity = getValueIntensity(value, rowValues);
  const mix = 45 + intensity * 55;

  if (variant === "success") {
    return {
      backgroundColor: `color-mix(in srgb, var(--theme-table-success) ${mix}%, var(--theme-table-success-deep))`,
    };
  }

  return {
    backgroundColor: `color-mix(in srgb, var(--theme-table-info) ${mix}%, var(--theme-table-info-deep))`,
  };
}

export function MonthlyForecastSummary() {
  return (
    <div className="bg-surface border border-border rounded-xl p-4 sm:p-5 flex flex-col gap-4 min-w-0 overflow-hidden">
      <WidgetHeader title="Monthly Forecast Summary" tooltip={tooltipContent} />

      <div className="overflow-x-auto rounded-lg border border-border">
        <table className="w-full min-w-[720px] border-collapse text-sm">
          <thead>
            <tr className="bg-background">
              <th className="border border-border px-3 py-2.5 text-left text-xs font-semibold text-muted">
                Metric
              </th>
              {COLUMNS.map((column) => (
                <th
                  key={column.label}
                  className="border border-border px-3 py-2.5 text-center">
                  <div className="text-xs font-semibold text-foreground leading-tight">
                    {column.label}
                  </div>
                  {column.sublabel ? (
                    <div className="mt-0.5 text-[10px] font-medium text-muted leading-tight">
                      {column.sublabel}
                    </div>
                  ) : null}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => {
              const values = [row.may, row.jun, row.jul, row.aug, row.total];

              return (
                <tr key={row.metric} className="bg-surface">
                  <td className={METRIC_CELL_CLASS}>{row.metric}</td>
                  {values.map((value, index) => (
                    <td
                      key={`${row.metric}-${index}`}
                      className={`${VALUE_CELL_BASE} ${
                        row.variant
                          ? "text-white"
                          : "bg-surface text-foreground"
                      }`}
                      style={getValueCellStyle(row.variant, value, values)}>
                      {value}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
