"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { LifeBuoy } from "lucide-react";

type SupportCardProps = {
  collapsed?: boolean;
};

export function SupportCard({ collapsed = false }: SupportCardProps) {
  if (collapsed) {
    return (
      <Link href="/support" aria-label="Contact Support">
        <motion.div
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          className="
            flex h-12 items-center justify-center
            rounded-xl border border-border
            bg-surface text-muted
            hover:text-foreground
          ">
          <LifeBuoy className="h-5 w-5" />
        </motion.div>
      </Link>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="
        rounded-2xl border border-border
        bg-surface p-4 shadow-soft
      ">
      <div className="mb-3 flex items-center gap-3">
        <div className="rounded-xl bg-primary/10 p-2 text-primary">
          <LifeBuoy className="h-5 w-5" />
        </div>

        <div>
          <p className="text-sm font-semibold text-foreground">Need Help?</p>

          <p className="text-xs text-muted">Our team is here for you.</p>
        </div>
      </div>

      <Link
        href="/support"
        className="
          inline-flex w-full items-center justify-center
          rounded-xl bg-primary px-4 py-2
          text-sm font-medium text-white
          transition-opacity hover:opacity-90
        ">
        Contact Support
      </Link>
    </motion.div>
  );
}
