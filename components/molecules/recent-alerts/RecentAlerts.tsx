import {
  Info,
  ArrowRight,
  AlertTriangle,
  AlertCircle,
  ChevronRight,
} from "lucide-react";
import { Tooltip as AppTooltip } from "@/components/atoms/tooltip/Tooltip";

type Severity = "danger" | "warning" | "info";

type Alert = {
  id: number;
  severity: Severity;
  message: string;
  time: string;
};

const ALERTS: Alert[] = [
  {
    id: 1,
    severity: "danger",
    message: "Competitor Marriott increased rates for May 17 – May 19",
    time: "10 min ago",
  },
  {
    id: 2,
    severity: "warning",
    message: "High demand detected for May 16 – May 18",
    time: "25 min ago",
  },
  {
    id: 3,
    severity: "info",
    message: "Pickup in bookings for May 13 – May 15",
    time: "1 hr ago",
  },
  {
    id: 4,
    severity: "info",
    message: "Forecast accuracy improved to 94%",
    time: "2 hrs ago",
  },
  {
    id: 5,
    severity: "warning",
    message: "Low demand forecast for May 21 – May 23",
    time: "3 hrs ago",
  },
];

const ICONS: Record<Severity, React.ReactNode> = {
  danger: <AlertTriangle className="h-4 w-4 text-danger" />,
  warning: <AlertTriangle className="h-4 w-4 text-warning" />,
  info: <AlertCircle className="h-4 w-4 text-primary" />,
};

export function RecentAlerts() {
  return (
    <div className="bg-surface border border-border rounded-xl p-5 flex flex-col gap-3 h-full">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-semibold text-foreground">
            Recent Alerts
          </span>
          <AppTooltip
            content={
              <div className="flex flex-col gap-1">
                <p className="font-semibold text-foreground">Recent Alerts</p>

                <p className="text-muted">
                  Alerts highlight important events that may impact your
                  hotel&apos;s revenue performance and pricing decisions.
                </p>

                <p className="text-muted">
                  They are generated from competitor activity, booking trends,
                  occupancy forecasts, and market demand signals.
                </p>

                <p className="mt-1 text-muted">
                  <span className="font-medium text-foreground">
                    Alert priorities:
                  </span>
                </p>

                <ul className="space-y-1 text-muted">
                  <li>
                    🔴{" "}
                    <span className="font-medium text-foreground">
                      Critical:
                    </span>{" "}
                    Immediate action recommended, such as major competitor price
                    changes.
                  </li>

                  <li>
                    🟡{" "}
                    <span className="font-medium text-foreground">
                      Warning:
                    </span>{" "}
                    Opportunities or risks that should be reviewed soon.
                  </li>

                  <li>
                    🔵{" "}
                    <span className="font-medium text-foreground">
                      Information:
                    </span>{" "}
                    Helpful updates about trends and forecast performance.
                  </li>
                </ul>

                <p className="mt-1 text-muted">
                  <span className="font-medium text-foreground">
                    How to use this:
                  </span>{" "}
                  Review critical alerts first, then adjust pricing, inventory,
                  or promotional strategies based on the insights provided.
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
              aria-label="Recent alerts information">
              <Info className="h-3.5 w-3.5" />
            </button>
          </AppTooltip>
        </div>
        <button className="flex items-center gap-1 text-xs font-semibold text-primary hover:underline underline-offset-2">
          View all <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      <div className="flex flex-col divide-y divide-border">
        {ALERTS.map((alert) => (
          <div
            key={alert.id}
            className="flex items-center gap-3 py-2.5 group cursor-pointer hover:bg-background -mx-1 px-1 rounded-lg transition-colors">
            <div className="shrink-0">{ICONS[alert.severity]}</div>
            <p className="flex-1 text-sm text-foreground min-w-0 leading-snug">
              {alert.message}
            </p>
            <span className="text-xs text-muted shrink-0 whitespace-nowrap">
              {alert.time}
            </span>
            <ChevronRight className="h-3.5 w-3.5 text-muted opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
