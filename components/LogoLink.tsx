"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";

/** Set by the logo link so the next route change ends at the very top of the page. */
const flag = { toTop: false };

/**
 * The name/logo in the navbar. It always brings you to the very top of the home
 * page: on the home page it scrolls up smoothly, from another page it navigates
 * home and starts at the top.
 */
export function LogoLink({ className, children }: { className?: string; children: ReactNode }) {
  const pathname = usePathname();

  return (
    <Link
      href="/"
      className={className}
      onClick={(e) => {
        if (pathname === "/") {
          e.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
          // drop a leftover "#contact" / "#work" from the address bar
          if (window.location.hash) window.history.replaceState(null, "", "/");
        } else {
          flag.toTop = true;
        }
      }}
    >
      {children}
    </Link>
  );
}

/** Mounted once in the layout: finishes the "go to top" after a logo navigation. */
export function ScrollTopAfterLogo() {
  const pathname = usePathname();
  useEffect(() => {
    if (flag.toTop) {
      flag.toTop = false;
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname]);
  return null;
}
