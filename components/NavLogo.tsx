"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const AVATAR_SIZE = 36; // px, diameter of the small photo in the navbar
const AVATAR_GAP = 10; // px between the photo and the name
const NAV_HEIGHT = 76; // px, the sticky navbar covers this much of the viewport top

/**
 * Logo in the navbar: the name, plus a small round copy of the profile photo
 * on its left whenever the big photo of the home page is out of sight (scrolled
 * under the navbar, or on any other page). The photo appears with the same
 * spin as the hero photo, and the name slides right to make room.
 */
export function NavLogo({ name, hideNameOnPhone = false }: { name: string; hideNameOnPhone?: boolean }) {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [showAvatar, setShowAvatar] = useState(false);

  useEffect(() => {
    const heroPhoto = document.getElementById("hero-photo");
    if (!heroPhoto) {
      setShowAvatar(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => setShowAvatar(!entry.isIntersecting),
      { rootMargin: `-${NAV_HEIGHT}px 0px 0px 0px` },
    );
    observer.observe(heroPhoto);
    return () => observer.disconnect();
  }, [pathname]);

  const slide = reduce ? { duration: 0 } : { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <span className="flex items-center">
      <AnimatePresence initial={false}>
        {showAvatar && (
          <motion.span
            key="avatar"
            aria-hidden="true"
            className="flex shrink-0 overflow-hidden"
            initial={{ width: 0, marginRight: 0 }}
            animate={{ width: AVATAR_SIZE, marginRight: AVATAR_GAP }}
            exit={{ width: 0, marginRight: 0 }}
            transition={slide}
          >
            <motion.span
              className="block shrink-0 overflow-hidden rounded-full bg-placeholder"
              style={{ width: AVATAR_SIZE, height: AVATAR_SIZE }}
              // Same spin as the hero photo: starts tilted, small and transparent.
              initial={{ opacity: 0, scale: 0.5, rotate: 12 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.5, rotate: 12 }}
              transition={
                reduce
                  ? { duration: 0 }
                  : {
                      opacity: { duration: 0.4, ease: "easeOut" },
                      scale: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                      rotate: { duration: 0.8, delay: 0.05, ease: [0.22, 1, 0.36, 1] },
                    }
              }
            >
              <Image
                src="/images/profile-v4.jpg"
                alt=""
                width={96}
                height={96}
                className="size-full object-cover"
              />
            </motion.span>
          </motion.span>
        )}
      </AnimatePresence>
      <span className={hideNameOnPhone ? "max-[420px]:hidden" : undefined}>{name}</span>
    </span>
  );
}
