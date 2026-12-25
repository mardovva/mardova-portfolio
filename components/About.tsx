import Image from "next/image";
import Link from "next/link";
import { about, groups, projects, type Row } from "@/lib/content";
import { LogoList } from "./LogoList";
import { logoFor, splitSkills } from "@/lib/logos";

const cols = "grid grid-cols-1 gap-4 md:grid-cols-[477fr_739fr] md:gap-[120px]";

const descriptionClass = "text-[20px] leading-[26px] text-body";

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Matches any project name (longest first), so a name in a description can link to its project page.
const projectNames = new RegExp(
  `(${[...projects].sort((a, b) => b.name.length - a.name.length).map((p) => escapeRegExp(p.name)).join("|")})`,
);

/** A description in which every project name is a link to that project's page. */
function DescriptionText({ text }: { text: string }) {
  return text.split(projectNames).map((part, i) => {
    const project = projects.find((p) => p.name === part);
    return project ? (
      <Link
        key={i}
        href={`/${project.slug}`}
        className="text-ink underline decoration-ink/30 underline-offset-4 transition-colors duration-200 hover:decoration-ink focus-visible:decoration-ink focus-visible:outline-none"
      >
        {part}
      </Link>
    ) : (
      part
    );
  });
}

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
    <LogoList
      items={skills.map((skill) => skill.name)}
      className={`${descriptionClass} ${spaced ? "mt-4" : ""}`}
    />
  );
}

function TimelineRow({ row, withLogos = false }: { row: Row; withLogos?: boolean }) {
  return (
    <div className={cols}>
      <p className="text-[24px] font-medium leading-[33.6px] tracking-[-0.04em] text-ink">{row.period}</p>
      <div className={row.logo ? "md:flex md:items-start md:gap-3" : undefined}>
        {row.logo ? (
          <Image
            src={row.logo}
            alt=""
            aria-hidden="true"
            width={56}
            height={32}
            unoptimized
            style={row.logoScale ? { transform: `scale(${row.logoScale})`, transformOrigin: "left center" } : undefined}
            className="float-left mr-3 h-8 w-11 shrink-0 object-contain object-left md:float-none md:mr-0 md:w-14"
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
              <p className={`${descriptionClass} ${row.title || row.place ? "mt-4" : ""}`}><DescriptionText text={row.description} /></p>
            )
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="mx-5 flex scroll-mt-[76px] flex-col gap-[104px] md:px-8">
      <h2 className="text-left font-tight text-[clamp(56px,8.82vw,127px)] font-medium leading-none tracking-[-0.03em] text-ink">
        About
      </h2>

      <div className="flex flex-col gap-[120px] md:gap-[200px]">
        <div className={cols}>
          <p className="font-tight text-[28px] font-medium leading-[38px] tracking-[-0.02em] text-ink">
            {about.headline}
          </p>
          <p className="text-[20px] leading-[26px] text-body">{about.paragraph}</p>
        </div>

        {groups.map((group) => (
          <div key={group.label} className="flex flex-col gap-14 pb-0">
            <div>
              <h3 className="font-tight text-[28px] font-medium leading-[38px] tracking-[-0.02em] text-ink">
                {group.label}
              </h3>
            </div>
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
