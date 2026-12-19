"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

/**
 * A phone-shaped video shown in the middle of an outcome frame. It plays muted and looped
 * only while it is on screen, so it does not use the processor (or load much) out of view.
 * With "reduce motion" on, only the poster picture is shown.
 */
export function OutcomeVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const video = ref.current;
    if (!video || reduce) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduce]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      loop
      muted
      playsInline
      preload="metadata"
      aria-label={label}
      // The clip has rounded phone corners on a white backdrop; rounding the element hides them.
      className="h-full w-auto max-w-full rounded-[5%/2.3%] object-contain"
    />
  );
}
