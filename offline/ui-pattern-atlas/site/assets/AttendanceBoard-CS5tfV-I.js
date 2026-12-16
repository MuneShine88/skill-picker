var e=`export interface AttendanceDay {
  readonly label: string;
  readonly reward: string;
}

export interface AttendanceBoardLabels {
  readonly heading: string;
  readonly check: string;
  readonly checked: string;
  /** e.g. 3 → "3일째 출석". */
  readonly streak: (days: number) => string;
  /** Spoken state of a stamped day, e.g. "출석함". */
  readonly stamped: string;
}

export interface AttendanceBoardProps {
  readonly days: readonly AttendanceDay[];
  /** Days already stamped, counted from the first. */
  readonly checkedCount: number;
  /** Whether today's stamp is already in. */
  readonly checkedToday: boolean;
  readonly onCheck: () => void;
  readonly labels: AttendanceBoardLabels;
}

/**
 * A weekly stamp board: each day shows its reward, past days carry a stamp, and one button
 * stamps today. The last day's bigger reward is what keeps people coming back all week.
 */
export function AttendanceBoard({
  days,
  checkedCount,
  checkedToday,
  onCheck,
  labels,
}: AttendanceBoardProps) {
  return (
    <section
      aria-label={labels.heading}
      className="space-y-3 rounded-xl border border-slate-200 p-4"
    >
      <div className="flex items-baseline justify-between">
        <h3 className="font-semibold text-slate-900">{labels.heading}</h3>
        <span className="text-sm text-slate-500">{labels.streak(checkedCount)}</span>
      </div>
      <ol className="grid grid-cols-7 gap-1">
        {days.map((day, index) => {
          const stamped = index < checkedCount;
          const last = index === days.length - 1;
          return (
            <li
              key={day.label}
              className={\`flex flex-col items-center gap-1 rounded-lg py-2 text-xs \${
                last ? "bg-amber-50" : "bg-slate-50"
              } \${index === checkedCount - (checkedToday ? 1 : 0) ? "ring-2 ring-blue-600" : ""}\`}
            >
              <span className="text-slate-500">{day.label}</span>
              <span
                className={\`grid size-7 place-items-center rounded-full text-[11px] font-semibold \${
                  stamped
                    ? "bg-blue-600 text-white"
                    : "border border-dashed border-slate-300 text-slate-400"
                }\`}
              >
                {stamped ? "✓" : ""}
              </span>
              <span className={last ? "font-semibold text-amber-700" : "text-slate-700"}>
                {day.reward}
              </span>
              {stamped ? <span className="sr-only">{labels.stamped}</span> : null}
            </li>
          );
        })}
      </ol>
      <button
        type="button"
        disabled={checkedToday}
        onClick={onCheck}
        className="h-10 w-full rounded-lg bg-blue-600 text-sm font-medium text-white hover:bg-blue-700 disabled:bg-slate-100 disabled:text-slate-500"
      >
        {checkedToday ? labels.checked : labels.check}
      </button>
    </section>
  );
}
`;export{e as default};