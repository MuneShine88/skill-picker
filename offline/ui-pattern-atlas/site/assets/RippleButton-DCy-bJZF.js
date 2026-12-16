var e=`import { useRef, useState, type ButtonHTMLAttributes } from "react";

export type RippleButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

interface Wave {
  readonly id: number;
  readonly x: number;
  readonly y: number;
  readonly size: number;
}

/** Waves end by themselves; the cap covers reduced motion, where none of them plays. */
const MAX_WAVES = 4;

/**
 * Button with a wave that spreads from the point that was pressed. A press from the keyboard
 * has no point, so its wave starts in the middle. With reduced motion there is no wave; the
 * pressed colour still shows.
 */
export function RippleButton({
  className = "",
  children,
  onClick,
  onPointerDown,
  ...props
}: RippleButtonProps) {
  const [waves, setWaves] = useState<readonly Wave[]>([]);
  const nextId = useRef(0);

  function spread(button: HTMLButtonElement, clientX?: number, clientY?: number) {
    const box = button.getBoundingClientRect();
    const x = clientX === undefined ? box.width / 2 : clientX - box.left;
    const y = clientY === undefined ? box.height / 2 : clientY - box.top;
    // Reach the farthest corner from the pressed point.
    const size = 2 * Math.hypot(Math.max(x, box.width - x), Math.max(y, box.height - y));
    const id = nextId.current++;
    setWaves((current) => [...current, { id, x, y, size }].slice(-MAX_WAVES));
  }

  return (
    <button
      type="button"
      className={\`relative isolate overflow-hidden rounded-xl bg-indigo-600 px-8 py-3 font-semibold text-white active:bg-indigo-700 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:ring-offset-2 focus-visible:outline-none \${className}\`}
      onPointerDown={(event) => {
        spread(event.currentTarget, event.clientX, event.clientY);
        onPointerDown?.(event);
      }}
      onClick={(event) => {
        // detail is 0 when Enter or Space pressed the button.
        if (event.detail === 0) spread(event.currentTarget);
        onClick?.(event);
      }}
      {...props}
    >
      <style>
        {
          "@keyframes ripple-spread { from { scale: 0; opacity: 0.45 } to { scale: 1; opacity: 0 } }"
        }
      </style>
      {children}
      {waves.map((wave) => (
        <span
          key={wave.id}
          aria-hidden="true"
          data-testid="ripple-wave"
          onAnimationEnd={() => setWaves((current) => current.filter(({ id }) => id !== wave.id))}
          style={{
            left: wave.x - wave.size / 2,
            top: wave.y - wave.size / 2,
            width: wave.size,
            height: wave.size,
          }}
          className="pointer-events-none absolute -z-10 animate-[ripple-spread_600ms_ease-out_both] rounded-full bg-white motion-reduce:hidden"
        />
      ))}
    </button>
  );
}
`;export{e as default};