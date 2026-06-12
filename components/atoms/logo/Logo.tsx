"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";

type LogoProps = {
  collapsed?: boolean;
  className?: string;
};

export function Logo({ collapsed = false, className }: LogoProps) {
  return (
    <div className="relative flex items-center overflow-hidden">
      <AnimatePresence mode="wait" initial={false}>
        {collapsed ? (
          <motion.div
            key="collapsed"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}>
            <Image
              src="/logo2.png"
              alt="revOpt"
              width={271}
              height={271}
              className="h-8 w-8 object-contain"
            />
          </motion.div>
        ) : (
          <motion.div
            key="expanded"
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -8 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}>
            <Image
              src="/logo.png"
              alt="revOpt"
              width={690}
              height={279}
              className={`h-14 w-auto object-contain ${className}`}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
