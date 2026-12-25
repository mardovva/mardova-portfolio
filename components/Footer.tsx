import { ContactIcon } from "./ContactIcon";
import { contacts } from "@/lib/contacts";
import { site } from "@/lib/content";

const externalProps = { target: "_blank", rel: "noopener noreferrer" } as const;

const buttonBase =
  "inline-flex h-11 items-center gap-2.5 rounded-full px-6 text-[16px] font-medium leading-[19px] outline-none transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2";

export function Footer() {
  return (
    <footer id="contact" className="mx-5 pb-10 pt-[115px] md:mx-8">
      <div className="flex flex-col items-center gap-9">
        <h2 className="max-w-[1000px] text-balance text-center font-tight text-[clamp(56px,8.82vw,127px)] font-medium leading-none tracking-[-0.03em] text-ink">
          Don&rsquo;t be a stranger, say hi.
        </h2>
        <ul className="flex flex-wrap items-center justify-center gap-3">
          {contacts
            .filter((c) => c.cta)
            .map((c, i) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  className={`${buttonBase} ${
                    i === 0
                      ? "bg-ink text-white hover:bg-[#333]"
                      : "border border-ink text-ink hover:bg-ink hover:text-white"
                  }`}
                  {...(c.external ? externalProps : {})}
                >
                  <ContactIcon paths={c.line} className="size-5" />
                  {c.cta}
                </a>
              </li>
            ))}
        </ul>
      </div>
      <div className="mt-[120px] flex flex-col items-center gap-4 border-t border-ink/10 pt-6 md:flex-row md:justify-between">
        <p className="text-[16px] font-medium leading-[19px] text-muted">&copy; 2026 {site.name}</p>
        <ul className="flex items-center gap-2">
          {contacts.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  aria-label={c.label}
                  title={c.label}
                  className="grid size-11 place-items-center rounded-full text-ink/70 outline-none transition-colors duration-200 hover:text-ink focus-visible:text-ink focus-visible:ring-2 focus-visible:ring-ink"
                  {...(c.external ? externalProps : {})}
                >
                  <ContactIcon paths={c.line} className="size-6" />
                </a>
              </li>
            ))}
        </ul>
      </div>
    </footer>
  );
}
