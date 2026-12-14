"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { useState } from "react";

// Spring measured on the reference: peaks after ~0.22s with ~1% overshoot.
const spring = { type: "spring", stiffness: 500, damping: 35, mass: 1 } as const;

const h4 = "font-tight text-[28px] font-medium leading-[38px] tracking-[-0.02em] text-ink";

/**
 * "Next project" link at the bottom of a project page. On hover the title and
 * one-liner fade to 30% while the preview image rises 108px over them.
 */
export function NextProject({ slug, name, headline }: { slug: string; name: string; headline: string }) {
  const [active, setActive] = useState(false);

  return (
    <motion.div
      className="relative overflow-hidden"
      animate={active ? "hover" : "rest"}
      initial="rest"
      onHoverStart={() => setActive(true)}
      onHoverEnd={() => setActive(false)}
    >
      <Link
        href={`/${slug}`}
        className="mt-6 block outline-none"
        onFocus={() => setActive(true)}
        onBlur={() => setActive(false)}
      >
        <motion.div
          variants={{ rest: { opacity: 1 }, hover: { opacity: 0.3 } }}
          transition={spring}
          className="grid grid-cols-1 md:grid-cols-[588px_1fr]"
        >
          <div className="pr-0 pt-10 md:pr-12 md:pt-20">
            <p className="font-tight text-[clamp(48px,6.1vw,88px)] font-medium leading-[1.19] tracking-[-0.02em] text-ink">
              {name}
            </p>
          </div>
          <p className={`${h4} pt-6 md:pt-[99px]`}>{headline}</p>
        </motion.div>

        {/* 314px window; the image is taller and is clipped by the wrapper above */}
        <div className="relative z-10 mt-16 h-[314px]">
          <motion.div
            variants={{ rest: { y: 0 }, hover: { y: -108 } }}
            transition={spring}
            className="relative h-[480px] overflow-hidden rounded-t-[24px] bg-[#efefef] md:h-[750px]"
          >
            <Image
              src={`/images/projects/${slug}-hero.jpg`}
              alt={`${name} preview`}
              fill
              sizes="(min-width: 1200px) 1200px, 100vw"
              quality={85}
              className="object-cover"
            />
          </motion.div>
        </div>
      </Link>
    </motion.div>
  );
}
