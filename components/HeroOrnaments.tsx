"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

/**
 * Logos placed around the hero headline, as small colourful ornaments (the logo plus a
 * soft shadow, no tile). The box matches the width of the headline text, 4.25em at the
 * headline's font size, so `x`/`y` (the centre of each logo, in % of that box) hold at every
 * screen size. They are spread around the text; the ones near a letter only touch its edge.
 */
const ornaments = [
  { name: "figma", src: "/images/logos/figma.svg", x: 2, y: -3, rotate: -12 },
  { name: "claude", src: "/images/logos/claude.svg", x: 46, y: -7, rotate: 9 },
  { name: "chatgpt", src: "/images/logos/chatgpt.svg", x: 100, y: 7, rotate: 11 },
  { name: "indonesian", src: "/images/logos/indonesian.svg", x: -3, y: 55, rotate: -8 },
  { name: "github", src: "/images/logos/github.svg", x: 104, y: 48, rotate: 8 },
  { name: "gemini", src: "/images/logos/gemini.svg", x: 24, y: 108, rotate: -6 },
  { name: "english", src: "/images/logos/english.svg", x: 82, y: 111, rotate: 10 },
] as const;

/** `delay`: seconds from page load before the first logo pops in. */
export function HeroOrnaments({ delay = 0.9 }: { delay?: number }) {
  const reduce = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 h-full select-none"
      style={{
        width: "4.25em",
        fontSize: "clamp(56px, 8.82vw, 127px)",
        ["--orn" as string]: "clamp(26px, 3.4vw, 48px)",
      }}
    >
      {ornaments.map((o, i) => (
        <motion.span
          key={o.name}
          className="absolute"
          style={{
            left: `${o.x}%`,
            top: `${o.y}%`,
            width: "var(--orn)",
            height: "var(--orn)",
            marginLeft: "calc(var(--orn) / -2)",
            marginTop: "calc(var(--orn) / -2)",
          }}
          initial={reduce ? false : { opacity: 0, scale: 0.4, rotate: o.rotate - 25 }}
          animate={{ opacity: 1, scale: 1, rotate: o.rotate }}
          transition={{ delay: delay + i * 0.09, type: "spring", stiffness: 160, damping: 14 }}
        >
          <Image
            src={o.src}
            alt=""
            width={64}
            height={64}
            unoptimized
            className="size-full object-contain drop-shadow-[0_6px_8px_rgba(0,0,0,0.25)]"
          />
        </motion.span>
      ))}
    </div>
  );
}
