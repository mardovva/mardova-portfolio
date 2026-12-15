import { Reveal } from "./Reveal";
import { site } from "@/lib/content";

// Icon-only pill. The label sits in a grid cell that animates from 0fr to 1fr, so it
// slides open on hover or keyboard focus. Touch screens have no hover, so they always show it.
const pill =
  "group inline-flex h-11 items-center rounded-full bg-ink px-[10px] text-[16px] font-semibold uppercase leading-[19px] text-white outline-none transition-colors duration-200 hover:bg-[#333] focus-visible:bg-[#333] focus-visible:ring-2 focus-visible:ring-contrib-3 focus-visible:ring-offset-2";

const reveal =
  "grid grid-cols-[0fr] transition-[grid-template-columns] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] [@media(hover:none)]:grid-cols-[1fr] motion-reduce:transition-none";

const revealText =
  "block whitespace-nowrap pl-2 pr-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:delay-100 [@media(hover:none)]:opacity-100 motion-reduce:transition-none";

// Icons from Remix Icon (Apache 2.0), 24px grid, drawn in the pill's text colour.
const icons = {
  phone: "M21 16.42v3.536a1 1 0 0 1-.93.998Q19.415 21 19 21C10.163 21 3 13.837 3 5q0-.414.046-1.07A1 1 0 0 1 4.044 3H7.58a.5.5 0 0 1 .498.45q.034.344.064.552A13.9 13.9 0 0 0 9.35 8.003c.095.2.033.439-.147.567l-2.158 1.542a13.05 13.05 0 0 0 6.844 6.844l1.54-2.154a.46.46 0 0 1 .573-.149a13.9 13.9 0 0 0 4 1.205q.208.03.55.064a.5.5 0 0 1 .449.498",
  mail: "M3 3h18a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1m9.06 8.683L5.648 6.238L4.353 7.762l7.72 6.555l7.581-6.56l-1.308-1.513z",
  linkedin:
    "M18.336 18.339h-2.665v-4.177c0-.996-.02-2.278-1.39-2.278c-1.389 0-1.601 1.084-1.601 2.205v4.25h-2.666V9.75h2.56v1.17h.035c.358-.674 1.228-1.387 2.528-1.387c2.7 0 3.2 1.778 3.2 4.092v4.714M7.004 8.575a1.546 1.546 0 0 1-1.548-1.549a1.548 1.548 0 1 1 1.547 1.549m1.336 9.764H5.667V9.75H8.34zM19.67 3H4.33C3.594 3 3 3.58 3 4.297v15.406C3 20.42 3.594 21 4.328 21h15.339C20.4 21 21 20.42 21 19.703V4.297C21 3.581 20.4 3 19.666 3z",
  github:
    "M12.001 2c-5.525 0-10 4.475-10 10a9.99 9.99 0 0 0 6.837 9.488c.5.087.688-.213.688-.476c0-.237-.013-1.024-.013-1.862c-2.512.463-3.162-.612-3.362-1.175c-.113-.288-.6-1.175-1.025-1.413c-.35-.187-.85-.65-.013-.662c.788-.013 1.35.725 1.538 1.025c.9 1.512 2.337 1.087 2.912.825c.088-.65.35-1.087.638-1.337c-2.225-.25-4.55-1.113-4.55-4.938c0-1.088.387-1.987 1.025-2.687c-.1-.25-.45-1.275.1-2.65c0 0 .837-.263 2.75 1.024a9.3 9.3 0 0 1 2.5-.337c.85 0 1.7.112 2.5.337c1.913-1.3 2.75-1.024 2.75-1.024c.55 1.375.2 2.4.1 2.65c.637.7 1.025 1.587 1.025 2.687c0 3.838-2.337 4.688-4.562 4.938c.362.312.675.912.675 1.85c0 1.337-.013 2.412-.013 2.75c0 .262.188.574.688.474A10.02 10.02 0 0 0 22 12c0-5.525-4.475-10-10-10",
  time: "M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10s-4.477 10-10 10m1-10V7h-2v7h6v-2z",
};

const contacts = [
  { label: site.whatsappDisplay, href: site.whatsappHref, external: true, icon: icons.phone },
  { label: site.email, href: site.emailHref, external: false, icon: icons.mail },
  { label: "LinkedIn", href: site.linkedinHref, external: true, icon: icons.linkedin },
  { label: "GitHub", href: site.githubHref, external: true, icon: icons.github },
  { label: site.timezone, href: site.mapsHref, external: true, icon: icons.time },
];

export function Footer() {
  return (
    <footer id="contact" className="mx-5 pb-10 pt-[115px] md:mx-8">
      <Reveal className="flex flex-col items-center gap-9">
        <h2 className="max-w-[1000px] text-center font-tight text-[clamp(56px,8.82vw,127px)] font-medium leading-none tracking-[-0.03em] text-ink">
          Meet me in your thumb
        </h2>
        <ul className="flex max-w-[1000px] flex-wrap items-center justify-center gap-3">
          {contacts.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                className={pill}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6 shrink-0 fill-current">
                  <path d={c.icon} />
                </svg>
                <span className={reveal}>
                  <span className="min-w-0 overflow-hidden">
                    <span className={revealText}>{c.label}</span>
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
      <p className="mt-[120px] border-t border-ink/10 pt-8 text-center text-[16px] font-medium leading-[19px] text-muted">
        &copy; 2026 {site.name}
      </p>
    </footer>
  );
}
