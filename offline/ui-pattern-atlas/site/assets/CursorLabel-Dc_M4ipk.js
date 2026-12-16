var e=`import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";

export interface CursorLabelProps {
  /** What a click does, in a word or two, e.g. "재생". */
  readonly label: string;
  /** The thing to press. It must have its own accessible name. */
  readonly children: ReactNode;
}

/**
 * Wrapper that puts a short word beside the mouse pointer, saying what a click will do. The
 * word is only a hint: the thing inside keeps its own name and button look for touch, keyboard
 * and screen reader users.
 */
export function CursorLabel({ label, children }: CursorLabelProps) {
  const badge = useRef<HTMLSpanElement>(null);

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" || !badge.current) return;
    const box = event.currentTarget.getBoundingClientRect();
    badge.current.style.setProperty("--label-x", \`\${event.clientX - box.left}px\`);
    badge.current.style.setProperty("--label-y", \`\${event.clientY - box.top}px\`);
    badge.current.dataset.visible = "true";
  }

  return (
    <div
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        if (badge.current) badge.current.dataset.visible = "false";
      }}
      className="relative"
    >
      {children}
      <span
        ref={badge}
        aria-hidden="true"
        data-testid="cursor-label"
        data-visible="false"
        style={{ "--label-x": "0px", "--label-y": "0px" } as CSSProperties}
        className="pointer-events-none absolute top-3 left-3 z-10 translate-x-(--label-x) translate-y-(--label-y) rounded-full bg-slate-900 px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-white opacity-0 transition-opacity duration-150 data-[visible=true]:opacity-100 motion-reduce:transition-none"
      >
        {label}
      </span>
    </div>
  );
}
`;export{e as default};