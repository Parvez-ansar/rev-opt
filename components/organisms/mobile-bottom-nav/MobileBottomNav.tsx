"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import {
  BadgeIndianRupee,
  FileText,
  LayoutDashboard,
  Settings,
  TrendingUp,
} from "lucide-react";

const NAV_ITEMS = [
  { label: "Home", href: "/", icon: LayoutDashboard },
  { label: "Pricing", href: "/pricing", icon: BadgeIndianRupee },
  { label: "Forecast", href: "/forecasting", icon: TrendingUp },
  { label: "Reports", href: "/reports", icon: FileText },
  { label: "Settings", href: "/settings", icon: Settings },
];

const ACTIVE_PILL_ID = "mobile-nav-pill";

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden px-3 pb-3">
      {/* floating dock container */}
      <div className="bg-surface/80 backdrop-blur-xl border border-border shadow-soft rounded-2xl">
        <div className="grid grid-cols-5 py-2">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;

            return (
              <Link key={item.href} href={item.href} className="relative">
                <motion.div
                  whileTap={{ scale: 0.92 }}
                  className="relative flex flex-col items-center justify-center py-2">
                  {/* ACTIVE BACKGROUND */}
                  {active && (
                    <motion.div
                      layoutId={ACTIVE_PILL_ID}
                      className="absolute inset-x-2 -top-1 bottom-0 rounded-xl bg-primary/15"
                      transition={{
                        type: "spring",
                        stiffness: 500,
                        damping: 35,
                      }}
                    />
                  )}

                  {/* ICON */}
                  <Icon
                    className={`h-5 w-5 transition-colors ${
                      active ? "text-primary" : "text-muted"
                    }`}
                  />

                  {/* LABEL */}
                  <span
                    className={`text-[11px] mt-1 transition-all ${
                      active ? "text-foreground font-medium" : "text-muted"
                    }`}>
                    {item.label}
                  </span>
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
