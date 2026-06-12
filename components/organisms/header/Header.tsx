"use client";

import { NotificationPopover } from "./NotificationPopover";
import { UserMenu } from "./UserMenu";
import { Logo } from "@/components/atoms/logo/Logo";

type HeaderProps = {
  hotelName: string;
  location: string;
  user: {
    name: string;
    role: string;
  };
};

export function Header({ hotelName, location, user }: HeaderProps) {
  return (
    <header className="h-header w-full border-b border-border bg-surface px-4 lg:px-6 flex items-center justify-between">
      {/* ================= LEFT ================= */}
      <div className="flex items-center gap-3">
        {/* LOGO (ONLY mobile + tablet) */}
        <div className="hidden sm:flex xl:hidden">
          <Logo collapsed />
        </div>
        <div className="flex sm:hidden">
          <Logo className="h-10!" />
        </div>

        {/* HOTEL INFO (hidden on very small screens if needed) */}
        <div className="flex flex-col">
          <h1 className="text-sm font-semibold text-foreground truncate">
            {hotelName}
          </h1>
          <p className="text-xs text-muted hidden sm:block">{location}</p>
        </div>
      </div>

      {/* ================= RIGHT ================= */}
      <div className="flex items-center gap-3">
        <NotificationPopover />

        <UserMenu user={user} />
      </div>
    </header>
  );
}
