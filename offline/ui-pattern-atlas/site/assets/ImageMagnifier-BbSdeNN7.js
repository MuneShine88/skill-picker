var e=`import { useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";

export interface ImageMagnifierProps {
  /** The picture. It is rendered twice, so avoid ids inside it. */
  readonly children: ReactNode;
  /** What the picture shows and that it can be enlarged, e.g. "원두 라벨 확대". */
  readonly label: string;
  readonly zoom?: number;
  /** Lens diameter in px. */
  readonly lens?: number;
}

/** Lens centre, in percent of the picture. */
interface Point {
  readonly x: number;
  readonly y: number;
}

const STEP = 5;
const MOVES: Readonly<Record<string, Point>> = {
  ArrowLeft: { x: -STEP, y: 0 },
  ArrowRight: { x: STEP, y: 0 },
  ArrowUp: { x: 0, y: -STEP },
  ArrowDown: { x: 0, y: STEP },
};

const clamp = (value: number) => Math.max(0, Math.min(100, value));

/**
 * Round lens that enlarges the part of a picture under the pointer. With a keyboard, focusing
 * the picture puts the lens in the middle, arrow keys move it and Escape hides it.
 */
export function ImageMagnifier({ children, label, zoom = 2.2, lens = 112 }: ImageMagnifierProps) {
  const [point, setPoint] = useState<Point | null>(null);

  function onPointerMove(event: PointerEvent<HTMLButtonElement>) {
    const box = event.currentTarget.getBoundingClientRect();
    if (box.width === 0 || box.height === 0) return;
    setPoint({
      x: clamp(((event.clientX - box.left) / box.width) * 100),
      y: clamp(((event.clientY - box.top) / box.height) * 100),
    });
  }

  function onKeyDown(event: KeyboardEvent) {
    if (event.key === "Escape") setPoint(null);
    const move = MOVES[event.key];
    if (!move) return;
    event.preventDefault();
    setPoint((current) => {
      const from = current ?? { x: 50, y: 50 };
      return { x: clamp(from.x + move.x), y: clamp(from.y + move.y) };
    });
  }

  return (
    <button
      type="button"
      aria-label={label}
      onPointerMove={onPointerMove}
      onPointerLeave={() => setPoint(null)}
      onFocus={() => setPoint((current) => current ?? { x: 50, y: 50 })}
      onBlur={() => setPoint(null)}
      onKeyDown={onKeyDown}
      className="@container relative block w-full cursor-crosshair touch-pan-y overflow-hidden rounded-xl focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none"
    >
      {children}
      {point ? (
        <span
          aria-hidden="true"
          data-testid="magnifier-lens"
          style={{ width: lens, height: lens, left: \`\${point.x}%\`, top: \`\${point.y}%\` }}
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-2 border-white bg-white shadow-lg"
        >
          {/* The copy is as wide as the picture (cqw), so the enlarged spot lines up. */}
          <span
            style={{
              width: \`\${zoom * 100}cqw\`,
              transform: \`translate(calc(\${-point.x}% + \${lens / 2 - 2}px), calc(\${-point.y}% + \${lens / 2 - 2}px))\`,
            }}
            className="absolute top-0 left-0 block"
          >
            {children}
          </span>
        </span>
      ) : null}
    </button>
  );
}
`;export{e as default};