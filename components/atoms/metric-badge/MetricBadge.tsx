import { ArrowUp, ArrowDown } from "lucide-react";

type MetricBadgeProps = {
  value: string;
  direction: "up" | "down";
};

export function MetricBadge({ value, direction }: MetricBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-0.5 text-sm font-semibold ${
        direction === "up" ? "text-success" : "text-danger"
      }`}>
      {direction === "up" ? (
        <ArrowUp className="h-3.5 w-3.5" />
      ) : (
        <ArrowDown className="h-3.5 w-3.5" />
      )}
      {value}
    </span>
  );
}
