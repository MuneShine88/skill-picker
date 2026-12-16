var e=`import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";

export interface SpotlightProps {
  readonly children: ReactNode;
  /** Radius of the light in px. */
  readonly radius?: number;
  readonly className?: string;
}

/**
 * Dark panel where a light follows the mouse pointer. The text is readable without the light,
 * which only brightens it, so nothing is lost on touch screens or with a keyboard. Without a
 * pointer the light rests in the middle.
 */
export function Spotlight({ children, radius = 110, className = "" }: SpotlightProps) {
  const panel = useRef<HTMLDivElement>(null);

  function moveTo(x: string, y: string) {
    panel.current?.style.setProperty("--light-x", x);
    panel.current?.style.setProperty("--light-y", y);
  }

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch") return;
    const box = event.currentTarget.getBoundingClientRect();
    moveTo(\`\${event.clientX - box.left}px\`, \`\${event.clientY - box.top}px\`);
  }

  return (
    <div
      ref={panel}
      onPointerMove={onPointerMove}
      onPointerLeave={() => moveTo("50%", "50%")}
      style={{ "--light-x": "50%", "--light-y": "50%" } as CSSProperties}
      className={\`relative overflow-hidden bg-slate-950 text-slate-400 \${className}\`}
    >
      {children}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mix-blend-color-dodge"
        style={{
          background: \`radial-gradient(circle \${radius}px at var(--light-x) var(--light-y), rgb(148 163 184 / 0.75), transparent)\`,
        }}
      />
    </div>
  );
}
`;export{e as default};