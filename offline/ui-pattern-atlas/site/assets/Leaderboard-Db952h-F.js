var e=`export interface LeaderboardEntry {
  readonly rank: number;
  readonly name: string;
  readonly score: number;
  readonly me?: boolean;
}

export interface LeaderboardProps {
  readonly label: string;
  /** Sorted by rank; may include your own row far down the list. */
  readonly entries: readonly LeaderboardEntry[];
  readonly topCount?: number;
  readonly formatScore: (score: number) => string;
  /** e.g. 12 → "12위". */
  readonly formatRank: (rank: number) => string;
  readonly meLabel: string;
}

/**
 * A ranking that shows the top few and then your own row, even when you are far down, so
 * everyone can see where they stand without scrolling through strangers.
 */
export function Leaderboard({
  label,
  entries,
  topCount = 3,
  formatScore,
  formatRank,
  meLabel,
}: LeaderboardProps) {
  const top = entries.slice(0, topCount);
  const me = entries.find((entry) => entry.me);
  const rows = me && !top.includes(me) ? [...top, me] : top;

  return (
    <ol aria-label={label} className="divide-y divide-slate-100 rounded-xl border border-slate-200">
      {rows.map((entry, index) => (
        <li
          key={entry.rank}
          value={entry.rank}
          className={\`flex items-center gap-3 px-3 py-2.5 text-sm \${entry.me ? "bg-blue-50" : ""} \${
            index === topCount ? "border-t-2 border-dashed border-slate-200" : ""
          }\`}
        >
          <span
            className={\`w-9 shrink-0 font-semibold tabular-nums \${entry.rank <= 3 ? "text-amber-600" : "text-slate-500"}\`}
          >
            {formatRank(entry.rank)}
          </span>
          <span className={\`flex-1 \${entry.me ? "font-semibold text-blue-700" : "text-slate-900"}\`}>
            {entry.name}
            {entry.me ? <span className="ml-1 text-xs font-normal">{meLabel}</span> : null}
          </span>
          <span className="font-medium text-slate-700 tabular-nums">
            {formatScore(entry.score)}
          </span>
        </li>
      ))}
    </ol>
  );
}
`;export{e as default};