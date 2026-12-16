var e=`import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";

export interface CursorTrailProps {
  readonly children: ReactNode;
  /** Number of dots in the tail. */
  readonly length?: number;
  readonly className?: string;
}

interface Point {
  x: number;
  y: number;
}

/**
 * Area where a tail of dots follows the mouse pointer. Each dot eases toward the one before it
 * every frame, and the loop stops once the tail has caught up. It is decoration only; nothing
 * is drawn on touch screens or with reduced motion.
 */
export function CursorTrail({ children, length = 10, className = "" }: CursorTrailProps) {
  const dots = useRef<(HTMLSpanElement | null)[]>([]);
  const points = useRef<Point[]>([]);
  const target = useRef<Point>({ x: 0, y: 0 });
  const frame = useRef(0);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  function step() {
    let moving = false;
    let ahead = target.current;
    points.current.forEach((point, index) => {
      const ease = index === 0 ? 1 : 0.4;
      point.x += (ahead.x - point.x) * ease;
      point.y += (ahead.y - point.y) * ease;
      if (Math.hypot(ahead.x - point.x, ahead.y - point.y) > 0.5) moving = true;
      const dot = dots.current[index];
      if (dot) dot.style.translate = \`\${point.x}px \${point.y}px\`;
      ahead = point;
    });
    frame.current = moving ? requestAnimationFrame(step) : 0;
  }

  function show(visible: boolean) {
    for (const dot of dots.current) dot?.setAttribute("data-visible", String(visible));
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    target.current = { x: event.clientX - box.left, y: event.clientY - box.top };
    if (points.current.length === 0) {
      points.current = Array.from({ length }, () => ({ ...target.current }));
    }
    show(true);
    if (frame.current === 0) frame.current = requestAnimationFrame(step);
  }

  return (
    <div
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        show(false);
        points.current = [];
      }}
      className={\`relative overflow-hidden \${className}\`}
    >
      {children}
      {Array.from({ length }, (_, index) => {
        const size = 14 * (1 - index / length) + 3;
        return (
          <span
            key={index}
            ref={(node) => {
              dots.current[index] = node;
            }}
            aria-hidden="true"
            data-testid="trail-dot"
            data-visible="false"
            style={{ width: size, height: size, margin: -size / 2 }}
            className="pointer-events-none absolute top-0 left-0 rounded-full bg-indigo-500 opacity-0 transition-opacity data-[visible=true]:opacity-70"
          />
        );
      })}
    </div>
  );
}
`;export{e as default};