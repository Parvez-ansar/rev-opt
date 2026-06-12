import { Info, ArrowRight, TrendingUp, TrendingDown } from "lucide-react";
import { Tooltip as AppTooltip } from "@/components/atoms/tooltip/Tooltip";

type Rec = {
  id: number;
  type: "increase" | "decrease";
  title: string;
  desc: string;
  uplift: string;
};

const RECS: Rec[] = [
  {
    id: 1,
    type: "increase",
    title: "Increase ADR on May 16 – May 18",
    desc: "High demand expected. Recommended ADR: ₹6,800",
    uplift: "Potential RevPAR uplift: ₹1,120 (+18%)",
  },
  {
    id: 2,
    type: "decrease",
    title: "Lower ADR on May 21 – May 23",
    desc: "Demand dip expected. Recommended ADR: ₹5,500",
    uplift: "Potential RevPAR uplift: ₹420 (+8%)",
  },
];

export function PricingRecommendations() {
  return (
    <div className="bg-surface border border-border rounded-xl p-5 flex flex-col gap-3 h-full">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-semibold text-foreground">
            Pricing Recommendations
          </span>
          <AppTooltip
            content={
              <div className="flex flex-col gap-1">
                <p className="font-semibold text-foreground">
                  Pricing Recommendations
                </p>

                <p className="text-muted">
                  These recommendations are generated using expected market
                  demand, occupancy forecasts, booking pace, and pricing trends.
                </p>

                <p className="text-muted">
                  They help you identify opportunities to increase revenue by
                  adjusting room rates at the right time.
                </p>

                <p className="mt-1 text-muted">
                  <span className="font-medium text-foreground">
                    How to use this:
                  </span>{" "}
                  Accept recommendations that align with your strategy, or
                  dismiss those you don&apos;t want to apply. Increasing rates
                  during strong demand and lowering them during slower periods
                  can improve RevPAR.
                </p>

                <p className="mt-1 text-muted">
                  <span className="font-medium text-foreground">RevPAR:</span>{" "}
                  Revenue Per Available Room — one of the most important hotel
                  performance metrics.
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
              aria-label="Pricing recommendations information">
              <Info className="h-3.5 w-3.5" />
            </button>
          </AppTooltip>
        </div>
        <button className="flex items-center gap-1 text-xs font-semibold text-primary hover:underline underline-offset-2">
          View all <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="flex flex-col gap-3">
        {RECS.map((rec) => (
          <div
            key={rec.id}
            className="flex items-start gap-3 p-3 rounded-xl border border-border bg-background">
            {/* Icon */}
            <div
              className={`mt-0.5 h-9 w-9 shrink-0 rounded-lg flex items-center justify-center ${
                rec.type === "increase"
                  ? "bg-success/10 text-success"
                  : "bg-warning/10 text-warning"
              }`}>
              {rec.type === "increase" ? (
                <TrendingUp className="h-4 w-4" />
              ) : (
                <TrendingDown className="h-4 w-4" />
              )}
            </div>

            {/* Text */}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground leading-snug">
                {rec.title}
              </p>
              <p className="text-xs text-muted mt-0.5">{rec.desc}</p>
              <p className="text-xs font-semibold text-primary mt-0.5">
                {rec.uplift}
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-1.5 shrink-0">
              <button className="px-3 py-1 text-xs font-semibold bg-primary text-white rounded-md hover:opacity-90 transition-opacity">
                Accept
              </button>
              <button className="px-3 py-1 text-xs font-semibold text-muted border border-border rounded-md hover:text-foreground transition-colors">
                Dismiss
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
