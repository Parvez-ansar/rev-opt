"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { IndianRupee, Users, BedDouble, BarChart2, Target } from "lucide-react";
import { MetricCard } from "@/components/molecules/metric-card/MetricCard";

const METRICS = [
  {
    icon: <IndianRupee className="h-5 w-5" />,
    iconBg: "bg-blue-600",
    label: "Revenue",
    tooltip: (
      <div className="flex flex-col gap-1">
        <p className="font-semibold text-foreground">Total Revenue</p>
        <p className="text-muted">
          Total revenue generated from all room bookings for the selected
          period, including ADR × occupied rooms.
        </p>
        <p className="text-muted mt-1">
          <span className="font-medium text-foreground">Period:</span> May 12 –
          May 18, 2025
        </p>
      </div>
    ),
    value: "₹12,54,000",
    badge: { value: "14.3%", direction: "up" as const },
    comparison: "vs May 5 – May 11",
    sparklineColor: "#2563eb",
    sparklineData: [
      { v: 300 },
      { v: 420 },
      { v: 380 },
      { v: 500 },
      { v: 460 },
      { v: 620 },
      { v: 580 },
      { v: 720 },
      { v: 900 },
    ],
  },
  {
    icon: <Users className="h-5 w-5" />,
    iconBg: "bg-emerald-600",
    label: "Occupancy",
    tooltip: (
      <div className="flex flex-col gap-1">
        <p className="font-semibold text-foreground">Occupancy Rate</p>
        <p className="text-muted">
          Percentage of available rooms occupied. Calculated as Rooms Sold ÷
          Rooms Available × 100.
        </p>
        <p className="text-muted mt-1">
          <span className="font-medium text-foreground">Target:</span> 85% for
          this period
        </p>
      </div>
    ),
    value: "82%",
    badge: { value: "5%", direction: "up" as const },
    comparison: "vs May 5 – May 11",
    sparklineColor: "#10b981",
    sparklineData: [
      { v: 60 },
      { v: 65 },
      { v: 70 },
      { v: 68 },
      { v: 74 },
      { v: 78 },
      { v: 76 },
      { v: 80 },
      { v: 82 },
    ],
  },
  {
    icon: <BedDouble className="h-5 w-5" />,
    iconBg: "bg-purple-600",
    label: "ADR",
    tooltip: (
      <div className="flex flex-col gap-1">
        <p className="font-semibold text-foreground">Average Daily Rate</p>
        <p className="text-muted">
          Average revenue earned per occupied room per day. Calculated as Total
          Room Revenue ÷ Rooms Sold.
        </p>
        <p className="text-muted mt-1">
          <span className="font-medium text-foreground">Benchmark:</span> ₹6,550
          (comp set avg)
        </p>
      </div>
    ),
    value: "₹6,400",
    badge: { value: "2%", direction: "down" as const },
    comparison: "vs May 5 – May 11",
    sparklineColor: "#9333ea",
    sparklineData: [
      { v: 68 },
      { v: 66 },
      { v: 67 },
      { v: 65 },
      { v: 65 },
      { v: 64 },
      { v: 64 },
      { v: 64 },
      { v: 64 },
    ],
  },
  {
    icon: <BarChart2 className="h-5 w-5" />,
    iconBg: "bg-orange-500",
    label: "RevPAR",
    tooltip: (
      <div className="flex flex-col gap-1">
        <p className="font-semibold text-foreground">
          Revenue Per Available Room
        </p>
        <p className="text-muted">
          Key profitability metric combining both occupancy and rate. Calculated
          as ADR × Occupancy Rate.
        </p>
        <p className="text-muted mt-1">
          <span className="font-medium text-foreground">Formula:</span> ₹6,400 ×
          82% = ₹5,248
        </p>
      </div>
    ),
    value: "₹5,248",
    badge: { value: "8%", direction: "up" as const },
    comparison: "vs May 5 – May 11",
    sparklineColor: "#f97316",
    sparklineData: [
      { v: 42 },
      { v: 44 },
      { v: 45 },
      { v: 47 },
      { v: 48 },
      { v: 49 },
      { v: 50 },
      { v: 51 },
      { v: 52 },
    ],
  },
  {
    icon: <Target className="h-5 w-5" />,
    iconBg: "bg-teal-600",
    label: "Forecast Accuracy",
    tooltip: (
      <div className="flex flex-col gap-1">
        <p className="font-semibold text-foreground">
          Forecast Accuracy (MAPE)
        </p>
        <p className="text-muted">
          How closely the AI revenue forecast matched actual results. Measured
          using Mean Absolute Percentage Error (MAPE).
        </p>
        <p className="text-muted mt-1">
          <span className="font-medium text-foreground">94% accuracy</span>{" "}
          means forecasts were within 6% of actuals on average.
        </p>
      </div>
    ),
    value: "94%",
    badge: { value: "2%", direction: "up" as const },
    comparison: "vs May 5 – May 11",
    sparklineColor: "#0d9488",
    sparklineData: [
      { v: 88 },
      { v: 89 },
      { v: 90 },
      { v: 89 },
      { v: 91 },
      { v: 92 },
      { v: 91 },
      { v: 93 },
      { v: 94 },
    ],
  },
];

const AUTOPLAY_INTERVAL = 3000; // ms

export function MetricCardsRow() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    loop: true, // ← required for seamless autoplay
    dragFree: false,
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const autoplayTimer = useRef<ReturnType<typeof setInterval> | null>(null);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  // Autoplay logic
  const startAutoplay = useCallback(() => {
    if (autoplayTimer.current) clearInterval(autoplayTimer.current);
    autoplayTimer.current = setInterval(() => {
      emblaApi?.scrollNext();
    }, AUTOPLAY_INTERVAL);
  }, [emblaApi]);

  const stopAutoplay = useCallback(() => {
    if (autoplayTimer.current) {
      clearInterval(autoplayTimer.current);
      autoplayTimer.current = null;
    }
  }, []);

  useEffect(() => {
    if (!emblaApi) return;

    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);

    startAutoplay();

    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
      stopAutoplay();
    };
  }, [emblaApi, onSelect, startAutoplay, stopAutoplay]);

  return (
    <>
      {/* ── Mobile carousel ── */}
      <div
        className="md:hidden w-full"
        onMouseEnter={stopAutoplay}
        onMouseLeave={startAutoplay}
        onTouchStart={stopAutoplay}
        onTouchEnd={startAutoplay}>
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex">
            {METRICS.map((metric) => (
              <div
                key={metric.label}
                className="flex-[0_0_calc(50%-4px)] min-w-0 mx-2">
                <MetricCard {...metric} compact />
              </div>
            ))}
          </div>
        </div>

        {/* Dots */}
        <div className="mt-3 flex items-center justify-center gap-0.5">
          {METRICS.map((_, i) => (
            <button
              key={i}
              onClick={() => emblaApi?.scrollTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`
          h-0.5 rounded-sm transition-all duration-200 border-0 p-0 cursor-pointer
          ${
            selectedIndex === i
              ? "w-5 bg-primary opacity-100"
              : "w-1.5 bg-border opacity-40"
          }
        `}
            />
          ))}
        </div>
      </div>

      {/* ── Tablet / Desktop grid ── */}
      <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3">
        {METRICS.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </div>
    </>
  );
}
