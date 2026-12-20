/** An outline contact icon; `online` adds a small green "available" dot on its top right corner. */
export function ContactIcon({ paths, online = false, className }: { paths: string[]; online?: boolean; className: string }) {
  return (
    <span className="relative inline-flex shrink-0">
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className={`${className} fill-none stroke-current`}
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {paths.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
      {online ? (
        <span aria-hidden="true" className="absolute -bottom-[3px] -right-[3px] size-[9px] rounded-full bg-[#22c55e] ring-2 ring-white" />
      ) : null}
    </span>
  );
}
