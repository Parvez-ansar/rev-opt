"use client";

import * as Popover from "@radix-ui/react-popover";
import { Bell } from "lucide-react";

type Notification = {
  id: string;
  title: string;
  message: string;
  time: string;
  unread?: boolean;
};

type NotificationPopoverProps = {
  notifications?: Notification[];
};

export function NotificationPopover({
  notifications = [],
}: NotificationPopoverProps) {
  const hasNotifications = notifications.length > 0;

  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <button className="relative rounded-lg p-2 hover:bg-background transition">
          <Bell className="w-5 h-5 text-muted" />

          {/* show dot only if unread exists */}
          {notifications.some((n) => n.unread) && (
            <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-danger" />
          )}
        </button>
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          align="end"
          className="w-80 rounded-xl border border-border bg-surface shadow-soft p-3">
          <div className="mb-2 flex items-center justify-between">
            <h3 className="text-sm font-semibold text-foreground">
              Notifications
            </h3>

            {hasNotifications && (
              <button className="text-xs text-muted hover:text-foreground">
                Mark all read
              </button>
            )}
          </div>

          {/* EMPTY STATE */}
          {!hasNotifications ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <Bell className="w-8 h-8 text-muted mb-2 opacity-60" />
              <p className="text-sm text-muted">No notifications yet</p>
              <p className="text-xs text-muted">You’re all caught up 🎉</p>
            </div>
          ) : (
            <div className="max-h-72 overflow-y-auto space-y-2">
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className="rounded-lg p-2 hover:bg-background transition cursor-pointer">
                  <div className="flex items-start justify-between">
                    <p className="text-sm font-medium text-foreground">
                      {n.title}
                    </p>

                    {n.unread && (
                      <span className="h-2 w-2 rounded-full bg-danger mt-1" />
                    )}
                  </div>

                  <p className="text-xs text-muted">{n.message}</p>
                  <p className="text-[10px] text-muted mt-1">{n.time}</p>
                </div>
              ))}
            </div>
          )}

          <Popover.Arrow className="fill-surface" />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
