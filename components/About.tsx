import { Reveal } from "./Reveal";
import { about, groups, type Row } from "@/lib/content";

const cols = "grid grid-cols-1 gap-4 md:grid-cols-[477fr_739fr] md:gap-[120px]";

function TimelineRow({ row }: { row: Row }) {
  return (
    <Reveal className={cols}>
      <p className="text-[24px] font-medium leading-[33.6px] tracking-[-0.04em] text-ink">{row.period}</p>
      <div>
        {row.title ? (
          <p className="text-[24px] font-medium leading-[33.6px] tracking-[-0.04em] text-ink">{row.title}</p>
        ) : null}
        {row.place ? (
          <p className="text-[24px] font-medium leading-[33.6px] tracking-[-0.04em] text-ink">{row.place}</p>
        ) : null}
        {row.description ? (
          <p
            className={`text-[20px] leading-[26px] text-body ${row.title || row.place ? "mt-4" : ""}`}
          >
            {row.description}
          </p>
        ) : null}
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
                <TimelineRow key={row.period + row.title} row={row} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="h-[46px]" />
    </section>
  );
}
