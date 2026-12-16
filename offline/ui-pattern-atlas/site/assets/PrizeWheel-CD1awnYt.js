var e=`import { useEffect, useRef, useState } from "react";

const COLORS = ["#dbeafe", "#fef3c7", "#dcfce7", "#f1f5f9", "#fce7f3", "#ede9fe"];

export interface PrizeWheelProps {
  readonly label: string;
  readonly segments: readonly string[];
  /** Returns the winning segment, decided before the wheel moves (in a real service, by the server). */
  readonly pick: () => number;
  readonly onResult: (index: number) => void;
  readonly spinLabel: string;
  readonly disabled?: boolean;
  readonly durationMs?: number;
}

/**
 * A wheel of prizes that spins to a result chosen in advance and slows to a stop under the
 * pointer. The result is reported only once it stops, and with reduced motion it lands at once.
 */
export function PrizeWheel({
  label,
  segments,
  pick,
  onResult,
  spinLabel,
  disabled = false,
  durationMs = 3000,
}: PrizeWheelProps) {
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [duration, setDuration] = useState(durationMs);
  const pending = useRef<number | null>(null);
  const slice = 360 / segments.length;

  useEffect(() => {
    if (!spinning) return;
    const timer = setTimeout(() => {
      setSpinning(false);
      if (pending.current !== null) onResult(pending.current);
    }, duration);
    return () => clearTimeout(timer);
  }, [spinning, duration, onResult]);

  function spin() {
    const index = pick();
    const still = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    // Turn clockwise until the winning slice's middle sits under the pointer at the top.
    const target = 360 - (index * slice + slice / 2);
    const current = ((rotation % 360) + 360) % 360;
    const extra = (target - current + 360) % 360;
    pending.current = index;
    setDuration(still ? 0 : durationMs);
    setRotation(rotation + (still ? 0 : 360 * 4) + extra);
    setSpinning(true);
  }

  const gradient = segments
    .map(
      (_, index) =>
        \`\${COLORS[index % COLORS.length]} \${index * slice}deg \${(index + 1) * slice}deg\`,
    )
    .join(", ");

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative size-56">
        <span
          aria-hidden="true"
          className="absolute -top-1 left-1/2 z-10 size-0 -translate-x-1/2 border-x-8 border-t-[14px] border-x-transparent border-t-slate-900"
        />
        <div
          role="img"
          aria-label={\`\${label}: \${segments.join(", ")}\`}
          style={{
            background: \`conic-gradient(\${gradient})\`,
            transform: \`rotate(\${rotation}deg)\`,
            transition: \`transform \${duration}ms cubic-bezier(0.15, 0.85, 0.25, 1)\`,
          }}
          className="size-full rounded-full border-4 border-white shadow-md ring-1 ring-slate-200"
        >
          {segments.map((segment, index) => (
            <span
              key={segment}
              style={{ transform: \`rotate(\${index * slice + slice / 2}deg)\` }}
              className="absolute inset-0 flex justify-center pt-5 text-sm font-semibold text-slate-800"
              aria-hidden="true"
            >
              {segment}
            </span>
          ))}
        </div>
      </div>
      <button
        type="button"
        disabled={disabled || spinning}
        onClick={spin}
        className="h-10 rounded-full bg-slate-900 px-6 text-sm font-medium text-white hover:bg-slate-700 disabled:bg-slate-200 disabled:text-slate-500"
      >
        {spinLabel}
      </button>
    </div>
  );
}
`;export{e as default};