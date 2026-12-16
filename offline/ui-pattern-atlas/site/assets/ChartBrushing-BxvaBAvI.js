var e=`import { useId, useRef, type PointerEvent } from "react";

/** Inclusive index range of the brushed points. */
export type BrushRange = readonly [start: number, end: number];

export interface ChartBrushingProps {
  readonly title: string;
  /** Axis labels, one per value, e.g. "1일" … "30일". */
  readonly labels: readonly string[];
  readonly values: readonly number[];
  readonly range: BrushRange | null;
  readonly onRangeChange: (range: BrushRange | null) => void;
  /** Labels of the keyboard controls under the chart, e.g. "시작일" and "종료일". */
  readonly startLabel: string;
  readonly endLabel: string;
  /** Text of the button that clears the selection, e.g. "전체 보기". */
  readonly clearLabel: string;
}

const W = 320;
const H = 80;
const PAD = { top: 8, right: 8, bottom: 18, left: 8 };

/**
 * Line chart where dragging across the plot selects a continuous interval. The interval is
 * shaded, the rest of the line is dimmed, and the range is reported to the parent so linked
 * views (lists, totals) can follow it. Two pickers under the chart set the same range from
 * the keyboard, and a clear button returns to the whole period.
 */
export function ChartBrushing({
  title,
  labels,
  values,
  range,
  onRangeChange,
  startLabel,
  endLabel,
  clearLabel,
}: ChartBrushingProps) {
  const id = useId();
  const anchorRef = useRef<number | null>(null);
  const last = Math.max(values.length - 1, 1);
  const top = Math.max(...values, 1) * 1.1;
  const x = (index: number) => PAD.left + (index / last) * (W - PAD.left - PAD.right);
  const y = (value: number) => PAD.top + (1 - value / top) * (H - PAD.top - PAD.bottom);
  const half = (W - PAD.left - PAD.right) / last / 2;
  const line = values.map((value, index) => \`\${index ? "L" : "M"}\${x(index)},\${y(value)}\`).join("");
  const area = \`\${line}L\${x(values.length - 1)},\${H - PAD.bottom}L\${x(0)},\${H - PAD.bottom}Z\`;
  const ticks = [0, Math.round(last / 2), last];

  function indexAt(event: PointerEvent<SVGSVGElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const px = ((event.clientX - box.left) / box.width) * W;
    const ratio = (px - PAD.left) / (W - PAD.left - PAD.right);
    return Math.min(values.length - 1, Math.max(0, Math.round(ratio * last)));
  }

  function extendTo(index: number) {
    const anchor = anchorRef.current;
    if (anchor === null) return;
    onRangeChange([Math.min(anchor, index), Math.max(anchor, index)]);
  }

  function setStart(start: number) {
    onRangeChange([start, Math.max(start, range?.[1] ?? values.length - 1)]);
  }

  function setEnd(end: number) {
    onRangeChange([Math.min(range?.[0] ?? 0, end), end]);
  }

  const selectClass =
    "rounded-md border border-slate-300 bg-white px-1.5 py-1 text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none";

  return (
    <figure className="space-y-2">
      <figcaption id={\`\${id}-title\`} className="text-sm font-semibold text-slate-900">
        {title}
      </figcaption>
      <svg
        viewBox={\`0 0 \${W} \${H}\`}
        aria-labelledby={\`\${id}-title\`}
        role="img"
        className="w-full cursor-crosshair touch-none select-none"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture?.(event.pointerId);
          const index = indexAt(event);
          anchorRef.current = index;
          onRangeChange([index, index]);
        }}
        onPointerMove={(event) => extendTo(indexAt(event))}
        onPointerUp={() => {
          anchorRef.current = null;
        }}
        onPointerCancel={() => {
          anchorRef.current = null;
        }}
      >
        <path d={area} className="fill-blue-500/10" />
        {range && (
          <rect
            x={x(range[0]) - half}
            y={PAD.top - 4}
            width={x(range[1]) - x(range[0]) + half * 2}
            height={H - PAD.top - PAD.bottom + 4}
            className="fill-blue-500/15 stroke-blue-500"
            strokeWidth={1}
          />
        )}
        <path
          d={line}
          fill="none"
          strokeWidth={2}
          strokeLinejoin="round"
          className={range ? "stroke-slate-300" : "stroke-blue-600"}
        />
        {range && (
          <path
            d={values
              .slice(range[0], range[1] + 1)
              .map((value, offset) => \`\${offset ? "L" : "M"}\${x(range[0] + offset)},\${y(value)}\`)
              .join("")}
            fill="none"
            strokeWidth={2.5}
            strokeLinejoin="round"
            className="stroke-blue-600"
          />
        )}
        <line
          x1={PAD.left}
          x2={W - PAD.right}
          y1={H - PAD.bottom}
          y2={H - PAD.bottom}
          className="stroke-slate-200"
        />
        {ticks.map((index) => (
          <text
            key={index}
            x={x(index)}
            y={H - 4}
            textAnchor={index === 0 ? "start" : index === last ? "end" : "middle"}
            className="fill-slate-500 text-[10px]"
          >
            {labels[index]}
          </text>
        ))}
      </svg>

      <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600">
        <label className="flex items-center gap-1.5">
          {startLabel}
          <select
            value={range?.[0] ?? 0}
            onChange={(event) => setStart(Number(event.target.value))}
            className={selectClass}
          >
            {labels.map((label, index) => (
              <option key={label} value={index}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <label className="flex items-center gap-1.5">
          {endLabel}
          <select
            value={range?.[1] ?? values.length - 1}
            onChange={(event) => setEnd(Number(event.target.value))}
            className={selectClass}
          >
            {labels.map((label, index) => (
              <option key={label} value={index}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          disabled={!range}
          onClick={() => onRangeChange(null)}
          className="ml-auto rounded-md px-2 py-1 text-slate-700 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:text-slate-300 disabled:hover:bg-transparent"
        >
          {clearLabel}
        </button>
      </div>
    </figure>
  );
}
`;export{e as default};