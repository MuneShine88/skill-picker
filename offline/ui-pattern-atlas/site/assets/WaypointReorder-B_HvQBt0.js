var e=`import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

export interface Waypoint {
  readonly id: string;
  readonly name: string;
  /** Position on the map, in map units (see \`mapSize\`). */
  readonly x: number;
  readonly y: number;
}

export interface WaypointReorderLabels {
  readonly map: string;
  readonly list: string;
  /** Accessible name of a stop's drag handle, including the arrow-key hint. */
  readonly handle: (name: string) => string;
  /** Text between two stops, e.g. (minutes) => \`도보 \${minutes}분\`. */
  readonly leg: (minutes: number) => string;
  /** Status line with the whole trip, e.g. (minutes) => \`총 도보 \${minutes}분\`. */
  readonly total: (minutes: number) => string;
}

export interface WaypointReorderProps {
  /** The first stop is the starting point and stays first. */
  readonly stops: readonly Waypoint[];
  readonly mapSize: { readonly width: number; readonly height: number };
  /** Travel time between two stops in minutes. */
  readonly minutesBetween: (from: Waypoint, to: Waypoint) => number;
  readonly initialSelectedId?: string;
  readonly labels: WaypointReorderLabels;
}

/**
 * Itinerary editor where the list order drives the map. Dragging a stop by its handle (or
 * pressing ↑/↓ on the handle) reorders it; pin numbers, the route line and every leg time
 * update together. Selection belongs to the stop, not the position, so a selected stop stays
 * selected wherever it moves. The first stop is the start and does not move.
 */
export function WaypointReorder({
  stops,
  mapSize,
  minutesBetween,
  initialSelectedId,
  labels,
}: WaypointReorderProps) {
  const [order, setOrder] = useState(() => stops.map((stop) => stop.id));
  const [selectedId, setSelectedId] = useState(initialSelectedId);
  const drag = useRef<{ id: string; startY: number; startIndex: number; stride: number } | null>(
    null,
  );
  const handleRefs = useRef(new Map<string, HTMLButtonElement>());
  const route = order.map((id) => stops.find((stop) => stop.id === id)!);
  const legs = route.slice(1).map((stop, index) => minutesBetween(route[index]!, stop));
  const total = legs.reduce((sum, minutes) => sum + minutes, 0);

  function moveTo(id: string, target: number) {
    setOrder((current) => {
      const from = current.indexOf(id);
      const to = Math.min(current.length - 1, Math.max(1, target));
      if (from === to) return current;
      const next = current.filter((stopId) => stopId !== id);
      next.splice(to, 0, id);
      return next;
    });
  }

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>, id: string) {
    event.currentTarget.setPointerCapture?.(event.pointerId);
    const item = event.currentTarget.closest("li");
    drag.current = {
      id,
      startY: event.clientY,
      startIndex: order.indexOf(id),
      // One step is a list item, which includes the leg line under it.
      stride: item?.offsetHeight || 48,
    };
  }

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    const current = drag.current;
    if (!current) return;
    const steps = Math.round((event.clientY - current.startY) / current.stride);
    moveTo(current.id, current.startIndex + steps);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, id: string) {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    event.preventDefault();
    moveTo(id, order.indexOf(id) + (event.key === "ArrowDown" ? 1 : -1));
    // Keep focus on the handle after the list re-renders.
    requestAnimationFrame(() => handleRefs.current.get(id)?.focus());
  }

  return (
    <div className="flex gap-3 text-sm">
      <svg
        role="img"
        aria-label={labels.map}
        viewBox={\`0 0 \${mapSize.width} \${mapSize.height}\`}
        className="w-32 shrink-0 self-start rounded-lg bg-emerald-50"
      >
        <polyline
          points={route.map((stop) => \`\${stop.x},\${stop.y}\`).join(" ")}
          fill="none"
          strokeWidth={3}
          strokeLinejoin="round"
          strokeDasharray="6 4"
          className="stroke-blue-500"
        />
        {route.map((stop, index) => (
          <g key={stop.id}>
            {stop.id === selectedId && (
              <circle cx={stop.x} cy={stop.y} r={15} className="fill-blue-500/25" />
            )}
            <circle
              cx={stop.x}
              cy={stop.y}
              r={10}
              className={index === 0 ? "fill-slate-700" : "fill-blue-600"}
            />
            <text
              x={stop.x}
              y={stop.y + 4}
              textAnchor="middle"
              className="fill-white text-[11px] font-semibold"
            >
              {index + 1}
            </text>
          </g>
        ))}
      </svg>

      <div className="min-w-0 flex-1 space-y-2">
        <ol aria-label={labels.list}>
          {route.map((stop, index) => (
            <li key={stop.id}>
              <div
                className={\`flex items-center gap-2 rounded-lg border px-2 py-1 \${stop.id === selectedId ? "border-blue-500 bg-blue-50" : "border-slate-200 bg-white"}\`}
              >
                <span
                  aria-hidden="true"
                  className={\`grid size-5 shrink-0 place-items-center rounded-full text-[11px] font-semibold text-white \${index === 0 ? "bg-slate-700" : "bg-blue-600"}\`}
                >
                  {index + 1}
                </span>
                <button
                  type="button"
                  aria-pressed={stop.id === selectedId}
                  onClick={() => setSelectedId(stop.id)}
                  className="min-w-0 flex-1 truncate text-left text-slate-800 focus-visible:underline focus-visible:outline-none"
                >
                  {stop.name}
                </button>
                {index > 0 && (
                  <button
                    ref={(element) => {
                      if (element) handleRefs.current.set(stop.id, element);
                      else handleRefs.current.delete(stop.id);
                    }}
                    type="button"
                    aria-label={labels.handle(stop.name)}
                    onPointerDown={(event) => handlePointerDown(event, stop.id)}
                    onPointerMove={handlePointerMove}
                    onPointerUp={() => {
                      drag.current = null;
                    }}
                    onKeyDown={(event) => handleKeyDown(event, stop.id)}
                    className="grid size-6 shrink-0 cursor-grab touch-none place-items-center rounded text-slate-400 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none active:cursor-grabbing"
                  >
                    <span aria-hidden="true">⠿</span>
                  </button>
                )}
              </div>
              {index < legs.length && (
                <p className="py-0.5 pl-3.5 text-[11px] text-slate-500">
                  ↓ {labels.leg(legs[index]!)}
                </p>
              )}
            </li>
          ))}
        </ol>
        <p role="status" className="text-xs font-medium text-slate-700">
          {labels.total(total)}
        </p>
      </div>
    </div>
  );
}
`;export{e as default};