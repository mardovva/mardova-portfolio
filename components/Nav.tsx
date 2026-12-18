import Link from "next/link";
import { LogoLink } from "./LogoLink";
import { NavLogo } from "./NavLogo";
import { contacts } from "@/lib/contacts";
import { site } from "@/lib/content";

function BackIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-5 transition-transform duration-200 group-hover:-translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 10H4M9 5l-5 5 5 5" />
    </svg>
  );
}

/** `back`: on a project page, show a button that returns to the Work section of the home page. */
export function Nav({ back = false }: { back?: boolean }) {
  return (
    <header className="sticky top-0 z-50 h-[76px] bg-white/80 backdrop-blur-[15px]">
      <div className="mx-auto flex h-full w-full max-w-[1440px] items-center justify-between px-5 md:px-8 desk:px-[51px]">
        <div className="flex items-center gap-3">
          {back ? (
            <Link
              href="/#work"
              aria-label="Back to projects"
              className="group grid size-11 place-items-center rounded-full border border-ink/10 text-ink transition-colors duration-200 hover:bg-ink hover:text-white focus-visible:bg-ink focus-visible:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-contrib-3 focus-visible:ring-offset-2"
            >
              <BackIcon />
            </Link>
          ) : null}
          <LogoLink className="text-[16px] font-semibold uppercase leading-[19px] text-ink">
            <NavLogo name={site.name} hideNameOnPhone={back} />
          </LogoLink>
        </div>
        <div className="flex items-center gap-3 md:gap-8">
          <nav className="nav-links flex gap-3 text-[12px] font-semibold uppercase leading-[19px] text-ink md:gap-8 md:text-[16px]">
            <Link href="/#work">Work</Link>
            <Link href="/#about">About</Link>
          </nav>
          {/* Hovering (or keyboard-focusing) the button pops the contact icons open below it. */}
          <div className="group relative">
            <Link
              href="/#contact"
              className="inline-flex h-11 items-center rounded-full bg-ink px-6 text-[16px] font-semibold uppercase leading-[19px] text-white transition-colors duration-200 hover:bg-[#333] max-md:px-4 max-md:text-[12px]"
            >
              Contact
            </Link>
            {/* pt-3 keeps the pointer inside the group while it moves from the button to the icons. */}
            <div className="pointer-events-none invisible absolute right-0 top-full pt-3 group-has-[:focus-visible]:pointer-events-auto group-has-[:focus-visible]:visible group-hover:pointer-events-auto group-hover:visible max-md:hidden">
              <ul className="flex h-11 items-center gap-1 rounded-full bg-white px-2 opacity-0 shadow-[0_8px_24px_rgba(0,0,0,0.12)] ring-1 ring-ink/5 transition-opacity duration-200 group-has-[:focus-visible]:opacity-100 group-hover:opacity-100 motion-reduce:transition-none">
                {contacts.map((c, i) => (
                  <li
                    key={c.label}
                    className="scale-50 opacity-0 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-has-[:focus-visible]:scale-100 group-has-[:focus-visible]:opacity-100 group-hover:scale-100 group-hover:opacity-100 motion-reduce:transition-none"
                    style={{ transitionDelay: `${i * 40}ms` }}
                  >
                    <a
                      href={c.href}
                      aria-label={c.label}
                      title={c.label}
                      className="grid size-9 place-items-center rounded-full text-ink/60 outline-none transition-colors duration-200 hover:bg-ink/5 hover:text-ink focus-visible:bg-ink/5 focus-visible:text-ink focus-visible:ring-2 focus-visible:ring-ink"
                      {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                        className="size-[22px] fill-none stroke-current"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        {c.line.map((d) => (
                          <path key={d} d={d} />
                        ))}
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
