var e=`import { useRef, useState, type PointerEvent, type ReactNode } from "react";

export interface ImageTrailProps {
  /** Pictures left behind, in turn. Each should have its own size. */
  readonly images: readonly ReactNode[];
  readonly children: ReactNode;
  /** Pointer travel between two pictures, in px. */
  readonly gap?: number;
  readonly className?: string;
}

interface Stamp {
  readonly id: number;
  readonly x: number;
  readonly y: number;
}

const MAX_STAMPS = 8;

/**
 * Area where a moving mouse pointer leaves pictures that fade out behind it. The pictures are
 * decoration: they ignore the pointer, stay out of the accessibility tree and never cover a
 * choice. Nothing is left on touch screens or with reduced motion.
 */
export function ImageTrail({ images, children, gap = 44, className = "" }: ImageTrailProps) {
  const [stamps, setStamps] = useState<readonly Stamp[]>([]);
  const last = useRef<{ x: number; y: number } | null>(null);
  const nextId = useRef(0);

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    if (last.current && Math.hypot(x - last.current.x, y - last.current.y) < gap) return;
    last.current = { x, y };
    const id = nextId.current++;
    setStamps((current) => [...current, { id, x, y }].slice(-MAX_STAMPS));
  }

  return (
    <div
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        last.current = null;
      }}
      className={\`relative overflow-hidden \${className}\`}
    >
      <style>
        {
          "@keyframes image-trail-fade { 0% { opacity: 0; scale: 0.8 } 12%, 45% { opacity: 1; scale: 1 } 100% { opacity: 0; scale: 0.9 } }"
        }
      </style>
      {children}
      {stamps.map((stamp) => (
        <span
          key={stamp.id}
          aria-hidden="true"
          data-testid="trail-image"
          onAnimationEnd={() => setStamps((current) => current.filter(({ id }) => id !== stamp.id))}
          style={{ left: stamp.x, top: stamp.y }}
          className="pointer-events-none absolute block -translate-x-1/2 -translate-y-1/2 animate-[image-trail-fade_900ms_ease-out_both]"
        >
          {images[stamp.id % images.length]}
        </span>
      ))}
    </div>
  );
}
`;export{e as default};