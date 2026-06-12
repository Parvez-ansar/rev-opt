type LegendItem = {
  label: string;
  color: string;
  dashed?: boolean;
};

type ChartLegendProps = {
  items: LegendItem[];
  className?: string;
  align?: "start" | "end";
};

export function ChartLegend({
  items,
  className = "",
  align = "start",
}: ChartLegendProps) {
  const alignment =
    align === "end" ? "justify-start lg:justify-end" : "justify-start";

  return (
    <div
      className={`flex flex-wrap items-center gap-x-3 gap-y-1.5 ${alignment} ${className}`}>
      {items.map((item) => (
        <div
          key={item.label}
          className="flex items-center gap-1.5 text-xs text-muted shrink-0">
          {item.dashed ? (
            <span
              className="inline-block h-0 w-4 shrink-0 border-t-2 border-dashed"
              style={{ borderColor: item.color }}
            />
          ) : (
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: item.color }}
            />
          )}
          <span className="leading-tight">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
