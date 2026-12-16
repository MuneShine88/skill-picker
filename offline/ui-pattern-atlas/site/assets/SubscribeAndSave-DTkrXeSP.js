var e=`import { useId, useState } from "react";

export interface SubscribeAndSaveLabels {
  readonly once: string;
  readonly subscribe: string;
  /** e.g. (rate) => \`\${rate}% 할인\`. */
  readonly discount: (rate: number) => string;
  readonly every: string;
  /** Name of an interval option, e.g. (weeks) => \`\${weeks}주\`. */
  readonly weeks: (weeks: number) => string;
  readonly schedule: (dates: readonly string[]) => string;
  /** Cost over four weeks, e.g. (total) => \`4주에 \${total}\`. */
  readonly perFourWeeks: (total: string) => string;
  readonly terms: string;
  readonly buyOnce: (price: string) => string;
  readonly start: (price: string) => string;
  readonly dateText: (date: { month: number; day: number; weekday: number }) => string;
}

export interface SubscribeAndSaveProps {
  readonly price: number;
  /** Percent off each subscription delivery. */
  readonly discountRate: number;
  readonly intervals: readonly number[];
  readonly initialWeeks: number;
  /** Starts on the one-time purchase unless set; never pre-select a subscription silently. */
  readonly initialSubscribed?: boolean;
  /** "YYYY-MM-DD" of the first delivery. */
  readonly firstDelivery: string;
  readonly labels: SubscribeAndSaveLabels;
  readonly format?: (value: number) => string;
  readonly onConfirm?: (choice: { weeks: number | null }) => void;
}

/** First \`count\` delivery dates, \`weeks\` apart. */
export function deliveryDates(first: string, weeks: number, count = 3) {
  const [year = 0, month = 1, day = 1] = first.split("-").map(Number);
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(Date.UTC(year, month - 1, day + index * weeks * 7));
    return { month: date.getUTCMonth() + 1, day: date.getUTCDate(), weekday: date.getUTCDay() };
  });
}

/**
 * One-time purchase or subscription side by side, with the saving written next to each
 * price. Choosing a delivery interval updates the next delivery dates and the cost over four
 * weeks at once, and the skip and cancel terms sit above the button, not after it.
 */
export function SubscribeAndSave({
  price,
  discountRate,
  intervals,
  initialWeeks,
  initialSubscribed = false,
  firstDelivery,
  labels,
  format = (value) => \`\${value.toLocaleString("ko-KR")}원\`,
  onConfirm,
}: SubscribeAndSaveProps) {
  const id = useId();
  const [subscribed, setSubscribed] = useState(initialSubscribed);
  const [weeks, setWeeks] = useState(initialWeeks);
  const subscriptionPrice = Math.round((price * (100 - discountRate)) / 100 / 100) * 100;
  const dates = deliveryDates(firstDelivery, weeks).map(labels.dateText);
  const card =
    "flex cursor-pointer items-center justify-between gap-2 rounded-lg border border-slate-300 px-3 py-1.5 has-checked:border-slate-900 has-checked:ring-1 has-checked:ring-slate-900 has-focus-visible:ring-2 has-focus-visible:ring-blue-600";

  return (
    <div className="space-y-2 text-sm">
      <label className={card}>
        <input
          type="radio"
          name={\`\${id}-mode\`}
          checked={!subscribed}
          onChange={() => setSubscribed(false)}
          className="sr-only"
        />
        <span className="font-medium text-slate-900">{labels.once}</span>
        <span className="text-slate-700 tabular-nums">{format(price)}</span>
      </label>
      <label className={card}>
        <input
          type="radio"
          name={\`\${id}-mode\`}
          checked={subscribed}
          onChange={() => setSubscribed(true)}
          className="sr-only"
        />
        <span className="font-medium text-slate-900">{labels.subscribe}</span>
        <span className="text-right tabular-nums">
          <span className="font-semibold text-slate-900">{format(subscriptionPrice)}</span>{" "}
          <span className="text-xs text-rose-600">{labels.discount(discountRate)}</span>
        </span>
      </label>

      {subscribed ? (
        <fieldset className="space-y-1.5 rounded-lg bg-slate-50 p-2">
          <legend className="sr-only">{labels.every}</legend>
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="text-xs text-slate-500">
              {labels.every}
            </span>
            <div className="flex gap-1">
              {intervals.map((option) => (
                <label
                  key={option}
                  className="cursor-pointer rounded-full border border-slate-300 bg-white px-2.5 py-0.5 text-xs has-checked:border-slate-900 has-checked:bg-slate-900 has-checked:text-white has-focus-visible:ring-2 has-focus-visible:ring-blue-600"
                >
                  <input
                    type="radio"
                    name={\`\${id}-weeks\`}
                    checked={option === weeks}
                    onChange={() => setWeeks(option)}
                    className="sr-only"
                  />
                  {labels.weeks(option)}
                </label>
              ))}
            </div>
            <span className="ml-auto text-xs text-slate-500 tabular-nums">
              {labels.perFourWeeks(format((subscriptionPrice * 4) / weeks))}
            </span>
          </div>
          <p role="status" className="text-xs text-slate-700">
            {labels.schedule(dates)}
          </p>
          <p className="text-xs text-slate-500">{labels.terms}</p>
        </fieldset>
      ) : null}

      <button
        type="button"
        onClick={() => onConfirm?.({ weeks: subscribed ? weeks : null })}
        className="w-full rounded-lg bg-slate-900 py-2.5 font-semibold text-white hover:bg-slate-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none"
      >
        {subscribed ? labels.start(format(subscriptionPrice)) : labels.buyOnce(format(price))}
      </button>
    </div>
  );
}
`;export{e as default};