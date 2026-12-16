var e=`import { useRef, useState, type PointerEvent, type ReactNode } from "react";

export interface ScratchCardProps {
  /** What lies under the cover. */
  readonly children: ReactNode;
  readonly coverLabel: string;
  readonly revealLabel: string;
  readonly onReveal: () => void;
  readonly columns?: number;
  readonly rows?: number;
  /** Share of tiles to scratch off before the rest falls away. */
  readonly threshold?: number;
}

/**
 * A card covered by a grid of silver tiles that come off under a finger or pointer. Past the
 * threshold the rest clears on its own, and a button opens it in one go for keyboard users and
 * anyone who would rather not scratch.
 */
export function ScratchCard({
  children,
  coverLabel,
  revealLabel,
  onReveal,
  columns = 6,
  rows = 3,
  threshold = 0.5,
}: ScratchCardProps) {
  const total = columns * rows;
  const [cleared, setCleared] = useState<ReadonlySet<number>>(new Set());
  const [revealed, setRevealed] = useState(false);
  const scratching = useRef(false);

  function reveal() {
    if (revealed) return;
    setRevealed(true);
    onReveal();
  }

  function scratchAt(event: PointerEvent<HTMLDivElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    const column = Math.floor(((event.clientX - box.left) / box.width) * columns);
    const row = Math.floor(((event.clientY - box.top) / box.height) * rows);
    if (column < 0 || column >= columns || row < 0 || row >= rows) return;
    const tile = row * columns + column;
    if (cleared.has(tile)) return;
    const next = new Set(cleared).add(tile);
    setCleared(next);
    if (next.size / total >= threshold) reveal();
  }

  return (
    <div className="space-y-3">
      <div className="relative h-32 w-full overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="grid size-full place-items-center">{children}</div>
        <div
          aria-hidden="true"
          onPointerDown={(event) => {
            scratching.current = true;
            scratchAt(event);
          }}
          onPointerMove={(event) => {
            if (scratching.current) scratchAt(event);
          }}
          onPointerUp={() => {
            scratching.current = false;
          }}
          onPointerLeave={() => {
            scratching.current = false;
          }}
          style={{ gridTemplateColumns: \`repeat(\${columns}, 1fr)\` }}
          className={\`absolute inset-0 grid touch-none select-none \${revealed ? "pointer-events-none" : "cursor-pointer"}\`}
        >
          {Array.from({ length: total }, (_, tile) => (
            <span
              key={tile}
              className={\`bg-linear-to-br from-slate-300 to-slate-400 transition-opacity duration-300 \${
                revealed || cleared.has(tile) ? "opacity-0" : ""
              }\`}
            />
          ))}
          {cleared.size === 0 && !revealed ? (
            <span className="pointer-events-none absolute inset-0 grid place-items-center text-sm font-medium text-slate-700">
              {coverLabel}
            </span>
          ) : null}
        </div>
      </div>
      <button
        type="button"
        disabled={revealed}
        onClick={reveal}
        className="h-9 w-full rounded-lg border border-slate-300 text-sm font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-40"
      >
        {revealLabel}
      </button>
    </div>
  );
}
`;export{e as default};