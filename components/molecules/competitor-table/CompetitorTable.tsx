import { Info, ArrowRight } from "lucide-react";
import { Tooltip as AppTooltip } from "@/components/atoms/tooltip/Tooltip";

type Delta = { value: string; direction: "up" | "down" };

type Competitor = {
  name: string;
  initials: string;
  adr: string;
  vsAdr: Delta;
  occupancy: string;
  vsOcc: Delta;
  revpar: string;
  vsRevpar: Delta;
};

const COMPETITORS: Competitor[] = [
  {
    name: "Marriott",
    initials: "M",
    adr: "7,200",
    vsAdr: { value: "↑ 12.5%", direction: "up" },
    occupancy: "85%",
    vsOcc: { value: "↑ 3pp", direction: "up" },
    revpar: "6,120",
    vsRevpar: { value: "↑ 16.6%", direction: "up" },
  },
  {
    name: "Hilton",
    initials: "H",
    adr: "6,800",
    vsAdr: { value: "↑ 6.3%", direction: "up" },
    occupancy: "80%",
    vsOcc: { value: "↓ 2pp", direction: "down" },
    revpar: "5,440",
    vsRevpar: { value: "↑ 3.7%", direction: "up" },
  },
  {
    name: "HYATT",
    initials: "HY",
    adr: "6,100",
    vsAdr: { value: "↓ 4.7%", direction: "down" },
    occupancy: "78%",
    vsOcc: { value: "↓ 4pp", direction: "down" },
    revpar: "4,758",
    vsRevpar: { value: "↓ 9.3%", direction: "down" },
  },
  {
    name: "Radisson",
    initials: "R",
    adr: "5,600",
    vsAdr: { value: "↓ 12.5%", direction: "down" },
    occupancy: "73%",
    vsOcc: { value: "↓ 9pp", direction: "down" },
    revpar: "4,088",
    vsRevpar: { value: "↓ 22.1%", direction: "down" },
  },
];

function Delta({ value, direction }: Delta) {
  return (
    <span
      className={`text-sm font-semibold ${direction === "up" ? "text-success" : "text-danger"}`}>
      {value}
    </span>
  );
}

export function CompetitorTable() {
  return (
    <div className="bg-surface border border-border rounded-xl p-5 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <span className="text-sm font-semibold text-foreground">
            Competitor Analysis
          </span>
          <AppTooltip
            content={
              <div className="flex flex-col gap-1">
                <p className="font-semibold text-foreground">
                  Competitor Analysis
                </p>

                <p className="text-muted">
                  Compare your hotel&apos;s pricing and performance against
                  nearby competitors in your market.
                </p>

                <p className="text-muted">
                  It helps identify whether your rates are too high, too low, or
                  aligned with the competition.
                </p>

                <p className="mt-1 text-muted">
                  <span className="font-medium text-foreground">
                    Use this to:
                  </span>{" "}
                  adjust pricing, monitor market positioning, and uncover
                  revenue opportunities.
                </p>
              </div>
            }>
            <button
              type="button"
              aria-label="Competitor analysis information"
              className="
      rounded-md p-0.5
      text-muted
      hover:text-foreground
      transition-colors
      focus:outline-none focus:ring-2 focus:ring-primary/20
    ">
              <Info className="h-3.5 w-3.5" />
            </button>
          </AppTooltip>
        </div>
        <button className="flex items-center gap-1 text-xs font-semibold text-primary hover:underline underline-offset-2">
          View full report
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto -mx-1">
        <table className="w-full text-sm min-w-[560px]">
          <thead>
            <tr className="border-b border-border">
              {[
                "Competitor",
                <AppTooltip
                  key={"ADR"}
                  content={
                    <div className="flex flex-col gap-1">
                      <p className="font-semibold text-foreground">
                        ADR (Average Daily Rate)
                      </p>

                      <p className="text-muted">
                        The average room price sold during a period.
                      </p>

                      <p className="text-muted">
                        Higher ADR means rooms are being sold at higher rates.
                      </p>
                    </div>
                  }>
                  <span className="cursor-help">ADR (₹)</span>
                </AppTooltip>,
                "vs Our ADR",
                <AppTooltip
                  key={"Occupancy"}
                  content={
                    <div className="flex flex-col gap-1">
                      <p className="font-semibold text-foreground">Occupancy</p>

                      <p className="text-muted">
                        The percentage of available rooms that are occupied.
                      </p>

                      <p className="text-muted">
                        Example: 80% occupancy means 80 out of every 100 rooms
                        are sold.
                      </p>
                    </div>
                  }>
                  <span className="cursor-help">Occupancy</span>
                </AppTooltip>,
                "vs Our Occ.",
                <AppTooltip
                  key={"RevPAR"}
                  content={
                    <div className="flex flex-col gap-1">
                      <p className="font-semibold text-foreground">RevPAR</p>

                      <p className="text-muted">Revenue Per Available Room.</p>

                      <p className="text-muted">
                        It combines both occupancy and room rate to show how
                        effectively rooms generate revenue.
                      </p>

                      <p className="mt-1 text-muted">
                        Formula: ADR x Occupancy.
                      </p>
                    </div>
                  }>
                  <span className="cursor-help">RevPAR (₹)</span>
                </AppTooltip>,
                "vs Our RevPAR",
              ].map((h, i) => (
                <th
                  key={i}
                  className={`pb-2.5 text-xs font-semibold text-muted ${i === 0 ? "text-left" : "text-right"}`}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {COMPETITORS.map((c, idx) => (
              <tr
                key={c.name}
                className={`${idx !== COMPETITORS.length - 1 ? "border-b border-border" : ""} hover:bg-background transition-colors`}>
                <td className="py-3">
                  <div className="flex items-center gap-2.5">
                    <div className="h-7 w-7 rounded-full bg-background border border-border flex items-center justify-center text-[10px] font-bold text-foreground shrink-0">
                      {c.initials}
                    </div>
                    <span className="font-medium text-foreground">
                      {c.name}
                    </span>
                  </div>
                </td>
                <td className="py-3 text-right font-medium text-foreground">
                  {c.adr}
                </td>
                <td className="py-3 text-right">
                  <Delta {...c.vsAdr} />
                </td>
                <td className="py-3 text-right font-medium text-foreground">
                  {c.occupancy}
                </td>
                <td className="py-3 text-right">
                  <Delta {...c.vsOcc} />
                </td>
                <td className="py-3 text-right font-medium text-foreground">
                  {c.revpar}
                </td>
                <td className="py-3 text-right">
                  <Delta {...c.vsRevpar} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-muted flex items-center gap-2">
        pp = percentage points{" "}
        <AppTooltip
          content={
            <div className="flex flex-col gap-1">
              <p className="font-semibold text-foreground">
                Percentage Points (pp)
              </p>

              <p className="text-muted">
                Used to compare percentages directly.
              </p>

              <p className="text-muted">Example:</p>

              <p className="text-muted">
                Occupancy increasing from 80% to 83% is an increase of 3
                percentage points (3pp), not 3%.
              </p>
            </div>
          }>
          <button
            type="button"
            aria-label="Competitor analysis information"
            className="
      rounded-md p-0.5
      text-muted
      hover:text-foreground
      transition-colors
      focus:outline-none focus:ring-2 focus:ring-primary/20
    ">
            <Info className="h-3.5 w-3.5" />
          </button>
        </AppTooltip>
      </p>
    </div>
  );
}
