"use client";

import { motion } from "motion/react";

/**
 * Page transition used when a project page opens. Measured on the reference:
 * the top of the page (title block and hero image) starts 125px lower and
 * transparent, and both values follow one spring (stiffness 90, damping 17,
 * about 0.7s) that begins ~30ms after the click.
 */
const SPRING = { type: "spring", stiffness: 90, damping: 17.2, mass: 1, delay: 0.03 } as const;

export function PageEnter({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 125 }}
      animate={{ opacity: 1, y: 0 }}
      transition={SPRING}
    >
      {children}
    </motion.div>
  );
}
