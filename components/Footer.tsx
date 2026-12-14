import { Reveal } from "./Reveal";
import { site } from "@/lib/content";

const pill =
  "inline-flex h-11 items-center rounded-full bg-ink px-6 text-[16px] font-semibold uppercase leading-[19px] text-white transition-colors duration-200 hover:bg-[#333]";

const contacts = [
  { label: site.whatsappDisplay, href: site.whatsappHref, external: true },
  { label: site.email, href: site.emailHref, external: false },
  { label: "LinkedIn", href: site.linkedinHref, external: true },
  { label: site.timezone, href: site.mapsHref, external: true },
];

export function Footer() {
  return (
    <footer id="contact" className="mx-5 border-t border-ink/10 pb-10 pt-[115px] md:mx-8">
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
                {c.label}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
      <p className="mt-[120px] text-center text-[16px] font-medium leading-[19px] text-muted">
        &copy; 2026 {site.name}
      </p>
    </footer>
  );
}
