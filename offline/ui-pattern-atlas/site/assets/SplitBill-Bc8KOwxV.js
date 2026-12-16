var e=`import { useId, useState } from "react";

export interface SplitBillLabels {
  readonly people: string;
  readonly balanced: string;
  /** Text while money is left to assign, e.g. (won) => \`남은 금액 \${won}\`. */
  readonly remaining: (amount: string) => string;
  /** Text when the shares add up to more than the bill, e.g. (won) => \`\${won} 초과\`. */
  readonly over: (amount: string) => string;
  readonly resplit: string;
  readonly request: string;
  readonly edited: string;
}

export interface SplitBillProps {
  readonly total: number;
  readonly people: readonly string[];
  readonly labels: SplitBillLabels;
  readonly onRequest?: (shares: readonly number[]) => void;
}

const won = (amount: number) => \`\${amount.toLocaleString("ko-KR")}원\`;

/** Splits \`amount\` into \`count\` whole-won shares that add up exactly; leftovers go first. */
export function splitEvenly(amount: number, count: number) {
  const base = Math.floor(amount / count);
  const leftover = amount - base * count;
  return Array.from({ length: count }, (_, index) => base + (index < leftover ? 1 : 0));
}

/**
 * Bill splitter that always adds up. It starts with an even split whose shares sum exactly to
 * the bill (one won goes to the first people, not lost to rounding). Editing a share marks it
 * as fixed and shows what is left or over right away; one press re-splits the rest among the
 * people not edited, and the request button waits until the shares balance.
 */
export function SplitBill({ total, people, labels, onRequest }: SplitBillProps) {
  const id = useId();
  const [shares, setShares] = useState(() => splitEvenly(total, people.length));
  const [edited, setEdited] = useState<readonly number[]>([]);
  const difference = total - shares.reduce((sum, share) => sum + share, 0);
  const free = people.map((_, index) => index).filter((index) => !edited.includes(index));

  function edit(index: number, text: string) {
    const amount = Number(text.replace(/[^0-9]/g, "")) || 0;
    setShares((current) => current.map((share, position) => (position === index ? amount : share)));
    setEdited((current) => (current.includes(index) ? current : [...current, index]));
  }

  function resplit() {
    const fixed = edited.reduce((sum, index) => sum + shares[index]!, 0);
    const split = splitEvenly(Math.max(0, total - fixed), free.length);
    setShares((current) =>
      current.map((share, index) => (free.includes(index) ? split[free.indexOf(index)]! : share)),
    );
  }

  const balanceText =
    difference === 0
      ? labels.balanced
      : difference > 0
        ? labels.remaining(won(difference))
        : labels.over(won(-difference));

  return (
    <div className="space-y-3 text-sm">
      <ul aria-label={labels.people} className="space-y-1.5">
        {people.map((person, index) => (
          <li key={person} className="flex items-center gap-2">
            <label htmlFor={\`\${id}-\${index}\`} className="w-12 shrink-0 text-slate-700">
              {person}
            </label>
            <span className="relative flex-1">
              <input
                id={\`\${id}-\${index}\`}
                inputMode="numeric"
                value={shares[index]!.toLocaleString("ko-KR")}
                onChange={(event) => edit(index, event.target.value)}
                className="w-full rounded-md border border-slate-300 py-1.5 pr-7 pl-2 text-right text-slate-900 tabular-nums focus-visible:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-600/30 focus-visible:outline-none"
              />
              <span
                aria-hidden="true"
                className="absolute top-1/2 right-2 -translate-y-1/2 text-slate-400"
              >
                원
              </span>
            </span>
            <span className="w-8 shrink-0 text-[11px] text-slate-500">
              {edited.includes(index) ? labels.edited : ""}
            </span>
          </li>
        ))}
      </ul>

      <div className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2">
        <p
          role="status"
          className={difference === 0 ? "text-emerald-700" : "font-medium text-rose-700"}
        >
          {difference === 0 ? (
            <span aria-hidden="true">✓ </span>
          ) : (
            <span aria-hidden="true">! </span>
          )}
          {balanceText}
        </p>
        <button
          type="button"
          disabled={difference === 0 || edited.length === 0 || free.length === 0}
          onClick={resplit}
          className="shrink-0 rounded-md border border-slate-300 bg-white px-2 py-1 text-xs text-slate-700 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:hidden"
        >
          {labels.resplit}
        </button>
      </div>

      <button
        type="button"
        disabled={difference !== 0}
        onClick={() => onRequest?.(shares)}
        className="w-full rounded-lg bg-slate-900 py-2.5 font-semibold text-white hover:bg-slate-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none disabled:bg-slate-200 disabled:text-slate-500"
      >
        {labels.request}
      </button>
    </div>
  );
}
`;export{e as default};