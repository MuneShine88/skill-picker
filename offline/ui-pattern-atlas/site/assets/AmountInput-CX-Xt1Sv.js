var e=`import { useId } from "react";

const GROUPED = new Intl.NumberFormat("ko-KR");

/** Reads an amount the way it is said: 150000 → "15만 원", 1234567 → "123만 4,567원". */
export function formatKoreanAmount(amount: number): string {
  const eok = Math.floor(amount / 100_000_000);
  const man = Math.floor((amount % 100_000_000) / 10_000);
  const rest = amount % 10_000;
  const parts = [
    eok > 0 ? \`\${GROUPED.format(eok)}억\` : "",
    man > 0 ? \`\${GROUPED.format(man)}만\` : "",
    rest > 0 ? GROUPED.format(rest) : "",
  ].filter(Boolean);
  if (parts.length === 0) return "0원";
  return rest > 0 ? \`\${parts.join(" ")}원\` : \`\${parts.join(" ")} 원\`;
}

export interface QuickAmount {
  readonly label: string;
  readonly add: number;
}

export interface AmountInputProps {
  readonly label: string;
  readonly value: number;
  readonly onChange: (value: number) => void;
  readonly balance: number;
  /** Buttons that add a fixed amount, e.g. { label: "+1만", add: 10000 }. */
  readonly quickAmounts: readonly QuickAmount[];
  readonly allLabel: string;
  readonly balanceLabel: (balance: string) => string;
  readonly overLabel: string;
  readonly unit?: string;
}

/**
 * Money amount entry: a large grouped number, the amount read in words below it so a missing
 * zero stands out, buttons that add common amounts, and a warning once it passes the balance.
 */
export function AmountInput({
  label,
  value,
  onChange,
  balance,
  quickAmounts,
  allLabel,
  balanceLabel,
  overLabel,
  unit = "원",
}: AmountInputProps) {
  const id = useId();
  const over = value > balance;

  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between">
        <label htmlFor={id} className="text-sm text-slate-500">
          {label}
        </label>
        <span className="text-xs text-slate-500">{balanceLabel(GROUPED.format(balance))}</span>
      </div>
      <div className="flex items-baseline gap-1 border-b-2 border-slate-200 pb-1 focus-within:border-blue-600">
        <input
          id={id}
          inputMode="numeric"
          value={value === 0 ? "" : GROUPED.format(value)}
          placeholder="0"
          aria-invalid={over || undefined}
          aria-describedby={\`\${id}-read\`}
          onChange={(event) => onChange(Number(event.target.value.replace(/\\D/g, "").slice(0, 12)))}
          className={\`w-full min-w-0 bg-transparent text-3xl font-semibold tabular-nums outline-none placeholder:text-slate-300 \${over ? "text-rose-600" : "text-slate-900"}\`}
        />
        <span className="text-xl font-medium text-slate-700">{unit}</span>
      </div>
      <div id={\`\${id}-read\`} className="min-h-10 text-sm">
        <p className="text-slate-500">{value > 0 ? formatKoreanAmount(value) : ""}</p>
        <p role="status" className="text-rose-700">
          {over ? overLabel : ""}
        </p>
      </div>
      <div className="grid grid-cols-4 gap-1.5">
        {quickAmounts.map((quick) => (
          <button
            key={quick.label}
            type="button"
            onClick={() => onChange(value + quick.add)}
            className="h-9 rounded-md bg-slate-100 text-sm text-slate-800 hover:bg-slate-200"
          >
            {quick.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => onChange(balance)}
          className="h-9 rounded-md bg-slate-100 text-sm text-slate-800 hover:bg-slate-200"
        >
          {allLabel}
        </button>
      </div>
    </div>
  );
}
`;export{e as default};