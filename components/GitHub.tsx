import { ArrowUpRight, GitFork, Star } from "lucide-react";
import { FaGithub } from "react-icons/fa6";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/ui/Reveal";
import Keycap from "@/components/ui/Keycap";
import { projects } from "@/data/projects";

const USER = "Mashrur-Kabir";
/** Repo names you never want to show here */
const HIDDEN: string[] = [];

const LANG_COLORS: Record<string, string> = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572a5",
  Java: "#b07219",
  HTML: "#e34c26",
  CSS: "#563d7c",
  "Jupyter Notebook": "#da5b0b",
  Shell: "#89e051",
  C: "#8a8a8a",
  "C++": "#f34b7d",
};

type Repo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  pushed_at: string;
  fork: boolean;
  archived: boolean;
  homepage: string | null;
};
type Day = { date: string; count: number; level: 0 | 1 | 2 | 3 | 4 };

async function getRepos(): Promise<Repo[]> {
  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }
    const res = await fetch(
      `https://api.github.com/users/${USER}/repos?per_page=100&sort=pushed`,
      { headers, next: { revalidate: 3600 } },
    );
    if (!res.ok) return [];
    return (await res.json()) as Repo[];
  } catch {
    return [];
  }
}

async function getContributions(): Promise<Day[]> {
  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${USER}?y=last`,
      { next: { revalidate: 21600 } },
    );
    if (!res.ok) return [];
    const data = (await res.json()) as { contributions?: Day[] };
    return data.contributions ?? [];
  } catch {
    return [];
  }
}

const fmtDate = new Intl.DateTimeFormat("en-GB", {
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const levelColor = (level: number) =>
  level === 0
    ? "var(--surface-2)"
    : `color-mix(in oklab, var(--accent) ${[0, 28, 52, 76, 100][level]}%, var(--surface-2))`;

export default async function GitHub() {
  const [allRepos, days] = await Promise.all([getRepos(), getContributions()]);

  const own = allRepos.filter(
    (r) => !r.fork && !r.archived && !HIDDEN.includes(r.name),
  );
  const featuredNames = projects.map((p) =>
    p.githubUrl.split("/").pop()?.toLowerCase(),
  );
  const more = own
    .filter((r) => !featuredNames.includes(r.name.toLowerCase()))
    .sort((a, b) => +new Date(b.pushed_at) - +new Date(a.pushed_at))
    .slice(0, 6);

  const stars = own.reduce((n, r) => n + r.stargazers_count, 0);
  const langCount: Record<string, number> = {};
  own.forEach((r) => {
    if (r.language) langCount[r.language] = (langCount[r.language] ?? 0) + 1;
  });
  const langs = Object.entries(langCount).sort((a, b) => b[1] - a[1]);
  const langTotal = langs.reduce((n, [, c]) => n + c, 0);

  const totalContrib = days.reduce((n, d) => n + d.count, 0);
  const cells: (Day | null)[] = days.length
    ? [
        ...Array(new Date(`${days[0].date}T00:00:00Z`).getUTCDay()).fill(null),
        ...days,
      ]
    : [];

  return (
    <section id="github" className="relative py-28 sm:py-36">
      <div className="bg-dots fade-y absolute inset-0 -z-10 opacity-50" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading index="05" kicker="Open source">
          Always <em>shipping</em> on GitHub.
        </SectionHeading>

        <Reveal>
          <div className="panel overflow-hidden p-6 sm:p-9">
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div>
                <p className="flex items-center gap-2 font-mono text-[0.68rem] uppercase tracking-[0.22em] text-muted">
                  <FaGithub className="size-4 text-ink" /> @{USER}
                </p>
                {days.length > 0 && (
                  <p className="wonk mt-3 font-display text-5xl leading-none sm:text-6xl">
                    {totalContrib.toLocaleString("en-US")}
                    <span className="ml-3 text-lg text-muted">
                      contributions · last year
                    </span>
                  </p>
                )}
              </div>
              {own.length > 0 && (
                <dl className="flex gap-8">
                  {[
                    ["Repos", own.length],
                    ["Stars", stars],
                    ["Languages", langs.length],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted">
                        {k}
                      </dt>
                      <dd className="wonk font-display text-4xl leading-tight">
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>

            {cells.length > 0 && (
              <div className="mt-8 overflow-x-auto pb-2" data-lenis-prevent>
                <div
                  style={{
                    display: "grid",
                    gridAutoFlow: "column",
                    gridTemplateRows: "repeat(7, 11px)",
                    gridAutoColumns: "11px",
                    gap: 3,
                    width: "max-content",
                  }}
                >
                  {cells.map((d, i) =>
                    d ? (
                      <span
                        key={d.date}
                        title={`${d.count} contributions on ${d.date}`}
                        className="rounded-[3px]"
                        style={{ background: levelColor(d.level) }}
                      />
                    ) : (
                      <span key={`pad-${i}`} />
                    ),
                  )}
                </div>
              </div>
            )}

            {langs.length > 0 && (
              <div className="mt-8">
                <div className="flex h-2.5 overflow-hidden rounded-full bg-surface-2">
                  {langs.map(([l, c]) => (
                    <span
                      key={l}
                      title={l}
                      style={{
                        width: `${(c / langTotal) * 100}%`,
                        background: LANG_COLORS[l] ?? "var(--muted)",
                      }}
                    />
                  ))}
                </div>
                <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[0.68rem] uppercase tracking-wider text-muted">
                  {langs.map(([l, c]) => (
                    <span key={l} className="flex items-center gap-1.5">
                      <span
                        className="size-2 rounded-full"
                        style={{ background: LANG_COLORS[l] ?? "var(--muted)" }}
                      />
                      {l} <span className="opacity-60">{c}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {own.length === 0 && days.length === 0 && (
              <p className="mt-6 text-muted">
                Live GitHub stats are unavailable right now — the full history
                is on my profile.
              </p>
            )}
          </div>
        </Reveal>

        {more.length > 0 && (
          <>
            <Reveal className="mt-16">
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-muted">
                More from the workbench
              </p>
            </Reveal>
            <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {more.map((r, i) => (
                <Reveal key={r.name} delay={(i % 3) * 0.08}>
                  <a
                    href={r.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="panel group flex h-full flex-col p-6 transition-transform duration-300 hover:-translate-y-1.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="wonk font-display text-2xl leading-tight transition-colors group-hover:text-accent">
                        {r.name}
                      </h3>
                      <ArrowUpRight className="size-5 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                    </div>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                      {r.description ?? "No description yet."}
                    </p>
                    <div className="mt-6 flex items-center gap-4 font-mono text-[0.68rem] uppercase tracking-wider text-muted">
                      {r.language && (
                        <span className="flex items-center gap-1.5">
                          <span
                            className="size-2 rounded-full"
                            style={{
                              background:
                                LANG_COLORS[r.language] ?? "var(--muted)",
                            }}
                          />
                          {r.language}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Star className="size-3" /> {r.stargazers_count}
                      </span>
                      <span className="flex items-center gap-1">
                        <GitFork className="size-3" /> {r.forks_count}
                      </span>
                      <span className="ml-auto">
                        {fmtDate.format(new Date(r.pushed_at))}
                      </span>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </>
        )}

        <Reveal className="mt-12 flex justify-center">
          <Keycap href={`https://github.com/${USER}`} variant="accent">
            <FaGithub className="size-4" /> See every repository
          </Keycap>
        </Reveal>
      </div>
    </section>
  );
}
