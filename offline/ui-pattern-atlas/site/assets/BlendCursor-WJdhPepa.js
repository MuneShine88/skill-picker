var e=`import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";

export interface BlendCursorProps {
  readonly children: ReactNode;
  /** Circle diameter in px. */
  readonly size?: number;
  readonly className?: string;
}

/**
 * Area where a circle follows the mouse pointer and inverts whatever is under it, using
 * mix-blend-mode: difference. The real pointer stays visible, the circle never takes clicks,
 * and it does not appear on touch screens.
 */
export function BlendCursor({ children, size = 72, className = "" }: BlendCursorProps) {
  const circle = useRef<HTMLSpanElement>(null);

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" || !circle.current) return;
    const box = event.currentTarget.getBoundingClientRect();
    circle.current.style.setProperty("--blend-x", \`\${event.clientX - box.left}px\`);
    circle.current.style.setProperty("--blend-y", \`\${event.clientY - box.top}px\`);
    circle.current.dataset.visible = "true";
  }

  return (
    <div
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        if (circle.current) circle.current.dataset.visible = "false";
      }}
      className={\`relative isolate overflow-hidden bg-white \${className}\`}
    >
      {children}
      <span
        ref={circle}
        aria-hidden="true"
        data-testid="blend-circle"
        data-visible="false"
        style={
          {
            "--blend-x": "0px",
            "--blend-y": "0px",
            width: size,
            height: size,
            margin: -size / 2,
          } as CSSProperties
        }
        className="pointer-events-none absolute top-0 left-0 translate-x-(--blend-x) translate-y-(--blend-y) scale-0 rounded-full bg-white mix-blend-difference transition-[scale] duration-200 data-[visible=true]:scale-100 motion-reduce:transition-none"
      />
    </div>
  );
}
`;export{e as default};