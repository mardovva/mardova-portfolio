"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { HeroLogos, LOGO_COUNT, LOGO_STAGGER } from "./HeroLogos";
import { hero } from "@/lib/content";

// Timing of the hero animation, in seconds: every line fades in (and rises a little) one
// after the other, and the logos pop in one by one between the headline and the paragraphs.
const FIRST_DELAY = 0.2; // the first line starts this long after page load
const LINE_STEP = 0.08; // gap between the start of two lines
const LOGO_POP = 0.3; // one logo popping in (see HeroLogos)

/** One line of text that fades in at `delay`. */
function FadeLine({ children, delay, className }: { children: string; delay: number; className?: string }) {
  return (
    <motion.span
      className={className}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.span>
  );
}

// A paragraph with a line break must stay one line per row on desktop; the font
// size scales down with the viewport so the long line never wraps.
const NO_WRAP_LINE =
  "block md:whitespace-nowrap md:text-[min(20px,calc((min(100vw,1440px)_-_104px)_*_0.0172))]";

export function Hero() {
  const titleLines = hero.title.split("\n");
  // Start time of every line, in reading order: headline lines, the logos, then the paragraph lines.
  let cursor = FIRST_DELAY;
  const titleDelays = titleLines.map(() => (cursor += LINE_STEP) - LINE_STEP);
  const logosDelay = cursor;
  cursor += LOGO_COUNT * LOGO_STAGGER + LOGO_POP * 0.5;
  const paragraphDelays = hero.paragraphs.map((p) => p.split("\n").map(() => (cursor += LINE_STEP) - LINE_STEP));
  return (
    <section id="top" className="mx-5 pb-[120px] md:px-8">
      <div className="grid grid-cols-1 md:grid-cols-[588fr_748fr]">
        <div className="pt-10 md:pt-20">
          <motion.div
            id="hero-photo"
            className="size-[220px] overflow-hidden rounded-full bg-placeholder md:size-[clamp(200px,24.3vw,350px)]"
            // Starts rotated so the head looks upright, then spins back to the
            // photo's natural head tilt.
            initial={{ opacity: 0, scale: 0.94, rotate: 12 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{
              opacity: { duration: 0.5, ease: "easeOut" },
              scale: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
              rotate: { duration: 1.0, delay: 0.1, ease: [0.22, 1, 0.36, 1] },
            }}
          >
            <Image
              src="/images/profile-v3.jpg"
              alt="Portrait of Mardova"
              width={800}
              height={800}
              priority
              className="size-full object-cover"
            />
          </motion.div>
        </div>

        <div className="flex flex-col gap-12 pt-10 md:pt-20">
          <h1 className="font-tight text-[clamp(40px,6.4vw,92px)] font-medium leading-none tracking-[-0.03em] text-ink">
            {titleLines.map((line, l) => (
              <FadeLine key={l} delay={titleDelays[l]} className="block whitespace-nowrap">
                {line}
              </FadeLine>
            ))}
          </h1>
          <div className="flex max-w-[560px] flex-col gap-6 text-[20px] font-medium leading-6 text-ink">
            <HeroLogos delay={logosDelay} />
            {hero.paragraphs.map((p, i) => (
              <p key={i}>
                {p.split("\n").map((line, l) => (
                  <FadeLine key={l} delay={paragraphDelays[i][l]} className={p.includes("\n") ? NO_WRAP_LINE : "block"}>
                    {line}
                  </FadeLine>
                ))}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
