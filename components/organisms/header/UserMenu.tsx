"use client";

import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { Settings, LogOut, User } from "lucide-react";

type UserMenuProps = {
  user: {
    name: string;
    role: string;
    avatar?: string;
  };
};

export function UserMenu({ user }: UserMenuProps) {
  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button className="flex items-center gap-2 rounded-xl px-2 py-1 hover:bg-background transition">
          <div className="h-8 w-8 rounded-full bg-primary text-white flex items-center justify-center text-xs font-semibold">
            {user.name.slice(0, 1).toUpperCase()}
          </div>

          <div className="hidden md:flex flex-col text-left">
            <span className="text-sm font-medium text-foreground leading-none">
              {user.name}
            </span>
            <span className="text-xs text-muted">{user.role}</span>
          </div>
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Content
        className="min-w-[180px] bg-surface border border-border rounded-xl p-2 shadow-soft z-50"
        align="end">
        <DropdownMenu.Item className="flex items-center gap-2 px-2 py-2 text-sm hover:bg-background rounded-lg cursor-pointer">
          <User className="w-4 h-4" />
          Profile
        </DropdownMenu.Item>

        <DropdownMenu.Item className="flex items-center gap-2 px-2 py-2 text-sm hover:bg-background rounded-lg cursor-pointer">
          <Settings className="w-4 h-4" />
          Settings
        </DropdownMenu.Item>

        <DropdownMenu.Separator className="h-px bg-border my-2" />

        <DropdownMenu.Item className="flex items-center gap-2 px-2 py-2 text-sm text-danger hover:bg-background rounded-lg cursor-pointer">
          <LogOut className="w-4 h-4" />
          Logout
        </DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  );
}
