var e=`import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";

export interface TiltCardProps {
  readonly children: ReactNode;
  /** Largest lean in degrees. */
  readonly max?: number;
  readonly className?: string;
}

const REST = {
  "--tilt-x": "0deg",
  "--tilt-y": "0deg",
  "--glare-x": "50%",
  "--glare-y": "0%",
} as CSSProperties;

/**
 * Card that leans toward the mouse pointer with a soft glare, like a card tilted in the hand.
 * The outer box stays flat and does the listening, so the edge does not flicker. Touch screens
 * and reduced motion get a flat card.
 */
export function TiltCard({ children, max = 12, className = "" }: TiltCardProps) {
  const card = useRef<HTMLDivElement>(null);

  function tilt(x: number, y: number) {
    const style = card.current?.style;
    style?.setProperty("--tilt-x", \`\${(0.5 - y) * 2 * max}deg\`);
    style?.setProperty("--tilt-y", \`\${(x - 0.5) * 2 * max}deg\`);
    style?.setProperty("--glare-x", \`\${x * 100}%\`);
    style?.setProperty("--glare-y", \`\${y * 100}%\`);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    const box = event.currentTarget.getBoundingClientRect();
    if (box.width === 0 || box.height === 0) return;
    tilt((event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height);
  }

  return (
    <div
      onPointerMove={onPointerMove}
      onPointerLeave={() => tilt(0.5, 0.5)}
      className="[perspective:700px]"
    >
      <div
        ref={card}
        data-testid="tilt-card"
        style={REST}
        className={\`relative [transform:rotateX(var(--tilt-x))_rotateY(var(--tilt-y))] overflow-hidden rounded-2xl shadow-xl transition-transform duration-200 ease-out motion-reduce:[transform:none] \${className}\`}
      >
        {children}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_var(--glare-x)_var(--glare-y),rgb(255_255_255/0.35),transparent_60%)] motion-reduce:hidden"
        />
      </div>
    </div>
  );
}
`;export{e as default};