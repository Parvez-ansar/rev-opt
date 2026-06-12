import { Clock } from "lucide-react";
import { ForecastAccuracyCard } from "@/components/molecules/forecast-accuracy-card/ForecastAccuracyCard";
import { FutureRevenueProjections } from "@/components/molecules/future-revenue-projections/FutureRevenueProjections";
import { OccupancyForecast90d } from "@/components/molecules/occupancy-forecast-90d/OccupancyForecast90d";
import { VarianceChart } from "@/components/molecules/variance-chart/VarianceChart";
import { MonthlyForecastSummary } from "@/components/molecules/monthly-forecast-summary/MonthlyForecastSummary";
import { WeeklyBreakdown } from "@/components/molecules/weekly-breakdown/WeeklyBreakdown";
import { ForecastFilterSidebar } from "@/components/organisms/forecast-filter-sidebar/ForecastFilterSidebar";

export default function ForecastingPage() {
  return (
    <div className="flex flex-col gap-5">
      <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-4 items-start">
        {/* Filters first on mobile, sidebar on desktop right */}
        <div className="order-1 xl:order-2 xl:sticky xl:top-0">
          <ForecastFilterSidebar />
        </div>

        <div className="order-2 xl:order-1 flex flex-col gap-4 min-w-0">
          <div className="grid grid-cols-1 min-[1100px]:grid-cols-[minmax(0,260px)_1fr] gap-4">
            <ForecastAccuracyCard />
            <FutureRevenueProjections />
          </div>

          <div className="grid grid-cols-1 min-[900px]:grid-cols-2 gap-4">
            <OccupancyForecast90d />
            <VarianceChart />
          </div>

          <MonthlyForecastSummary />
          <WeeklyBreakdown />
        </div>
      </div>

      <footer className="flex flex-col gap-2 border-t border-border pt-4 pb-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted max-w-3xl">
          All revenue values are in INR (₹) | Forecasts are generated using AI
          models and historical data. Accuracy improves as more actuals are
          available.
        </p>
        <p className="flex items-center gap-1.5 text-xs text-muted shrink-0">
          <Clock className="h-3.5 w-3.5" />
          Last Updated: May 14, 2025 09:30 AM
        </p>
      </footer>
    </div>
  );
}
