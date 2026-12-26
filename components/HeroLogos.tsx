"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

/** Tools and languages shown as a row of logos under the headline. */
const logos = [
  { name: "IEEE", src: "/images/logos/ieee.png" },
  { name: "Claude", src: "/images/logos/claude.svg" },
  { name: "ChatGPT", src: "/images/logos/chatgpt.svg" },
  { name: "Gemini", src: "/images/logos/gemini.svg" },
  { name: "Figma", src: "/images/logos/figma.svg" },
  { name: "GitHub", src: "/images/logos/github.svg" },
  { name: "Indonesian", src: "/images/logos/indonesian.png" },
  { name: "English", src: "/images/logos/english.png" },
] as const;

export const LOGO_COUNT = logos.length;
/** Seconds between two logos popping in. */
export const LOGO_STAGGER = 0.05;

/** `delay`: seconds from page load before the first logo pops in. */
export function HeroLogos({ delay }: { delay: number }) {
  const reduce = useReducedMotion();

  return (
    <div aria-hidden="true" className="flex select-none flex-wrap items-center gap-4">
      {logos.map((logo, i) => (
        <motion.span
          key={logo.name}
          className="block size-6 md:size-7"
          initial={reduce ? false : { opacity: 0, scale: 0.4, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: delay + i * LOGO_STAGGER, type: "spring", stiffness: 200, damping: 15 }}
        >
          <Image
            src={logo.src}
            alt=""
            width={64}
            height={64}
            unoptimized
            className="size-full object-contain drop-shadow-[0_3px_4px_rgba(0,0,0,0.2)]"
          />
        </motion.span>
      ))}
    </div>
  );
}
