"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

/**
 * Landing showcase video. Same as the reference: a looping, muted, autoplaying
 * video that fills a black rounded block (object-fit: cover). The block starts
 * at full size and shrinks linearly as the page is scrolled (1 -> 0.7 over the
 * whole page). The video begins on a black frame, so it has no poster; with
 * "reduce motion" on, only a still frame (the poster) is shown.
 */
export function VideoBlock() {
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.7]);
  const reduce = useReducedMotion();

  return (
    <section className="h-[345px] w-full tab:h-[500px] vid:h-[850px]">
      <motion.div
        style={{ scale }}
        className="h-full w-full overflow-hidden rounded-[24px] bg-black will-change-transform"
      >
        <video
          className="size-full object-cover"
          src="/videos/showcase-v5.mp4"
          // The video starts on a black frame, so no poster is shown while it loads
          // (the block itself is black). Only with "reduce motion" a still is shown.
          poster={reduce ? "/images/showcase-poster-v5.jpg" : undefined}
          autoPlay={!reduce}
          loop
          muted
          playsInline
          preload="auto"
          aria-label="Showcase of Mardova's projects: Satwarta, SunlitMap, W MIL, Skinning, and EyeVoice"
        />
      </motion.div>
    </section>
  );
}
