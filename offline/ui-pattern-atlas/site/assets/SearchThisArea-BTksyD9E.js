var e=`import { useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";

export interface AreaListing {
  readonly id: string;
  readonly name: string;
  readonly price: string;
  /** Position on the world map, in map px. */
  readonly x: number;
  readonly y: number;
}

export interface SearchThisAreaLabels {
  readonly map: string;
  readonly searchHere: string;
  readonly results: string;
  /** Status line, e.g. (count) => \`이 지역 숙소 \${count}개\`. */
  readonly count: (count: number) => string;
}

export interface SearchThisAreaProps {
  readonly world: { readonly width: number; readonly height: number };
  readonly view: { readonly width: number; readonly height: number };
  readonly listings: readonly AreaListing[];
  /** Decorative map drawing (roads, area names) in world px. */
  readonly background?: ReactNode;
  readonly labels: SearchThisAreaLabels;
}

const KEY_STEP = 40;
/** How far the map must move, in px, before offering a new search. */
const MOVE_THRESHOLD = 24;

/**
 * Map search that does not refresh while the map moves. Panning keeps the current results
 * (their pins move with the map); once the view has moved, a "search this area" button
 * appears, and pressing it replaces pins, list and count together for the new view. The map
 * pans by dragging or, when focused, with the arrow keys.
 */
export function SearchThisArea({ world, view, listings, background, labels }: SearchThisAreaProps) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [searched, setSearched] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number } | null>(null);
  const results = listings.filter(
    (listing) =>
      listing.x >= searched.x &&
      listing.x <= searched.x + view.width &&
      listing.y >= searched.y &&
      listing.y <= searched.y + view.height,
  );
  const moved =
    Math.abs(position.x - searched.x) > MOVE_THRESHOLD ||
    Math.abs(position.y - searched.y) > MOVE_THRESHOLD;

  function panBy(dx: number, dy: number) {
    setPosition((current) => ({
      x: Math.min(world.width - view.width, Math.max(0, current.x + dx)),
      y: Math.min(world.height - view.height, Math.max(0, current.y + dy)),
    }));
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start) return;
    panBy(start.x - event.clientX, start.y - event.clientY);
    drag.current = { x: event.clientX, y: event.clientY };
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [-KEY_STEP, 0],
      ArrowRight: [KEY_STEP, 0],
      ArrowUp: [0, -KEY_STEP],
      ArrowDown: [0, KEY_STEP],
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    panBy(...move);
  }

  return (
    <div className="space-y-2 text-sm">
      <div className="relative">
        <div
          role="region"
          aria-label={labels.map}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture?.(event.pointerId);
            drag.current = { x: event.clientX, y: event.clientY };
          }}
          onPointerMove={handlePointerMove}
          onPointerUp={() => {
            drag.current = null;
          }}
          className="relative cursor-grab touch-none overflow-hidden rounded-xl bg-emerald-50 select-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none active:cursor-grabbing"
          style={{ height: view.height }}
        >
          <div
            className="absolute top-0 left-0"
            style={{
              width: world.width,
              height: world.height,
              transform: \`translate(\${-position.x}px, \${-position.y}px)\`,
            }}
          >
            {background}
            {results.map((listing) => (
              <span
                key={listing.id}
                data-pin=""
                className="absolute -translate-x-1/2 -translate-y-full rounded-full bg-slate-900 px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap text-white shadow"
                style={{ left: listing.x, top: listing.y }}
              >
                {listing.price}
              </span>
            ))}
          </div>
        </div>
        {moved && (
          <button
            type="button"
            onClick={() => setSearched(position)}
            className="absolute top-2 left-1/2 -translate-x-1/2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-900 shadow-md ring-1 ring-slate-200 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
          >
            ↻ {labels.searchHere}
          </button>
        )}
      </div>

      <p role="status" className="text-xs font-medium text-slate-700">
        {labels.count(results.length)}
      </p>
      <ul
        aria-label={labels.results}
        className="max-h-[4.5rem] divide-y divide-slate-100 overflow-y-auto"
      >
        {results.map((listing) => (
          <li key={listing.id} className="flex justify-between py-1.5">
            <span className="text-slate-800">{listing.name}</span>
            <span className="text-slate-600 tabular-nums">{listing.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
`;export{e as default};