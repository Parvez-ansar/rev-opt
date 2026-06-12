import { RefreshCw } from "lucide-react";
import { MetricCardsRow } from "@/components/organisms/metric-cards-row/MetricCardsRow";
import { RevenueChart } from "@/components/molecules/revenue-chart/RevenueChart";
import { BookingPace } from "@/components/molecules/booking-pace/BookingPace";
import { DemandHeatmap } from "@/components/molecules/demand-heatmap/DemandHeatmap";
import { CompetitorTable } from "@/components/molecules/competitor-table/CompetitorTable";
import { PricingRecommendations } from "@/components/molecules/pricing-recommendations/PricingRecommendations";
import { RecentAlerts } from "@/components/molecules/recent-alerts/RecentAlerts";
import { OccupancyForecast } from "@/components/molecules/occupancy-forecast/OccupancyForecast";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-5">
      <MetricCardsRow />

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        <div className="md:col-span-2 xl:col-span-1">
          <RevenueChart />
        </div>
        <OccupancyForecast />
        <BookingPace />
      </div>

      {/* Row 3: Heatmap + Competitor table + Right panel
          - mobile: stacked
          - lg: heatmap | competitor (2/3) + right panel stacked
          - xl: heatmap (fixed) | competitor | right panel
      */}
      <div className="flex flex-col gap-4">
        {/* Row 1: Heatmap | Pricing + Alerts */}
        <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-4 items-start">
          <DemandHeatmap />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
            <PricingRecommendations />
            <RecentAlerts />
          </div>
        </div>

        {/* Row 2: Competitor table full width */}
        <CompetitorTable />
      </div>

      {/* Footer */}
      <div className="flex items-center gap-2 text-xs text-muted pb-2">
        <RefreshCw className="h-3.5 w-3.5 shrink-0" />
        <span>All data is updated as of May 12, 2025 09:30 AM IST</span>
      </div>
    </div>
  );
}
