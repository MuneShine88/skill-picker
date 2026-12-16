var e=`import { useState, type KeyboardEvent } from "react";

export interface SeatMapLabels {
  /** Name of the whole seat grid, e.g. "좌석 배치도". */
  readonly map: string;
  /** Text on the bar that marks the front, e.g. "스크린". */
  readonly screen: string;
  readonly available: string;
  readonly selected: string;
  readonly booked: string;
}

export interface SeatMapProps {
  /** Row letters, front to back, e.g. ["A", "B", "C"]. */
  readonly rows: readonly string[];
  readonly seatsPerRow: number;
  /** A gap is drawn after this seat number, e.g. 4 for an aisle in the middle. */
  readonly aisleAfter?: number;
  /** Seats already sold, e.g. ["A1", "C8"]. */
  readonly booked: readonly string[];
  readonly maxSelected: number;
  readonly onChange: (selected: readonly string[]) => void;
  readonly labels: SeatMapLabels;
}

/**
 * Seat picker laid out like the room. Each seat is a toggle button named by its seat code
 * and state; sold seats keep their place but show × instead of a number, so the state does
 * not rely on colour. Arrow keys move between seats (one seat is in the tab order at a
 * time), and Space or Enter toggles the focused seat.
 */
export function SeatMap({
  rows,
  seatsPerRow,
  aisleAfter,
  booked,
  maxSelected,
  onChange,
  labels,
}: SeatMapProps) {
  const [selected, setSelected] = useState<readonly string[]>([]);
  const [focus, setFocus] = useState({ row: 0, seat: 0 });
  const seatId = (row: number, seat: number) => \`\${rows[row]}\${seat + 1}\`;

  function toggle(seat: string) {
    if (booked.includes(seat)) return;
    const isSelected = selected.includes(seat);
    if (!isSelected && selected.length >= maxSelected) return;
    const next = isSelected
      ? selected.filter((code) => code !== seat)
      : [...selected, seat].toSorted((a, b) => a.localeCompare(b, "en", { numeric: true }));
    setSelected(next);
    onChange(next);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const moves: Record<string, [number, number]> = {
      ArrowUp: [-1, 0],
      ArrowDown: [1, 0],
      ArrowLeft: [0, -1],
      ArrowRight: [0, 1],
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    const row = Math.min(rows.length - 1, Math.max(0, focus.row + move[0]));
    const seat = Math.min(seatsPerRow - 1, Math.max(0, focus.seat + move[1]));
    setFocus({ row, seat });
    event.currentTarget
      .querySelector<HTMLButtonElement>(\`[data-seat="\${seatId(row, seat)}"]\`)
      ?.focus();
  }

  const seatClass = {
    available: "border-slate-300 bg-white text-slate-600 hover:border-slate-500",
    selected: "border-slate-900 bg-slate-900 font-semibold text-white",
    booked: "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400",
  } as const;

  return (
    <div className="space-y-2 text-xs">
      <div aria-hidden="true" className="mx-auto h-1.5 w-3/4 rounded-full bg-slate-300" />
      <p aria-hidden="true" className="text-center text-[11px] text-slate-500">
        {labels.screen}
      </p>
      <div role="group" aria-label={labels.map} onKeyDown={handleKeyDown} className="space-y-1">
        {rows.map((row, rowIndex) => (
          <div key={row} className="flex items-center justify-center gap-1">
            <span aria-hidden="true" className="w-4 text-center text-slate-400">
              {row}
            </span>
            {Array.from({ length: seatsPerRow }, (_, seatIndex) => {
              const code = seatId(rowIndex, seatIndex);
              const state = booked.includes(code)
                ? "booked"
                : selected.includes(code)
                  ? "selected"
                  : "available";
              const isFocusable = focus.row === rowIndex && focus.seat === seatIndex;
              return (
                <button
                  key={code}
                  type="button"
                  data-seat={code}
                  aria-label={\`\${code} \${labels[state]}\`}
                  aria-pressed={state === "booked" ? undefined : state === "selected"}
                  aria-disabled={state === "booked" || undefined}
                  tabIndex={isFocusable ? 0 : -1}
                  onFocus={() => setFocus({ row: rowIndex, seat: seatIndex })}
                  onClick={() => toggle(code)}
                  className={\`grid size-6 place-items-center rounded-t-md rounded-b-sm border text-[10px] tabular-nums focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 focus-visible:outline-none \${seatClass[state]} \${aisleAfter === seatIndex + 1 ? "mr-3" : ""}\`}
                >
                  {state === "booked" ? "×" : seatIndex + 1}
                </button>
              );
            })}
          </div>
        ))}
      </div>
      <ul aria-hidden="true" className="flex justify-center gap-3 text-[11px] text-slate-500">
        <li className="flex items-center gap-1">
          <span className="size-3 rounded-sm border border-slate-300 bg-white" />
          {labels.available}
        </li>
        <li className="flex items-center gap-1">
          <span className="size-3 rounded-sm bg-slate-900" />
          {labels.selected}
        </li>
        <li className="flex items-center gap-1">
          <span className="grid size-3 place-items-center rounded-sm bg-slate-100 text-[9px] leading-none">
            ×
          </span>
          {labels.booked}
        </li>
      </ul>
    </div>
  );
}
`;export{e as default};