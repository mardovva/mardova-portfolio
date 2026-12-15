"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The sticky "Featured work" title. For as long as the project cards scroll over it, the
 * title stays at a low opacity so the project names stay easy to read.
 */
export function FeaturedTitle() {
  const ref = useRef<HTMLDivElement>(null);
  const [covered, setCovered] = useState(false);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const title = ref.current?.getBoundingClientRect();
      if (!title) return;
      const cards = document.querySelectorAll<HTMLElement>("[data-project-card]");
      if (cards.length === 0) return;
      // Dim from the moment the first card reaches the title until the last card has
      // moved past it, so the gaps between two projects stay dimmed too.
      const first = cards[0].getBoundingClientRect();
      const last = cards[cards.length - 1].getBoundingClientRect();
      const overlaps = first.top < title.bottom && last.bottom > title.top;
      setCovered(overlaps);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`flex w-full flex-col items-center gap-12 transition-opacity duration-300 ease-out ${
        covered ? "opacity-[0.12]" : "opacity-100"
      }`}
    >
      <h2 className="w-full text-center font-tight text-[min(14.444vw,208px)] font-medium leading-none tracking-[-0.03em] text-ink">
        Featured work
      </h2>
      <p className="text-center text-[20px] font-semibold uppercase leading-5 text-muted">
        (Scroll to explore &amp; tap for details)
      </p>
    </div>
  );
}
