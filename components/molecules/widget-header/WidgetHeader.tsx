"use client";

import type { ReactNode } from "react";
import { InfoButton } from "@/components/atoms/info-button/InfoButton";

type WidgetHeaderProps = {
  title: string;
  subtitle?: string;
  tooltip?: ReactNode;
  /** Renders below the title row — use for legends, filters, or controls. */
  actions?: ReactNode;
  /** Renders inline on the right at lg+ only — use for compact controls like scenario toggles. */
  trailing?: ReactNode;
};

export function WidgetHeader({
  title,
  subtitle,
  tooltip,
  actions,
  trailing,
}: WidgetHeaderProps) {
  return (
    <div className="flex flex-col gap-3 min-w-0">
      <div className="flex flex-col gap-2 min-w-0 lg:flex-row lg:items-start lg:justify-between lg:gap-4">
        <div className="flex items-start gap-1.5 min-w-0">
          <div className="min-w-0">
            <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
              <span className="text-sm font-semibold text-foreground leading-snug">
                {title}
              </span>
              {subtitle ? (
                <span className="text-sm text-muted leading-snug">{subtitle}</span>
              ) : null}
            </div>
          </div>
          {tooltip ? (
            <InfoButton
              label={`${title} information`}
              content={tooltip}
            />
          ) : null}
        </div>

        {trailing ? (
          <div className="w-full min-w-0 shrink-0 lg:w-auto">{trailing}</div>
        ) : null}
      </div>

      {actions ? <div className="w-full min-w-0">{actions}</div> : null}
    </div>
  );
}
