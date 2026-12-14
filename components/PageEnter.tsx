"use client";

import { motion } from "motion/react";

/**
 * Page transition used when a project page opens (copied from the reference):
 * the top of the page (title block and hero image) starts 125px lower and
 * transparent, then fades and slides up in about half a second.
 */
export function PageEnter({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 125 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.35, 0, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}
