import Image from "next/image";
import { LogoList } from "./LogoList";
import { NextProject } from "./NextProject";
import { PageEnter } from "./PageEnter";
import { Reveal } from "./Reveal";
import { OutcomeVideo } from "./OutcomeVideo";
import { SplitChars } from "./SplitChars";
import { projects, type Project } from "@/lib/content";

const SOON = ["Coming soon."];

// Content column, same width as the home page.
const column = "mx-auto w-full max-w-[1440px]";

const h4 = "font-tight text-[28px] font-medium leading-[38px] tracking-[-0.02em] text-ink";
const body = "space-y-[26px] text-[20px] leading-[26px] text-body";

function Placeholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      className={`grid w-full place-items-center text-center text-[14px] font-medium leading-none text-ink/60 ${className}`}
    >
      {label}
    </div>
  );
}

function Detail({ label, value, className = "" }: { label: string; value: string; className?: string }) {
  return (
    <div className={`flex flex-col gap-1 ${className}`}>
      <p className="text-[16px] font-semibold leading-[19px] text-muted">{label}</p>
      <p className="text-[20px] font-medium leading-6 text-ink">{value}</p>
    </div>
  );
}

function TextSection({
  title,
  paragraphs,
  first = false,
  children,
}: {
  title: string;
  paragraphs: string[];
  first?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <section className={`px-5 md:px-8 ${first ? "pt-20" : "pt-[70px]"}`}>
      <Reveal className="mx-auto flex w-full max-w-[700px] flex-col gap-[42px]">
        <h2 className={h4}>{title}</h2>
        <div className={body}>
          {paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          {children}
        </div>
      </Reveal>
    </section>
  );
}

export function ProjectDetail({ project }: { project: Project }) {
  const index = projects.findIndex((p) => p.slug === project.slug);
  const next = projects[(index + 1) % projects.length];

  return (
    <div>
      <PageEnter>
        <div className={column}>
          {/* Hero: title on the left, one-liner and details on the right */}
          <section className="mx-5 px-0 pb-16 md:px-8">
            <div className="grid grid-cols-1 md:grid-cols-[597fr_739fr]">
              <div className="pr-0 pt-10 md:pr-12 md:pt-20">
                <h1 className="font-tight text-[clamp(48px,6.1vw,88px)] font-medium leading-[1.19] tracking-[-0.02em] text-ink">
                  {project.logo ? (
                    <Image
                      src={`/images/projects/${project.slug}-logo.png`}
                      alt={project.name}
                      width={project.logo.width}
                      height={project.logo.height}
                      priority
                      className="h-auto max-h-[clamp(64px,8vw,112px)] w-auto max-w-full object-contain object-left"
                    />
                  ) : (
                    <SplitChars text={project.name} delay={0.1} stagger={0.03} />
                  )}
                </h1>
              </div>
              <div className="flex flex-col gap-12 pt-6 md:pt-[88px]">
                <p className={`${h4} md:max-w-[739px]`}>{project.headline}</p>
                <div className="flex flex-wrap gap-x-12 gap-y-4">
                  <Detail
                    label={project.aiConcept ? "AI Technology (concept)" : "AI Technology"}
                    value={project.ai}
                    className="max-w-[260px]"
                  />
                  <Detail label="Role" value={project.role} />
                  <Detail label="Timeline" value={project.timeline} />
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Full-bleed project image */}
        <div className="relative h-[min(52.08vw,750px)] min-h-[260px] w-full overflow-hidden bg-[#efefef]">
          <Image
            src={`/images/projects/${project.slug}-hero.jpg`}
            alt={`${project.name} preview`}
            fill
            priority
            sizes="100vw"
            quality={85}
            className="object-cover"
          />
        </div>
      </PageEnter>

      <div className={column}>
        <TextSection first title="The challenge" paragraphs={project.challenge ?? SOON} />

        <TextSection title="The process" paragraphs={project.process ?? SOON}>
          {project.tech ? (
            <div className="flex flex-col gap-3">
              <p className="text-[16px] font-semibold leading-[19px] text-muted">Technologies</p>
              <LogoList items={project.tech} />
            </div>
          ) : null}
        </TextSection>
        <div className="px-5 pt-[70px] md:px-8">
          <Reveal className="mx-auto w-full max-w-[1200px]">
            {project.processImage ? (
              <div className="relative aspect-[1200/550] overflow-hidden rounded-[24px] bg-[#efefef]">
                <Image
                  src={project.processImage}
                  alt={`${project.name} design process`}
                  fill
                  sizes="(min-width: 1264px) 1200px, 100vw"
                  quality={85}
                  className="object-cover"
                />
              </div>
            ) : (
              <Placeholder
                label={`${project.name} · process`}
                className="aspect-[1200/550] min-h-[200px] rounded-[24px] bg-[#efefef]"
              />
            )}
          </Reveal>
        </div>

        <TextSection
          title="The outcome"
          paragraphs={project.outcome ?? (project.links ? [] : SOON)}
        >
          {project.links?.map((link) => (
            <p key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0099ff] underline underline-offset-2"
              >
                {link.label}
              </a>
            </p>
          ))}
        </TextSection>
        <div className="flex flex-col gap-4 px-5 pt-[70px] md:px-8">
          {[1, 2, 3].map((n) => {
            const media = project.outcomeMedia?.[n - 1];
            return (
              <Reveal key={n} className="mx-auto w-full max-w-[1200px]">
                {typeof media === "string" ? (
                  <div className="relative aspect-[1200/880] overflow-hidden rounded-[24px] bg-[#f6f6f6]">
                    <Image
                      src={media}
                      alt={`${project.name} outcome ${n}`}
                      fill
                      sizes="(min-width: 1264px) 1200px, 100vw"
                      quality={85}
                      className="object-cover"
                    />
                  </div>
                ) : media ? (
                  // A phone-shaped video is centred in the same frame. The frame never gets taller than the screen
                  // (minus the navbar and some air), so the whole video can be seen at once without scrolling.
                  // On phones the frame gets a fixed height instead, so the video stays large enough to read.
                  <div className="flex h-[min(520px,calc(100svh-160px))] items-center justify-center overflow-hidden rounded-[24px] bg-[#f6f6f6] py-6 md:aspect-[1200/880] md:h-auto md:w-full md:max-h-[calc(100svh-160px)]">
                    <OutcomeVideo src={media.video} poster={media.poster} label={`${project.name} outcome ${n}`} />
                  </div>
                ) : (
                  <Placeholder
                    label={`${project.name} · image ${n}`}
                    className="aspect-[1200/880] min-h-[240px] rounded-[24px] bg-[#f6f6f6]"
                  />
                )}
              </Reveal>
            );
          })}
        </div>

        {/* Next project */}
        <section className="mx-auto w-full max-w-[1200px] px-5 pt-[105px] md:px-0">
          <h2 className={h4}>Next project</h2>
          <NextProject slug={next.slug} name={next.name} headline={next.headline} />
        </section>
      </div>
    </div>
  );
}
