"use client";

import { motion, useScroll, useTransform } from "motion/react";

/**
 * Landing "video" block. The video is not ready yet, so it only shows a small
 * "soon" label. Same as the reference: the block starts at full size and
 * shrinks linearly as the page is scrolled (1 -> 0.7 over the whole page).
 */
export function VideoBlock() {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.7]);

  return (
    <section className="h-[min(59vw,850px)] min-h-[420px] w-full">
      <motion.div
        style={{ scale }}
        className="grid h-full w-full place-items-center overflow-hidden rounded-[24px] bg-black will-change-transform"
      >
        <span className="text-[14px] font-medium leading-none text-white/60">soon</span>
      </motion.div>
    </section>
  );
}
