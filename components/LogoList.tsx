import Image from "next/image";
import { logoFor } from "@/lib/logos";

/** A wrapping list of tool names, each with its logo on the left when a logo file exists. */
export function LogoList({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-3 ${className}`}>
      {items.map((name) => {
        const logo = logoFor(name);
        return (
          <li key={name} className="inline-flex items-center gap-2">
            {logo ? (
              <Image src={logo} alt="" aria-hidden="true" width={24} height={24} unoptimized className="size-6 shrink-0 object-contain" />
            ) : null}
            <span>{name}</span>
          </li>
        );
      })}
    </ul>
  );
}
