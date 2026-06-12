import type { ReactNode } from "react";

import { Sidebar } from "@/components/organisms/sidebar/Sidebar";
import { MobileBottomNav } from "@/components/organisms/mobile-bottom-nav/MobileBottomNav";
import { Header } from "@/components/organisms/header/Header";

type DashboardLayoutProps = {
  children: ReactNode;
  header?: ReactNode;
};

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="h-dvh bg-background text-foreground">
      <div className="flex h-dvh">
        <Sidebar />

        <div className="flex min-w-0 flex-1 flex-col">
          {/* Header */}
          <Header
            hotelName="Hotel Galaxy Inn"
            location="Indore, Madhya Pradesh"
            user={{
              name: "Parvez",
              role: "Manager",
            }}
          />

          <main className="flex-1 px-4 py-4 pb-24 lg:px-6 lg:py-6 md:pb-6 overflow-y-auto">
            {children}
          </main>
        </div>
      </div>

      <MobileBottomNav />
    </div>
  );
}
