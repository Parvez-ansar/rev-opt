"use client";

import * as RadixTooltip from "@radix-ui/react-tooltip";
import { useEffect, useState, type ReactElement, type ReactNode } from "react";

type TooltipProps = {
  content: ReactNode;
  children: ReactElement;
};

export function Tooltip({ content, children }: TooltipProps) {
  const [open, setOpen] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);

  useEffect(() => {
    setIsTouchDevice(
      window.matchMedia("(hover: none), (pointer: coarse)").matches,
    );
  }, []);

  return (
    <RadixTooltip.Provider delayDuration={200}>
      <RadixTooltip.Root
        open={open}
        onOpenChange={(next) => {
          // On touch devices, block Radix from opening via its own logic
          // (hover/focus). Opening is handled exclusively by onClick below.
          if (isTouchDevice && next) return;
          setOpen(next);
        }}>
        <RadixTooltip.Trigger
          asChild
          onClick={
            isTouchDevice
              ? (e) => {
                  e.preventDefault();
                  setOpen((prev) => !prev);
                }
              : undefined
          }>
          {children}
        </RadixTooltip.Trigger>

        <RadixTooltip.Portal>
          <RadixTooltip.Content
            side="top"
            align="center"
            sideOffset={8}
            collisionPadding={16}
            className="
              z-50 max-w-[260px] rounded-lg border border-border
              bg-surface px-3 py-2.5 shadow-soft
              text-xs text-foreground leading-relaxed
              animate-in fade-in-0 zoom-in-95
              data-[state=closed]:animate-out
              data-[state=closed]:fade-out-0
              data-[state=closed]:zoom-out-95
            ">
            {content}

            <RadixTooltip.Arrow className="fill-border" />
          </RadixTooltip.Content>
        </RadixTooltip.Portal>
      </RadixTooltip.Root>
    </RadixTooltip.Provider>
  );
}
