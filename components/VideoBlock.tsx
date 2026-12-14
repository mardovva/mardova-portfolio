"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * Landing showcase video. Same as the reference: a looping, muted, autoplaying
 * video that fills a black rounded block (object-fit: cover). The block starts
 * at full size and shrinks linearly as the page is scrolled (1 -> 0.7 over the
 * whole page). With "reduce motion" on, only the poster frame is shown.
 */
export function VideoBlock() {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.7]);
  const reduce = useReducedMotion();

  return (
    <section className="h-[min(59vw,850px)] min-h-[420px] w-full">
      <motion.div
        style={{ scale }}
        className="h-full w-full overflow-hidden rounded-[24px] bg-black will-change-transform"
      >
        <video
          className="size-full object-cover"
          src="/videos/showcase.mp4"
          poster="/images/showcase-poster.jpg"
          autoPlay={!reduce}
          loop
          muted
          playsInline
          preload="auto"
          aria-label="Showcase of Mardova's projects: Satwarta, SunlitMap, W MIL, Skinning and EyeVoice"
        />
      </motion.div>
    </section>
  );
}
