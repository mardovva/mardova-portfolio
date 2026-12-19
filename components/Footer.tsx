import { Reveal } from "./Reveal";
import { contacts } from "@/lib/contacts";
import { site } from "@/lib/content";

// Icon-only pill. The label sits in a grid cell that animates from 0fr to 1fr, so it
// slides open on hover or keyboard focus. Touch screens have no hover, so they always show it.
const pill =
  "group inline-flex h-11 items-center rounded-full bg-white px-[10px] text-[16px] font-semibold uppercase leading-[19px] text-ink/60 shadow-[0_8px_24px_rgba(0,0,0,0.12)] outline-none ring-1 ring-ink/5 transition-colors duration-200 hover:text-ink focus-visible:text-ink focus-visible:ring-2 focus-visible:ring-ink";

const reveal =
  "grid grid-cols-[0fr] transition-[grid-template-columns] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr] [@media(hover:none)]:grid-cols-[1fr] motion-reduce:transition-none";

const revealText =
  "block whitespace-nowrap pl-2 pr-2 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 group-hover:delay-100 [@media(hover:none)]:opacity-100 motion-reduce:transition-none";

export function Footer() {
  return (
    <footer id="contact" className="mx-5 pb-10 pt-[115px] md:mx-8">
      <Reveal className="flex flex-col items-center gap-9">
        <h2 className="max-w-[1000px] text-balance text-center font-tight text-[clamp(56px,8.82vw,127px)] font-medium leading-none tracking-[-0.03em] text-ink">
          Don&rsquo;t be a stranger, say hi.
        </h2>
        <ul className="flex max-w-[1000px] flex-wrap items-center justify-center gap-3">
          {contacts.map((c) => (
            <li key={c.label}>
              <a
                href={c.href}
                className={pill}
                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <svg
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  className="size-6 shrink-0 fill-none stroke-current"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  {c.line.map((d) => (
                    <path key={d} d={d} />
                  ))}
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
