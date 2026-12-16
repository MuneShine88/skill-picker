var e=`import { useId } from "react";

export interface MeterProps {
  readonly label: string;
  readonly value: number;
  readonly max: number;
  /** What the number means in words, e.g. "20GB 중 14GB 사용". Read out and shown beside the label. */
  readonly valueText: string;
  /** Share of \`max\` from which the bar turns amber. */
  readonly warnAt?: number;
  /** Share of \`max\` from which the bar turns red. */
  readonly dangerAt?: number;
}

/**
 * How much of a fixed range is used, such as storage or a monthly quota. Unlike a progress bar
 * it does not move toward done; the colour changes as the value nears the limit. Exposed as
 * role="meter" with the value spelled out in aria-valuetext.
 */
export function Meter({ label, value, max, valueText, warnAt = 0.75, dangerAt = 0.9 }: MeterProps) {
  const labelId = useId();
  const ratio = Math.min(Math.max(value / max, 0), 1);
  const tone = ratio >= dangerAt ? "bg-rose-600" : ratio >= warnAt ? "bg-amber-500" : "bg-blue-600";

  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span id={labelId} className="font-medium text-slate-800">
          {label}
        </span>
        <span className="text-slate-500">{valueText}</span>
      </div>
      <div
        role="meter"
        aria-labelledby={labelId}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={value}
        aria-valuetext={valueText}
        className="h-2 overflow-hidden rounded-full bg-slate-200"
      >
        <div
          className={\`h-full rounded-full transition-all duration-300 \${tone}\`}
          style={{ width: \`\${ratio * 100}%\` }}
        />
      </div>
    </div>
  );
}
`;export{e as default};