"use client";

import { motion, useReducedMotion } from "motion/react";

type Props = {
  text: string;
  /** Seconds before the first character starts. */
  delay?: number;
  /** Seconds between two characters. */
  stagger?: number;
};

/**
 * Character-by-character reveal (fade + rise), like the reference's hero text.
 * Words stay unbreakable so line wrapping behaves like normal text.
 */
export function SplitChars({ text, delay = 0, stagger = 0.025 }: Props) {
  const reduce = useReducedMotion();
  if (reduce) return <span>{text}</span>;

  let index = 0;
  const words = text.split(" ");

  return (
    <span>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <span key={w}>
            <span style={{ whiteSpace: "nowrap" }}>
              {Array.from(word).map((char, c) => {
                const i = index++;
                return (
                  <motion.span
                    key={c}
                    style={{ display: "inline-block", willChange: "transform" }}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: delay + i * stagger, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {char}
                  </motion.span>
                );
              })}
            </span>
            {w < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </span>
  );
}
