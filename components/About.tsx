import Image from "next/image";
import { Reveal } from "./Reveal";
import { about, groups, type Row } from "@/lib/content";
import { logoFor, splitSkills } from "@/lib/logos";

const cols = "grid grid-cols-1 gap-4 md:grid-cols-[477fr_739fr] md:gap-[120px]";

const descriptionClass = "text-[20px] leading-[26px] text-body";

/**
 * A comma separated list of tools, each with its logo on the left. A list where no
 * tool has a logo (for example the spoken languages) stays a plain sentence.
 */
function SkillList({ list, spaced }: { list: string; spaced: boolean }) {
  const skills = splitSkills(list).map((name) => ({ name, logo: logoFor(name) }));
  if (!skills.some((skill) => skill.logo)) {
    return <p className={`${descriptionClass} ${spaced ? "mt-4" : ""}`}>{list}</p>;
  }
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-3 ${descriptionClass} ${spaced ? "mt-4" : ""}`}>
      {skills.map(({ name, logo }) => (
        <li key={name} className="inline-flex items-center gap-2">
          {logo ? (
            <Image src={logo} alt="" aria-hidden="true" width={24} height={24} unoptimized className="size-6 shrink-0 object-contain" />
          ) : null}
          <span>{name}</span>
        </li>
      ))}
    </ul>
  );
}

function TimelineRow({ row, withLogos = false }: { row: Row; withLogos?: boolean }) {
  return (
    <Reveal className={cols}>
      <p className="text-[24px] font-medium leading-[33.6px] tracking-[-0.04em] text-ink">{row.period}</p>
      <div className={row.logo ? "flex items-start gap-3" : undefined}>
        {row.logo ? (
          <Image
            src={row.logo}
            alt=""
            aria-hidden="true"
            width={44}
            height={32}
            unoptimized
            className="h-8 w-11 shrink-0 object-contain object-left"
          />
        ) : null}
        <div className="min-w-0">
          {row.title ? (
            <p className="text-[24px] font-medium leading-[33.6px] tracking-[-0.04em] text-ink">{row.title}</p>
          ) : null}
          {row.place ? (
            <p className="text-[24px] font-medium leading-[33.6px] tracking-[-0.04em] text-ink">{row.place}</p>
          ) : null}
          {row.description ? (
            withLogos ? (
              <SkillList list={row.description} spaced={Boolean(row.title || row.place)} />
            ) : (
              <p className={`${descriptionClass} ${row.title || row.place ? "mt-4" : ""}`}>{row.description}</p>
            )
          ) : null}
        </div>
      </div>
    </Reveal>
  );
}

export function About() {
  return (
    <section id="about" className="mx-5 flex scroll-mt-[76px] flex-col gap-[104px] md:px-8">
      <h2 className="text-left font-tight text-[clamp(56px,8.82vw,127px)] font-medium leading-none tracking-[-0.03em] text-ink">
        About
      </h2>

      <div className="flex flex-col gap-[120px] md:gap-[200px]">
        <Reveal className={cols}>
          <p className="font-tight text-[28px] font-medium leading-[38px] tracking-[-0.02em] text-ink">
            {about.headline}
          </p>
          <p className="text-[20px] leading-[26px] text-body">{about.paragraph}</p>
        </Reveal>

        {groups.map((group) => (
          <div key={group.label} className="flex flex-col gap-14 pb-0">
            <Reveal>
              <h3 className="font-tight text-[28px] font-medium leading-[38px] tracking-[-0.02em] text-ink">
                {group.label}
              </h3>
            </Reveal>
            <div className="flex flex-col gap-[120px]">
              {group.rows.map((row) => (
                <TimelineRow key={row.period + row.title} row={row} withLogos={group.label === "Skills & Languages"} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="h-[46px]" />
    </section>
  );
}
