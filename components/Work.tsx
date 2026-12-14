import Image from "next/image";
import Link from "next/link";
import { projects, type Project } from "@/lib/content";

/**
 * Slot positions copied from the reference (desktop): the card sits left,
 * then right, and the last card is left-offset. The same order is used for
 * any number of projects: left, right, left, right ... left-offset.
 */
function slotClass(index: number, isLast: boolean) {
  const base = "relative z-[5] flex overflow-hidden";
  const small = "h-[800px] items-center justify-center md:h-[1000px]";
  if (isLast) {
    return `${base} ${small} md:justify-start desk:h-[1700px] desk:items-start desk:justify-start desk:pl-[200px] desk:pt-[230px]`;
  }
  if (index % 2 === 0) {
    return `${base} ${small} md:justify-start desk:h-[1200px] desk:items-center desk:justify-start desk:pl-12`;
  }
  return `${base} ${small} md:justify-end desk:h-[1200px] desk:items-center desk:justify-end desk:pr-16`;
}

function ChevronRight() {
  return (
    <svg viewBox="0 0 20 20" className="size-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7.5 4.5 13 10l-5.5 5.5" />
    </svg>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/${project.slug}`}
      aria-label={`${project.name}: view case study`}
      className="group flex w-full max-w-[450px] shrink-0 flex-col gap-3 outline-none md:w-[450px] desk:w-[550px] desk:max-w-none"
    >
      <div className="relative h-[350px] w-full overflow-hidden rounded-[24px] bg-placeholder md:h-[370px] desk:h-[450px]">
        <Image
          src={`/images/projects/${project.slug}.jpg`}
          alt={`${project.name} preview`}
          fill
          sizes="(min-width: 1200px) 550px, 450px"
          className="object-cover"
        />

        <div className="absolute inset-0 flex flex-col rounded-[24px] bg-[rgba(23,23,23,0.75)] p-8 opacity-0 backdrop-blur-[20px] transition-opacity duration-300 ease-out group-hover:opacity-100 group-focus-visible:opacity-100">
          <h3 className="font-tight text-[28px] font-medium leading-[38px] tracking-[-0.02em] text-white">
            {project.name}
          </h3>
          <p className="mt-3 line-clamp-3 font-tight text-[28px] font-medium leading-[38px] tracking-[-0.02em] text-stone">
            {project.description}
          </p>
          <span className="mt-auto inline-flex h-[43px] w-fit items-center rounded-full bg-white px-6 text-[16px] font-semibold uppercase leading-[19px] text-ink">
            View case study
          </span>
        </div>
      </div>

      {/* Project name under the card, always visible */}
      <span className="flex items-center font-tight text-[24px] font-medium leading-[28px] tracking-[-0.02em] text-ink">
        {project.name}
        <ChevronRight />
      </span>
    </Link>
  );
}

export function Work() {
  return (
    <section id="work" className="relative flex flex-col gap-5 bg-white px-5 md:px-8">
      {/* Sticky title: stays centered while the project cards scroll over it. */}
      <div className="sticky top-0 z-[1] flex h-screen flex-col items-center justify-center gap-12">
        <h2 className="w-full text-center font-tight text-[min(14.444vw,208px)] font-medium leading-none tracking-[-0.03em] text-ink">
          Featured work
        </h2>
        <p className="text-center text-[20px] font-semibold uppercase leading-5 text-muted">
          (Scroll to explore &amp; tap for details)
        </p>
      </div>

      {projects.map((project, i) => (
        <div key={project.slug} className={slotClass(i, i === projects.length - 1)}>
          <ProjectCard project={project} />
        </div>
      ))}
    </section>
  );
}
