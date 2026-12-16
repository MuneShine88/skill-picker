var e=`import { useRef, type ButtonHTMLAttributes, type CSSProperties, type PointerEvent } from "react";

export interface MagneticButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Distance around the button, in px, where it starts to follow the pointer. */
  readonly reach?: number;
  /** Share of the pointer's distance the button moves, from 0 to 1. */
  readonly strength?: number;
}

const REST = { "--magnet-x": "0px", "--magnet-y": "0px" } as CSSProperties;

/**
 * Button that leans toward a nearby mouse pointer and springs back when it leaves. The area
 * that listens stays put, so the button never runs away from the pointer. Touch, keyboard and
 * reduced motion get a plain button.
 */
export function MagneticButton({
  reach = 40,
  strength = 0.35,
  className = "",
  ...props
}: MagneticButtonProps) {
  const button = useRef<HTMLButtonElement>(null);

  function moveTo(x: number, y: number) {
    button.current?.style.setProperty("--magnet-x", \`\${x}px\`);
    button.current?.style.setProperty("--magnet-y", \`\${y}px\`);
  }

  function onPointerMove(event: PointerEvent<HTMLSpanElement>) {
    if (event.pointerType === "touch") return;
    const area = event.currentTarget.getBoundingClientRect();
    moveTo(
      (event.clientX - area.left - area.width / 2) * strength,
      (event.clientY - area.top - area.height / 2) * strength,
    );
  }

  return (
    <span
      onPointerMove={onPointerMove}
      onPointerLeave={() => moveTo(0, 0)}
      style={{ padding: reach }}
      className="inline-block"
    >
      <button
        ref={button}
        type="button"
        style={REST}
        className={\`translate-x-(--magnet-x) translate-y-(--magnet-y) rounded-full bg-indigo-600 px-6 py-3 font-semibold text-white transition-[translate,background-color] duration-200 ease-out hover:bg-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 focus-visible:outline-none motion-reduce:translate-none \${className}\`}
        {...props}
      />
    </span>
  );
}
`;export{e as default};