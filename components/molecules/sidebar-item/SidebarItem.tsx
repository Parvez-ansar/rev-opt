"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import type { LucideIcon } from "lucide-react";

import { NavIcon } from "@/components/atoms/nav-icon/NavIcon";

type SidebarItemProps = {
  href: string;
  label: string;
  icon: LucideIcon;
  collapsed?: boolean;
  layoutId: string;
};

export function SidebarItem({
  href,
  label,
  icon,
  collapsed = false,
  layoutId,
}: SidebarItemProps) {
  const pathname = usePathname();

  const isActive = href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={`
        group relative flex h-12 items-center  rounded-xl px-3 ${collapsed ? "justify-center" : ""}
      `}>
      {/* ✅ SINGLE SHARED ANIMATED PILL */}
      {isActive && (
        <motion.span
          layoutId={layoutId}
          className="absolute inset-0 rounded-xl bg-primary/10"
          transition={{
            type: "spring",
            stiffness: 500,
            damping: 40,
          }}
        />
      )}

      {/* CONTENT */}
      <div
        className={`
          relative z-10 flex items-center gap-3
          transition-colors
          ${isActive ? "text-primary font-medium" : "text-muted"}
        `}>
        <NavIcon icon={icon} />
        {!collapsed && <span className="text-sm font-medium">{label}</span>}
      </div>

      {/* subtle hover (NOT same color as active) */}
      {!isActive && (
        <span className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-5 bg-foreground" />
      )}
    </Link>
  );
}
