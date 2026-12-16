var e=`export interface FreeShippingProgressProps {
  readonly total: number;
  readonly threshold: number;
  readonly format?: (value: number) => string;
  readonly labels?: {
    readonly left: (amount: string) => string;
    readonly done: string;
    readonly bar: string;
  };
}

const won = (value: number) => \`\${value.toLocaleString("ko-KR")}원\`;
const DEFAULT_LABELS = {
  left: (amount: string) => \`무료배송까지 \${amount} 남았어요\`,
  done: "무료배송이 적용됐어요",
  bar: "무료배송까지",
};

/**
 * Progress toward the free-shipping minimum: the amount still needed in words and a
 * bar for the same thing. Once reached, it says so plainly.
 */
export function FreeShippingProgress({
  total,
  threshold,
  format = won,
  labels = DEFAULT_LABELS,
}: FreeShippingProgressProps) {
  const done = total >= threshold;
  return (
    <div className="grid gap-1.5">
      <p
        aria-live="polite"
        aria-atomic="true"
        className={\`text-sm font-semibold tabular-nums \${done ? "text-emerald-700" : "text-slate-800"}\`}
      >
        {done ? labels.done : labels.left(format(threshold - total))}
      </p>
      <progress
        value={Math.min(total, threshold)}
        max={threshold}
        aria-label={labels.bar}
        className="h-2 w-full overflow-hidden rounded-full [&::-moz-progress-bar]:bg-emerald-500 [&::-webkit-progress-bar]:bg-slate-100 [&::-webkit-progress-value]:bg-emerald-500 motion-safe:[&::-webkit-progress-value]:transition-[width]"
      />
    </div>
  );
}
`;export{e as default};