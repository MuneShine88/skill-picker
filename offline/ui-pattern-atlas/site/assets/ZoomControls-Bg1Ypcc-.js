var e=`export interface ZoomControlsProps {
  readonly label: string;
  /** Scale, where 1 is the original size. */
  readonly value: number;
  readonly onChange: (value: number) => void;
  readonly min?: number;
  readonly max?: number;
  readonly step?: number;
  readonly zoomInLabel?: string;
  readonly zoomOutLabel?: string;
}

const buttonClass =
  "grid size-9 place-items-center rounded-lg text-lg text-slate-800 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none aria-disabled:text-slate-400 aria-disabled:hover:bg-transparent";

/**
 * Zoom out, current scale, zoom in. At an end the button stays focusable but does nothing, so
 * focus is not lost.
 */
export function ZoomControls({
  label,
  value,
  onChange,
  min = 1,
  max = 2,
  step = 0.5,
  zoomInLabel = "확대",
  zoomOutLabel = "축소",
}: ZoomControlsProps) {
  const atMin = value <= min;
  const atMax = value >= max;
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex items-center rounded-xl border border-slate-200 bg-white p-0.5"
    >
      <button
        type="button"
        aria-label={zoomOutLabel}
        aria-disabled={atMin}
        onClick={() => {
          if (!atMin) onChange(Math.max(min, value - step));
        }}
        className={buttonClass}
      >
        <span aria-hidden="true">−</span>
      </button>
      <span role="status" className="w-12 text-center text-sm text-slate-800 tabular-nums">
        {Math.round(value * 100)}%
      </span>
      <button
        type="button"
        aria-label={zoomInLabel}
        aria-disabled={atMax}
        onClick={() => {
          if (!atMax) onChange(Math.min(max, value + step));
        }}
        className={buttonClass}
      >
        <span aria-hidden="true">+</span>
      </button>
    </div>
  );
}
`;export{e as default};