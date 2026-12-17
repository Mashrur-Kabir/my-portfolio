import { cn } from "@/lib/utils";

const f = (n: number) => n.toFixed(1);
const rad = (a: number) => (a * Math.PI) / 180;

const art: Record<string, React.ReactNode> = {
  cinemania: (
    <g>
      <circle
        cx="120"
        cy="150"
        r="88"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        opacity=".45"
      />
      <circle cx="120" cy="150" r="20" fill="currentColor" />
      {[0, 60, 120, 180, 240, 300].map((a) => (
        <circle
          key={a}
          cx={f(120 + 52 * Math.cos(rad(a)))}
          cy={f(150 + 52 * Math.sin(rad(a)))}
          r="13"
          fill="var(--surface-2)"
          stroke="currentColor"
          strokeWidth="2"
        />
      ))}
      <g transform="rotate(-10 290 150)">
        <rect
          x="215"
          y="36"
          width="110"
          height="228"
          rx="6"
          fill="currentColor"
          opacity=".16"
        />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
          <g key={i}>
            <rect
              x="222"
              y={50 + i * 26}
              width="10"
              height="14"
              rx="2"
              fill="var(--surface-2)"
            />
            <rect
              x="308"
              y={50 + i * 26}
              width="10"
              height="14"
              rx="2"
              fill="var(--surface-2)"
            />
          </g>
        ))}
        <rect
          x="240"
          y="58"
          width="60"
          height="62"
          rx="4"
          fill="currentColor"
          opacity=".55"
        />
        <rect
          x="240"
          y="134"
          width="60"
          height="62"
          rx="4"
          fill="currentColor"
          opacity=".3"
        />
      </g>
    </g>
  ),
  "velvet-bite": (
    <g>
      {[100, 76, 52].map((r, i) => (
        <circle
          key={r}
          cx="200"
          cy="150"
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          opacity={0.35 + i * 0.25}
        />
      ))}
      <circle cx="200" cy="150" r="24" fill="currentColor" />
      {[
        [70, 56],
        [330, 56],
        [200, 270],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle
            cx={x}
            cy={y}
            r="18"
            fill="var(--surface-2)"
            stroke="currentColor"
            strokeWidth="2"
          />
          <circle cx={x} cy={y} r="6" fill="currentColor" />
        </g>
      ))}
    </g>
  ),
  "legal-ai": (
    <g>
      <rect
        x="110"
        y="26"
        width="180"
        height="248"
        rx="10"
        fill="var(--surface-2)"
        stroke="currentColor"
        strokeWidth="2"
      />
      {Array.from({ length: 10 }).map((_, i) => (
        <rect
          key={i}
          x="130"
          y={54 + i * 21}
          width={i % 4 === 3 ? 90 : 140}
          height="7"
          rx="3.5"
          fill="currentColor"
          opacity={i === 2 || i === 6 ? 1 : 0.25}
        />
      ))}
      <circle
        cx="262"
        cy="240"
        r="22"
        fill="var(--surface-2)"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M 252 240 l 7 7 l 13 -15"
        stroke="currentColor"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  ),
  basap: (
    <g>
      {[
        [50, 215],
        [72, 192],
        [62, 238],
        [92, 204],
        [86, 240],
        [112, 224],
        [56, 170],
        [102, 178],
        [130, 206],
      ].map(([x, y]) => (
        <circle
          key={`a${x}${y}`}
          cx={x}
          cy={y}
          r="8"
          fill="currentColor"
          opacity=".35"
        />
      ))}
      <path
        d="M 160 150 H 222 m -10 -9 l 10 9 l -10 9"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {[0, 1, 2].flatMap((r) =>
        [0, 1, 2].map((c) => (
          <circle
            key={`b${r}${c}`}
            cx={258 + c * 42}
            cy={96 + r * 52}
            r="9"
            fill="currentColor"
            opacity={0.9 - (r + c) * 0.12}
          />
        )),
      )}
    </g>
  ),
  "bistro-noir": (
    <g>
      <defs>
        <pattern
          id="art-chk"
          width="40"
          height="40"
          patternUnits="userSpaceOnUse"
        >
          <rect width="20" height="20" fill="currentColor" opacity=".28" />
          <rect
            x="20"
            y="20"
            width="20"
            height="20"
            fill="currentColor"
            opacity=".28"
          />
        </pattern>
      </defs>
      <rect width="400" height="300" fill="url(#art-chk)" />
      <circle
        cx="200"
        cy="150"
        r="82"
        fill="var(--surface-2)"
        stroke="currentColor"
        strokeWidth="3"
      />
      <circle
        cx="200"
        cy="150"
        r="54"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <circle cx="200" cy="150" r="8" fill="currentColor" />
    </g>
  ),
  "automation-selenium": (
    <g>
      {[0, 1, 2].flatMap((r) =>
        [0, 1, 2, 3].map((c) => {
          const x = 72 + c * 66;
          const y = 64 + r * 70;
          const running = r === 1 && c === 2;
          return (
            <g key={`${r}${c}`} opacity={running ? 0.35 : 1}>
              <rect
                x={x}
                y={y}
                width="52"
                height="52"
                rx="10"
                fill="var(--surface-2)"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray={running ? "5 5" : undefined}
              />
              {!running && (
                <path
                  d={`M ${x + 14} ${y + 27} l 9 9 l 16 -18`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              )}
            </g>
          );
        }),
      )}
    </g>
  ),
  "selenium-maven": (
    <g>
      <text
        x="200"
        y="182"
        textAnchor="middle"
        fontSize="120"
        fill="currentColor"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        {"{ }"}
      </text>
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          x="150"
          y={206 + i * 18}
          width={100 - i * 24}
          height="6"
          rx="3"
          fill="currentColor"
          opacity={0.5 - i * 0.12}
        />
      ))}
    </g>
  ),
  default: (
    <g>
      <circle
        cx="200"
        cy="150"
        r="70"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
    </g>
  ),
};

export default function ProjectArt({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden bg-surface-2 text-accent",
        className,
      )}
    >
      <div className="bg-dots absolute inset-0 opacity-70" />
      <svg
        viewBox="0 0 400 300"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
        aria-hidden
      >
        {art[slug] ?? art.default}
      </svg>
    </div>
  );
}
