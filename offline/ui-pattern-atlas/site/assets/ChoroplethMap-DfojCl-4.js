var e=`import { useRef, useState, type KeyboardEvent } from "react";

export interface MapRegion {
  readonly id: string;
  readonly name: string;
  /** Tile column and row; neighbouring regions sit in neighbouring tiles. */
  readonly col: number;
  readonly row: number;
  /** Missing values are drawn hatched, never as the lightest step. */
  readonly value: number | null;
}

export interface ChoroplethMapLabels {
  readonly title: string;
  readonly legend: string;
  readonly noData: string;
  /** Text of a legend step; the last step has no upper bound, e.g. \`\${from} 이상\`. */
  readonly step: (range: readonly [number, number | null]) => string;
  readonly readout: (region: MapRegion, step: number | null) => string;
  readonly hint: string;
}

export interface ChoroplethMapProps {
  readonly regions: readonly MapRegion[];
  /** Upper bounds of each colour step except the last, e.g. [1000, 2000, 3000, 4000]. */
  readonly breaks: readonly number[];
  readonly labels: ChoroplethMapLabels;
}

const STEPS = ["bg-sky-100", "bg-sky-200", "bg-sky-400", "bg-sky-600", "bg-sky-800"];
const INK = ["text-slate-800", "text-slate-800", "text-slate-900", "text-white", "text-white"];
const TILE = 30;
const GAP = 3;

export function stepOf(value: number, breaks: readonly number[]) {
  const index = breaks.findIndex((limit) => value < limit);
  return index === -1 ? breaks.length : index;
}

/**
 * Value map drawn as equal tiles placed like the real regions, so a large district does not
 * look more important than a small one. Values fall into a few labelled steps of one hue;
 * pressing a legend step keeps only its regions in colour. Arrow keys move between tiles by
 * position and the readout names the region, its value and its step.
 */
export function ChoroplethMap({ regions, breaks, labels }: ChoroplethMapProps) {
  const [active, setActive] = useState<string | null>(null);
  const [focusId, setFocusId] = useState(regions[0]?.id);
  const [filter, setFilter] = useState<number | null>(null);
  const tiles = useRef(new Map<string, HTMLButtonElement>());
  const cols = Math.max(...regions.map((region) => region.col)) + 1;
  const rows = Math.max(...regions.map((region) => region.row)) + 1;
  const ranges = Array.from(
    { length: breaks.length + 1 },
    (_, index) => [index === 0 ? 0 : breaks[index - 1]!, breaks[index] ?? null] as const,
  );
  const shown = regions.find((region) => region.id === active);

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, from: MapRegion) {
    const move = {
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
    }[event.key];
    if (!move) return;
    event.preventDefault();
    const [dx, dy] = move as [number, number];
    // Nearest tile in that direction, preferring the same row or column.
    const next = regions
      .filter((region) =>
        dx ? Math.sign(region.col - from.col) === dx : Math.sign(region.row - from.row) === dy,
      )
      .toSorted((left, right) => {
        const score = (region: MapRegion) =>
          dx
            ? Math.abs(region.col - from.col) + Math.abs(region.row - from.row) * 2
            : Math.abs(region.row - from.row) + Math.abs(region.col - from.col) * 2;
        return score(left) - score(right);
      })[0];
    if (!next) return;
    setFocusId(next.id);
    setActive(next.id);
    tiles.current.get(next.id)?.focus();
  }

  return (
    <figure className="text-sm">
      <figcaption className="font-semibold text-slate-900">{labels.title}</figcaption>
      <div
        role="group"
        aria-label={\`\${labels.title}, \${labels.hint}\`}
        className="relative mx-auto mt-2"
        style={{ width: cols * TILE + (cols - 1) * GAP, height: rows * TILE + (rows - 1) * GAP }}
        onMouseLeave={() => setActive(null)}
      >
        {regions.map((region) => {
          const step = region.value === null ? null : stepOf(region.value, breaks);
          const dimmed = filter !== null && step !== filter;
          return (
            <button
              key={region.id}
              ref={(node) => {
                if (node) tiles.current.set(region.id, node);
                else tiles.current.delete(region.id);
              }}
              type="button"
              tabIndex={region.id === focusId ? 0 : -1}
              aria-label={labels.readout(region, step)}
              onMouseEnter={() => setActive(region.id)}
              onFocus={() => {
                setFocusId(region.id);
                setActive(region.id);
              }}
              onKeyDown={(event) => handleKeyDown(event, region)}
              className={\`absolute grid place-items-center rounded text-[10px] leading-none font-medium transition-opacity motion-reduce:transition-none focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:outline-none \${
                step === null
                  ? "bg-[repeating-linear-gradient(45deg,#f1f5f9_0_4px,#cbd5e1_4px_5px)] text-slate-600"
                  : \`\${STEPS[step]} \${INK[step]}\`
              } \${dimmed ? "opacity-25" : ""} \${region.id === active ? "ring-2 ring-slate-900" : ""}\`}
              style={{
                left: region.col * (TILE + GAP),
                top: region.row * (TILE + GAP),
                width: TILE,
                height: TILE,
              }}
            >
              {region.name.replace(/구$/, "")}
            </button>
          );
        })}
      </div>
      <p
        aria-live="polite"
        className="mt-1.5 min-h-4 text-center text-xs text-slate-700 tabular-nums"
      >
        {shown
          ? labels.readout(shown, shown.value === null ? null : stepOf(shown.value, breaks))
          : ""}
      </p>
      <div
        role="group"
        aria-label={labels.legend}
        className="mt-1 flex flex-wrap justify-center gap-1 text-[10px]"
      >
        {ranges.map((range, index) => (
          <button
            key={index}
            type="button"
            aria-pressed={filter === index}
            onClick={() => setFilter((current) => (current === index ? null : index))}
            className="flex items-center gap-1 rounded border border-transparent px-1 py-0.5 text-slate-600 tabular-nums aria-pressed:border-slate-900 aria-pressed:text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
          >
            <span aria-hidden="true" className={\`size-2.5 rounded-sm \${STEPS[index]}\`} />
            {labels.step(range)}
          </button>
        ))}
        <span className="flex items-center gap-1 px-1 py-0.5 text-slate-600">
          <span
            aria-hidden="true"
            className="size-2.5 rounded-sm bg-[repeating-linear-gradient(45deg,#f1f5f9_0_2px,#94a3b8_2px_3px)]"
          />
          {labels.noData}
        </span>
      </div>
    </figure>
  );
}
`;export{e as default};