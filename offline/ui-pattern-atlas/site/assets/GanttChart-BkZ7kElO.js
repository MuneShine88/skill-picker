var e=`import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

export interface GanttTask {
  readonly id: string;
  readonly name: string;
  /** Planned first day, counted from 0. */
  readonly start: number;
  /** Length in days. */
  readonly days: number;
  /** Task that has to finish before this one starts. */
  readonly after?: string;
}

export interface ScheduledTask extends GanttTask {
  /** Days this task was pushed later than planned. */
  readonly shift: number;
}

export interface GanttChartLabels {
  readonly title: string;
  /** Accessible name of a bar's end handle, e.g. (task) => \`\${task} 기간\`. */
  readonly resize: (taskName: string) => string;
  /** Readable date of a day index. */
  readonly day: (index: number) => string;
  readonly status: (summary: { lastDay: number; pushed: readonly ScheduledTask[] }) => string;
  readonly table: string;
  readonly task: string;
  readonly period: string;
}

export interface GanttChartProps {
  readonly tasks: readonly GanttTask[];
  /** Number of day columns on the timeline. */
  readonly span: number;
  readonly labels: GanttChartLabels;
}

/**
 * Forward pass over finish-to-start links: a task starts on its planned day, or the day after
 * the task it waits for ends, whichever is later. Shortening a task lets the followers move
 * back toward their plan, never earlier.
 */
export function schedule(tasks: readonly GanttTask[]): ScheduledTask[] {
  const ends = new Map<string, number>();
  return tasks.map((task) => {
    const ready = task.after === undefined ? 0 : (ends.get(task.after) ?? 0) + 1;
    const start = Math.max(task.start, ready);
    ends.set(task.id, start + task.days - 1);
    return { ...task, start, shift: start - task.start };
  });
}

/** Index of the last day any task occupies. */
export function lastDayOf(rows: readonly GanttTask[]) {
  return Math.max(...rows.map((row) => row.start + row.days - 1));
}

const ROW = 28;
const NAME = 56;

/**
 * Timeline of tasks as bars. Dragging a bar's end, or pressing ←/→ on its handle, changes
 * its length; tasks linked after it move with it, and the status line says which moved and
 * when the plan now ends. A bar stops growing once a linked task would run past the timeline. A table lists every start and end for screen readers.
 */
export function GanttChart({ tasks, span, labels }: GanttChartProps) {
  const [lengths, setLengths] = useState(() => new Map(tasks.map((task) => [task.id, task.days])));
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ id: string; x: number; days: number } | null>(null);
  const rows = schedule(
    tasks.map((task) => ({ ...task, days: lengths.get(task.id) ?? task.days })),
  );
  const lastDay = lastDayOf(rows);
  const pushed = rows.filter((row) => row.shift > 0);

  function setLength(id: string, days: number) {
    setLengths((current) => {
      const fits = (length: number) =>
        lastDayOf(
          schedule(
            tasks.map((task) => ({
              ...task,
              days: task.id === id ? length : (current.get(task.id) ?? task.days),
            })),
          ),
        ) < span;
      // Grow only as far as every linked task still ends inside the timeline.
      let length = Math.max(1, days);
      while (length > 1 && !fits(length)) length -= 1;
      return new Map(current).set(id, length);
    });
  }

  function dayWidth() {
    return (track.current?.offsetWidth ?? span * 12) / span;
  }

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>, row: ScheduledTask) {
    event.currentTarget.setPointerCapture?.(event.pointerId);
    drag.current = { id: row.id, x: event.clientX, days: row.days };
  }

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (!drag.current) return;
    const delta = Math.round((event.clientX - drag.current.x) / dayWidth());
    setLength(drag.current.id, drag.current.days + delta);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, row: ScheduledTask) {
    const delta = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!delta) return;
    event.preventDefault();
    setLength(row.id, row.days + delta);
  }

  return (
    <figure className="text-sm">
      <figcaption className="font-semibold text-slate-900">{labels.title}</figcaption>
      <div className="mt-2 flex text-[10px] text-slate-500 tabular-nums" aria-hidden="true">
        <span style={{ width: NAME }} className="shrink-0" />
        <div className="relative h-3 flex-1">
          {Array.from({ length: span }, (_, index) =>
            index % 5 === 0 ? (
              <span key={index} className="absolute" style={{ left: \`\${(index / span) * 100}%\` }}>
                {labels.day(index)}
              </span>
            ) : null,
          )}
        </div>
      </div>
      <ol className="mt-1 space-y-1">
        {rows.map((row) => (
          <li key={row.id} className="flex items-center" style={{ height: ROW }}>
            <span style={{ width: NAME }} className="shrink-0 truncate text-xs text-slate-700">
              {row.name}
            </span>
            <div
              ref={row === rows[0] ? track : undefined}
              className="relative h-full flex-1 rounded bg-slate-50"
              style={{
                backgroundImage: "linear-gradient(90deg, #e2e8f0 1px, transparent 1px)",
                backgroundSize: \`\${(5 / span) * 100}% 100%\`,
              }}
            >
              <div
                className={\`absolute top-1.5 bottom-1.5 rounded transition-[left,width] duration-150 motion-reduce:transition-none \${row.shift > 0 ? "bg-amber-500" : "bg-blue-600"}\`}
                style={{
                  left: \`\${(row.start / span) * 100}%\`,
                  width: \`\${(row.days / span) * 100}%\`,
                }}
              >
                <button
                  type="button"
                  aria-label={\`\${labels.resize(row.name)}, \${row.days}일\`}
                  onPointerDown={(event) => handlePointerDown(event, row)}
                  onPointerMove={handlePointerMove}
                  onPointerUp={() => (drag.current = null)}
                  onKeyDown={(event) => handleKeyDown(event, row)}
                  className="absolute top-0 -right-1 bottom-0 w-3 cursor-ew-resize touch-none rounded-r after:absolute after:inset-y-1 after:left-1 after:w-0.5 after:rounded after:bg-white/80 focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:outline-none"
                />
              </div>
            </div>
          </li>
        ))}
      </ol>
      <p role="status" className="mt-2 min-h-5 text-xs text-slate-700">
        {labels.status({ lastDay, pushed })}
      </p>
      <details className="mt-1 text-xs">
        <summary className="cursor-pointer text-slate-600">{labels.table}</summary>
        <table className="mt-1 w-full text-left tabular-nums">
          <thead>
            <tr className="text-slate-500">
              <th scope="col" className="font-normal">
                {labels.task}
              </th>
              <th scope="col" className="font-normal">
                {labels.period}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.id}>
                <th scope="row" className="font-normal text-slate-600">
                  {row.name}
                </th>
                <td>
                  {labels.day(row.start)} – {labels.day(row.start + row.days - 1)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
`;export{e as default};