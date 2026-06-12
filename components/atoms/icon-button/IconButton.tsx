"use client";

import { motion } from "motion/react";
import type { HTMLMotionProps } from "motion/react";

type IconButtonProps = HTMLMotionProps<"button">;

export function IconButton({ className, children, ...props }: IconButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      transition={{ duration: 0.15 }}
      className={`
        inline-flex h-10 w-10 items-center justify-center
        rounded-xl border border-border
        bg-surface text-muted
        transition-colors
        hover:bg-background hover:text-foreground
        focus:outline-none focus:ring-2 focus:ring-primary/20
        ${className ?? ""}
      `}
      {...props}>
      {children}
    </motion.button>
  );
}
