"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { HeroOrnaments } from "./HeroOrnaments";
import { SplitChars } from "./SplitChars";
import { hero } from "@/lib/content";

// Timing of the hero text animation, in seconds.
const CHAR_FADE = 0.6; // one character fading in (see SplitChars)
const CHAR_STAGGER = 0.009; // gap between two characters
const FIRST_DELAY = 0.35; // first line starts this long after page load
const SWEEP_LEAD = 0.12; // highlight starts this long after the last character starts
const SWEEP_DURATION = 0.4;
const PARAGRAPH_STAGGER = 0.15; // gap between paragraphs / lines
const NEXT_TEXT_OVERLAP = 0.15; // next text starts this long before the highlight ends
const LINE_GAP = 0.15; // the next line starts this long after the last character of the line before it has started

/** Seconds from page load until the highlight on `text` has finished. */
function highlightEnd(text: string, delay: number, stagger: number) {
  return delay + Array.from(text).length * stagger + SWEEP_LEAD + SWEEP_DURATION;
}

/**
 * Types the line in, then sweeps a black highlight over it (left to right)
 * once all characters are visible. The highlight is a second copy of the text
 * (white on black) revealed with a clip-path, so the text never goes invisible.
 */
function HighlightedLine({ text, delay, stagger }: { text: string; delay: number; stagger: number }) {
  const reduce = useReducedMotion();
  const sweepDelay = delay + Array.from(text).length * stagger + SWEEP_LEAD;

  return (
    <span className="relative inline-block max-w-full align-top [text-wrap:balance]">
      <SplitChars text={text} delay={delay} stagger={stagger} duration={CHAR_FADE} />
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 select-none bg-ink text-white"
        initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
        animate={{ clipPath: "inset(0 0% 0 0)" }}
        transition={{ delay: sweepDelay, duration: SWEEP_DURATION, ease: [0.22, 1, 0.36, 1] }}
      >
        {text}
      </motion.span>
    </span>
  );
}

/**
 * Start time of line `index` of a paragraph. The first line starts at `start`; every
 * following line starts LINE_GAP after the last character of the line before it has started.
 */
function lineDelay(lines: string[], index: number, start: number) {
  let delay = start;
  for (let l = 1; l <= index; l++) {
    delay += Array.from(lines[l - 1]).length * CHAR_STAGGER + LINE_GAP;
  }
  return delay;
}

// A paragraph with a line break must stay one line per row on desktop; the font
// size scales down with the viewport so the long line never wraps.
const NO_WRAP_LINE =
  "block md:whitespace-nowrap md:text-[min(20px,calc((min(100vw,1440px)_-_104px)_*_0.0172))]";

export function Hero() {
  // Every paragraph after the first starts once the highlight on the first
  // paragraph (its last line) is almost finished.
  const firstLines = hero.paragraphs[0].split("\n");
  const lastIndex = firstLines.length - 1;
  const afterHighlight =
    highlightEnd(firstLines[lastIndex], FIRST_DELAY + lastIndex * PARAGRAPH_STAGGER, CHAR_STAGGER) -
    NEXT_TEXT_OVERLAP;

  // When the last text has finished appearing; the logo ornaments pop in after that.
  let textEnd = highlightEnd(firstLines[lastIndex], FIRST_DELAY + lastIndex * PARAGRAPH_STAGGER, CHAR_STAGGER);
  hero.paragraphs.forEach((p, i) => {
    if (i === 0) return;
    const lines = p.split("\n");
    const last = lines.length - 1;
    const start = lineDelay(lines, last, afterHighlight + (i - 1) * PARAGRAPH_STAGGER);
    textEnd = Math.max(textEnd, start + Array.from(lines[last]).length * CHAR_STAGGER + CHAR_FADE);
  });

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
          <div className="relative">
            <h1 className="relative font-tight text-[clamp(56px,8.82vw,127px)] font-medium leading-none tracking-[-0.03em] text-ink">
              <SplitChars text={hero.title} delay={0.05} stagger={0.02} duration={0.5} />
            </h1>
            <HeroOrnaments delay={textEnd + 0.1} />
          </div>
          <div className="flex max-w-[560px] flex-col gap-6 text-[20px] font-medium leading-6 text-ink">
            {hero.paragraphs.map((p, i) => (
              <p key={i}>
                {p.split("\n").map((line, l) => (
                  <span
                    key={l}
                    className={p.includes("\n") ? NO_WRAP_LINE : "block"}
                  >
                    {i === 0 ? (
                      <HighlightedLine
                        text={line}
                        delay={FIRST_DELAY + l * PARAGRAPH_STAGGER}
                        stagger={CHAR_STAGGER}
                      />
                    ) : (
                      <SplitChars
                        text={line}
                        delay={lineDelay(p.split("\n"), l, afterHighlight + (i - 1) * PARAGRAPH_STAGGER)}
                        stagger={CHAR_STAGGER}
                        duration={CHAR_FADE}
                      />
                    )}
                  </span>
                ))}
              </p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
