var e=`import { useId, useState } from "react";

export interface Occurrence {
  readonly date: string;
  readonly time: string;
}
type Scope = "one" | "following" | "all";
interface Props {
  readonly title: string;
  readonly dates: readonly Occurrence[];
  readonly initialIndex?: number;
  readonly times: readonly string[];
  readonly onChange: (dates: readonly Occurrence[]) => void;
  readonly labels: {
    readonly scope: Record<Scope, string>;
    readonly time: string;
    readonly apply: string;
    readonly cancel: string;
    readonly preview: (count: number) => string;
    readonly saved: (count: number) => string;
  };
}
export function RecurringEventScope({
  title,
  dates,
  initialIndex = 0,
  times,
  onChange,
  labels,
}: Props) {
  const id = useId();
  const [index, setIndex] = useState<number | null>(initialIndex);
  const [scope, setScope] = useState<Scope>("one");
  const [time, setTime] = useState(() => dates[initialIndex]?.time ?? times[0] ?? "");
  const [message, setMessage] = useState("");
  const editing = index !== null && dates[index] !== undefined;
  const included = (i: number) =>
    index !== null && (scope === "all" || (scope === "one" ? i === index : i >= index));
  const count = dates.filter((date, i) => included(i) && date.time !== time).length;
  function edit(i: number) {
    setIndex(i);
    setScope("one");
    setTime(dates[i]!.time);
    setMessage("");
  }
  return (
    <section className="w-full max-w-sm space-y-2 rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-800">
      <h3 className="text-sm font-semibold">{title}</h3>
      <div className="grid grid-cols-5 gap-1">
        {dates.map((date, i) => (
          <button
            key={date.date}
            type="button"
            aria-pressed={editing && i === index}
            className={\`grid gap-1 rounded-md border py-1.5 text-center tabular-nums aria-pressed:ring-2 aria-pressed:ring-inset aria-pressed:ring-blue-600 \${included(i) ? "border-blue-400 bg-blue-50 text-blue-900" : "border-slate-200"}\`}
            onClick={() => edit(i)}
          >
            <b>{date.date}</b>
            <span>{included(i) ? time : date.time}</span>
          </button>
        ))}
      </div>
      {editing && (
        <>
          <label className="flex items-center gap-2">
            {labels.time}
            <select
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="rounded border border-slate-300 px-2 py-1"
            >
              {times.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <fieldset className="flex flex-wrap gap-x-3 gap-y-1">
            {(["one", "following", "all"] as const).map((value) => (
              <label key={value} className="flex items-center gap-1">
                <input
                  type="radio"
                  name={id}
                  checked={scope === value}
                  onChange={() => setScope(value)}
                />
                {labels.scope[value]}
              </label>
            ))}
          </fieldset>
        </>
      )}
      <div className="flex items-center gap-2">
        <p role="status" className="mr-auto text-blue-800">
          {editing ? labels.preview(count) : message}
        </p>
        {editing && (
          <>
            <button
              type="button"
              onClick={() => {
                setIndex(null);
                setMessage("");
              }}
            >
              {labels.cancel}
            </button>
            <button
              type="button"
              disabled={!count}
              className="rounded bg-blue-700 px-3 py-1 text-white disabled:opacity-40"
              onClick={() => {
                onChange(dates.map((date, i) => (included(i) ? { ...date, time } : date)));
                setMessage(labels.saved(count));
                setIndex(null);
              }}
            >
              {labels.apply}
            </button>
          </>
        )}
      </div>
    </section>
  );
}
`;export{e as default};