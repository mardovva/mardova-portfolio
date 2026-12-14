import Link from "next/link";
import { LogoLink } from "./LogoLink";
import { NavLogo } from "./NavLogo";
import { site } from "@/lib/content";

export function Nav() {
  return (
    <header className="sticky top-0 z-50 h-[76px] bg-white/80 backdrop-blur-[15px]">
      <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between px-5 md:px-8 desk:px-[51px]">
        <LogoLink className="text-[16px] font-semibold uppercase leading-[19px] text-ink">
          <NavLogo name={site.name} />
        </LogoLink>
        <div className="flex items-center gap-8">
          <nav className="nav-links hidden gap-8 text-[16px] font-semibold uppercase leading-[19px] text-ink md:flex">
            <Link href="/#work">Work</Link>
            <Link href="/#about">About</Link>
          </nav>
          <Link
            href="/#contact"
            className="inline-flex h-11 items-center rounded-full bg-ink px-6 text-[16px] font-semibold uppercase leading-[19px] text-white transition-colors duration-200 hover:bg-[#333] max-md:px-4 max-md:text-[12px]"
          >
            Contact
          </Link>
        </div>
      </div>
    </header>
  );
}
