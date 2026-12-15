import { Reveal } from "./Reveal";
import { site } from "@/lib/content";

type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };
type Contributions = { total: number; days: Day[] };

const GITHUB_USER = site.githubHref.split("/").pop() ?? "";

const levelClass = [
  "bg-contrib-0",
  "bg-contrib-1",
  "bg-contrib-2",
  "bg-contrib-3",
  "bg-contrib-4",
] as const;

const LEVELS = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
} as const;

const REVALIDATE = 60 * 60 * 24;

/**
 * With GITHUB_TOKEN set (read:user), GitHub's GraphQL API returns the same calendar as the
 * profile page, private contributions included, as counts only. Without it, only public
 * contributions are visible.
 */
async function fromGitHub(token: string): Promise<Contributions | null> {
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      query: `query($login: String!) { user(login: $login) { contributionsCollection { contributionCalendar {
        totalContributions weeks { contributionDays { date contributionCount contributionLevel } } } } } }`,
      variables: { login: GITHUB_USER },
    }),
    next: { revalidate: REVALIDATE },
  });
  if (!res.ok) return null;
  const json = (await res.json()) as {
    data?: {
      user?: {
        contributionsCollection: {
          contributionCalendar: {
            totalContributions: number;
            weeks: { contributionDays: { date: string; contributionCount: number; contributionLevel: keyof typeof LEVELS }[] }[];
          };
        };
      };
    };
  };
  const calendar = json.data?.user?.contributionsCollection.contributionCalendar;
  if (!calendar) return null;
  return {
    total: calendar.totalContributions,
    days: calendar.weeks.flatMap((w) =>
      w.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount, level: LEVELS[d.contributionLevel] })),
    ),
  };
}

async function fromPublicApi(): Promise<Contributions | null> {
  const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=last`, {
    next: { revalidate: REVALIDATE },
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { total: { lastYear: number }; contributions: Day[] };
  return { total: data.total.lastYear, days: data.contributions };
}

/** Last 12 months of contributions. The page revalidates once a day. */
async function getContributions(): Promise<Contributions | null> {
  try {
    const token = process.env.GITHUB_TOKEN;
    return (token ? await fromGitHub(token) : null) ?? (await fromPublicApi());
  } catch {
    return null;
  }
}

/** Split days into Sunday-first weeks; the first week is padded so rows line up with weekdays. */
function toWeeks(days: Day[]) {
  const weeks: (Day | null)[][] = [];
  let week: (Day | null)[] = Array(new Date(`${days[0].date}T00:00:00Z`).getUTCDay()).fill(null);
  for (const day of days) {
    week.push(day);
    if (week.length === 7) {
      weeks.push(week);
      week = [];
    }
  }
  if (week.length) weeks.push(week);
  return weeks;
}

function label(day: Day) {
  const date = new Date(`${day.date}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
  return `${day.count} contribution${day.count === 1 ? "" : "s"} on ${date}`;
}

export async function Contributions() {
  const data = await getContributions();
  if (!data || data.days.length === 0) return null;

  const weeks = toWeeks(data.days);
  const total = weeks.flat().reduce((sum, day) => sum + (day?.count ?? 0), 0);

  return (
    <section id="contributions" className="mx-5 scroll-mt-[76px] pb-[120px] md:px-8">
      <Reveal className="mx-auto flex max-w-[816px] flex-col gap-6">
        <p className="text-[20px] leading-[26px] text-muted">
          <span className="text-ink">{total.toLocaleString("en-US")}</span> contributions in the last year
        </p>

        <div
          role="img"
          aria-label={`${total} contributions on GitHub in the last year`}
          className="grid gap-[5px]"
          style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
        >
          {weeks.map((week, w) => (
            <div key={w} className="grid grid-rows-7 gap-[5px]">
              {Array.from({ length: 7 }, (_, d) => {
                const day = week[d];
                return day ? (
                  <div
                    key={d}
                    title={label(day)}
                    className={`aspect-square rounded-[3px] ${levelClass[day.level]}`}
                  />
                ) : (
                  <div key={d} className="aspect-square" />
                );
              })}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
