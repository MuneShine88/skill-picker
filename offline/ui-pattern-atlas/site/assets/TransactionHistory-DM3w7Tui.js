var e=`import { useState } from "react";

export interface Transaction {
  readonly id: string;
  /** Group heading, e.g. "12월 3일". Transactions arrive newest first. */
  readonly date: string;
  readonly title: string;
  /** Positive for money in, negative for money out. */
  readonly amount: number;
}

export type TransactionFilter = "all" | "in" | "out";

export interface TransactionHistoryProps {
  readonly transactions: readonly Transaction[];
  readonly filterLabels: Readonly<Record<TransactionFilter, string>>;
  readonly emptyLabel: string;
  readonly unit?: string;
}

const GROUPED = new Intl.NumberFormat("ko-KR");
const FILTERS: readonly TransactionFilter[] = ["all", "in", "out"];

/**
 * Account history grouped under date headings, with money in and money out told apart by sign
 * and colour, and a filter that keeps only one direction.
 */
export function TransactionHistory({
  transactions,
  filterLabels,
  emptyLabel,
  unit = "원",
}: TransactionHistoryProps) {
  const [filter, setFilter] = useState<TransactionFilter>("all");
  const shown = transactions.filter(
    (item) => filter === "all" || (filter === "in" ? item.amount > 0 : item.amount < 0),
  );
  const dates = [...new Set(shown.map((item) => item.date))];

  return (
    <div className="space-y-3">
      <div className="flex gap-1.5">
        {FILTERS.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={filter === option}
            onClick={() => setFilter(option)}
            className="h-8 rounded-full border border-slate-300 px-3 text-sm text-slate-700 aria-pressed:border-slate-900 aria-pressed:bg-slate-900 aria-pressed:text-white"
          >
            {filterLabels[option]}
          </button>
        ))}
      </div>
      {dates.length === 0 ? (
        <p className="py-6 text-center text-sm text-slate-500">{emptyLabel}</p>
      ) : null}
      {dates.map((date) => (
        <section key={date}>
          <h3 className="text-xs font-medium text-slate-500">{date}</h3>
          <ul className="mt-1">
            {shown
              .filter((item) => item.date === date)
              .map((item) => (
                <li
                  key={item.id}
                  className="flex items-baseline justify-between gap-3 py-1.5 text-sm"
                >
                  <span className="text-slate-900">{item.title}</span>
                  <span
                    className={\`font-medium tabular-nums \${item.amount > 0 ? "text-blue-600" : "text-slate-900"}\`}
                  >
                    {item.amount > 0 ? "+" : "-"}
                    {GROUPED.format(Math.abs(item.amount))}
                    {unit}
                  </span>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
`;export{e as default};