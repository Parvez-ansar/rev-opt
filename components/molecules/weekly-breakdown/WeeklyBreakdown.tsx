import { WidgetHeader } from "@/components/molecules/widget-header/WidgetHeader";

const WEEKS = [
  {
    week: "Week 1",
    dates: "May 14 – May 20",
    adr: "₹ 6,100",
    occupancy: "76%",
    revpar: "₹ 4,636",
    revenue: "₹ 4.2L",
  },
  {
    week: "Week 2",
    dates: "May 21 – May 27",
    adr: "₹ 6,250",
    occupancy: "78%",
    revpar: "₹ 4,875",
    revenue: "₹ 4.5L",
  },
  {
    week: "Week 3",
    dates: "May 28 – Jun 03",
    adr: "₹ 6,350",
    occupancy: "80%",
    revpar: "₹ 5,080",
    revenue: "₹ 4.8L",
  },
  {
    week: "Week 4",
    dates: "Jun 04 – Jun 10",
    adr: "₹ 6,400",
    occupancy: "81%",
    revpar: "₹ 5,184",
    revenue: "₹ 5.0L",
  },
  {
    week: "Week 5",
    dates: "Jun 11 – Jun 17",
    adr: "₹ 6,500",
    occupancy: "82%",
    revpar: "₹ 5,330",
    revenue: "₹ 5.2L",
  },
  {
    week: "Week 6",
    dates: "Jun 18 – Jun 24",
    adr: "₹ 6,550",
    occupancy: "83%",
    revpar: "₹ 5,437",
    revenue: "₹ 5.4L",
  },
  {
    week: "Week 7",
    dates: "Jun 25 – Jul 01",
    adr: "₹ 6,650",
    occupancy: "84%",
    revpar: "₹ 5,586",
    revenue: "₹ 5.6L",
  },
  {
    week: "Week 8",
    dates: "Jul 02 – Jul 08",
    adr: "₹ 6,700",
    occupancy: "85%",
    revpar: "₹ 5,695",
    revenue: "₹ 5.8L",
  },
];

const tooltipContent = (
  <div className="flex flex-col gap-1">
    <p className="font-semibold text-foreground">
      Weekly Breakdown (Next 8 Weeks)
    </p>
    <p className="text-muted">
      Week-by-week view of ADR, occupancy, RevPAR, and expected revenue for
      the upcoming forecast period.
    </p>
  </div>
);

export function WeeklyBreakdown() {
  return (
    <div className="bg-surface border border-border rounded-xl p-4 sm:p-5 flex flex-col gap-4 min-w-0 overflow-hidden">
      <WidgetHeader
        title="Weekly Breakdown"
        subtitle="(Next 8 Weeks)"
        tooltip={tooltipContent}
      />

      <div className="overflow-x-auto -mx-1">
        <table className="w-full text-sm min-w-[640px]">
          <thead>
            <tr className="border-b border-border">
              {[
                "Week",
                "Dates",
                "ADR (₹)",
                "Occupancy (%)",
                "RevPAR (₹)",
                "Expected Revenue (₹)",
              ].map((header, index) => (
                <th
                  key={header}
                  className={`pb-2.5 text-xs font-semibold text-muted whitespace-nowrap ${
                    index <= 1 ? "text-left" : "text-right"
                  }`}>
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {WEEKS.map((week, index) => (
              <tr
                key={week.week}
                className={`${index !== WEEKS.length - 1 ? "border-b border-border" : ""} hover:bg-background transition-colors`}>
                <td className="py-3 font-medium text-foreground">{week.week}</td>
                <td className="py-3 text-muted whitespace-nowrap">{week.dates}</td>
                <td className="py-3 text-right text-foreground">{week.adr}</td>
                <td className="py-3 text-right text-foreground">
                  {week.occupancy}
                </td>
                <td className="py-3 text-right text-foreground">{week.revpar}</td>
                <td className="py-3 text-right font-medium text-foreground">
                  {week.revenue}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
