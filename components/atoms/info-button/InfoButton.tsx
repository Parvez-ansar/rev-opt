"use client";

import type { ReactNode } from "react";
import { Info } from "lucide-react";
import { Tooltip } from "@/components/atoms/tooltip/Tooltip";

type InfoButtonProps = {
  label: string;
  content: ReactNode;
};

export function InfoButton({ label, content }: InfoButtonProps) {
  return (
    <Tooltip content={content}>
      <button
        type="button"
        aria-label={label}
        className="rounded-md p-0.5 text-muted transition-colors hover:text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20">
        <Info className="h-3.5 w-3.5" />
      </button>
    </Tooltip>
  );
}
