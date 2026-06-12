"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  LayoutDashboard,
  Building2,
  BadgeIndianRupee,
  TrendingUp,
  Users,
  FileText,
  Bell,
  Settings,
  PlugZap,
  Menu,
  X,
} from "lucide-react";

import { Logo } from "@/components/atoms/logo/Logo";
import { IconButton } from "@/components/atoms/icon-button/IconButton";
import { SidebarItem } from "@/components/molecules/sidebar-item/SidebarItem";
import { SupportCard } from "@/components/molecules/support-card/SupportCard";
import { ThemeSwitcher } from "@/components/atoms/theme-switcher/ThemeSwitcher";

const NAV_ITEMS = [
  { label: "Dashboard", href: "/", icon: LayoutDashboard },
  { label: "Forecasting", href: "/forecasting", icon: TrendingUp },
  { label: "Properties", href: "/properties", icon: Building2 },
  { label: "Pricing", href: "/pricing", icon: BadgeIndianRupee },
  { label: "Competitor Analysis", href: "/competitor-analysis", icon: Users },
  { label: "Reports", href: "/reports", icon: FileText },
  // { label: "Alerts", href: "/alerts", icon: Bell },
  // { label: "Settings", href: "/settings", icon: Settings },
  { label: "Integrations", href: "/integrations", icon: PlugZap },
];

export function Sidebar() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  return (
    <>
      {/* ================= DESKTOP ================= */}
      <aside className="hidden xl:flex w-sidebar flex-col border-r border-border bg-sidebar">
        <div className="p-4">
          <Logo />
        </div>

        <nav className="flex flex-col px-3">
          {NAV_ITEMS.map((item) => (
            <SidebarItem
              key={item.href}
              href={item.href}
              label={item.label}
              icon={item.icon}
              layoutId="active-sidebar-pill-desktop"
            />
          ))}
        </nav>

        <div className="p-4 mt-auto grow flex items-end">
          <div className="flex items-center justify-between px-2 py-3 mt-auto">
            <div className="flex flex-col">
              <span className="text-sm font-medium text-foreground">
                Appearance
              </span>

              <span className="text-xs text-muted">
                Toggle light and dark mode
              </span>
            </div>

            <div className="shrink-0 mt-auto ">
              <ThemeSwitcher />
            </div>
          </div>
        </div>
      </aside>

      {/* ================= TABLET RAIL ================= */}
      <aside className="hidden md:flex xl:hidden w-[72px] flex-col border-r border-border bg-sidebar">
        <div className="p-3 flex justify-center">
          <IconButton onClick={() => setDrawerOpen(true)}>
            <Menu className="h-5 w-5" />
          </IconButton>
        </div>

        <nav className="flex flex-col px-2">
          {NAV_ITEMS.map((item) => (
            <SidebarItem
              key={item.href}
              href={item.href}
              label={item.label}
              icon={item.icon}
              collapsed
              layoutId="active-sidebar-pill-rail"
            />
          ))}
        </nav>
      </aside>

      {/* ================= MOBILE DRAWER ================= */}
      <AnimatePresence mode="wait">
        {drawerOpen && (
          <>
            {/* BACKDROP */}
            <motion.div
              key="backdrop"
              className="fixed inset-0 z-40 bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
            />

            {/* DRAWER */}
            <motion.aside
              key="drawer"
              className="fixed left-0 top-0 bottom-0 z-50 w-sidebar bg-sidebar border-r border-border"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}>
              <div className="p-4 flex justify-between items-center">
                <Logo />
                <IconButton onClick={() => setDrawerOpen(false)}>
                  <X className="h-5 w-5" />
                </IconButton>
              </div>

              <nav className="flex flex-col px-3">
                {NAV_ITEMS.map((item) => (
                  <SidebarItem
                    key={item.href}
                    href={item.href}
                    label={item.label}
                    icon={item.icon}
                    layoutId="active-sidebar-pill-drawer"
                  />
                ))}
              </nav>

              <div className="p-4 mt-auto grow flex items-end">
                <div className="flex items-center justify-between px-2 py-3 mt-auto">
                  <div className="flex flex-col">
                    <span className="text-sm font-medium text-foreground">
                      Appearance
                    </span>

                    <span className="text-xs text-muted">
                      Toggle light and dark mode
                    </span>
                  </div>

                  <div className="shrink-0 mt-auto ">
                    <ThemeSwitcher />
                  </div>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
