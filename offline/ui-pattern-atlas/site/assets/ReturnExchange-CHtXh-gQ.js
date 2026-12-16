var e=`import { useId, useState } from "react";

export interface ReturnItem {
  readonly id: string;
  readonly name: string;
  /** Chosen option shown under the name, e.g. "270". */
  readonly option?: string;
  readonly price: number;
  /** Options to exchange into; without them an exchange sends the same option again. */
  readonly options?: readonly string[];
}

export interface ReturnReason {
  readonly id: string;
  readonly label: string;
  /** Who pays the shipping for this reason. */
  readonly payer: "customer" | "seller";
}

export type ReturnMode = "exchange" | "return";

export interface ReturnSummary {
  readonly mode: ReturnMode;
  readonly count: number;
  readonly reason: ReturnReason | null;
  /** Shipping fee for this request; 0 when the seller pays. */
  readonly fee: number;
  /** Refund after the fee, for returns. */
  readonly refund: number;
}

export interface ReturnExchangeLabels {
  readonly items: string;
  readonly mode: string;
  readonly exchange: string;
  readonly return: string;
  readonly reason: string;
  readonly choose: string;
  /** Name of an item's new-option select, e.g. (item) => \`\${item} 교환할 사이즈\`. */
  readonly newOption: (itemName: string) => string;
  readonly summary: (summary: ReturnSummary) => string;
  readonly submit: (summary: ReturnSummary) => string;
}

export interface ReturnExchangeProps {
  readonly items: readonly ReturnItem[];
  readonly reasons: readonly ReturnReason[];
  /** Round-trip fee for an exchange and one-way fee for a return. */
  readonly fees: { readonly exchange: number; readonly return: number };
  readonly labels: ReturnExchangeLabels;
  readonly format?: (value: number) => string;
  readonly onSubmit?: (request: {
    mode: ReturnMode;
    items: readonly { id: string; option?: string }[];
    reason: string;
  }) => void;
}

/**
 * Return or exchange request for part of an order. Only the ticked items are included; the
 * reason decides who pays shipping, and the fee and refund are spelled out before the request
 * is sent. Exchanges ask for the new option of each item that has one.
 */
export function ReturnExchange({
  items,
  reasons,
  fees,
  labels,
  format = (value) => \`\${value.toLocaleString("ko-KR")}원\`,
  onSubmit,
}: ReturnExchangeProps) {
  const id = useId();
  const [picked, setPicked] = useState<readonly string[]>([]);
  const [mode, setMode] = useState<ReturnMode>("exchange");
  const [reasonId, setReasonId] = useState("");
  const [options, setOptions] = useState<Record<string, string>>({});
  const reason = reasons.find((candidate) => candidate.id === reasonId) ?? null;
  const chosen = items.filter((item) => picked.includes(item.id));
  const fee = reason?.payer === "customer" ? fees[mode] : 0;
  const total = chosen.reduce((sum, item) => sum + item.price, 0);
  const summary: ReturnSummary = {
    mode,
    count: chosen.length,
    reason,
    fee,
    refund: Math.max(total - fee, 0),
  };
  const missingOption =
    mode === "exchange" && chosen.some((item) => item.options && !options[item.id]);
  const ready = chosen.length > 0 && reason !== null && !missingOption;

  function toggle(itemId: string) {
    setPicked((current) =>
      current.includes(itemId)
        ? current.filter((idValue) => idValue !== itemId)
        : [...current, itemId],
    );
  }

  return (
    <div className="space-y-2.5 text-sm">
      <fieldset>
        <legend className="sr-only">{labels.items}</legend>
        <ul className="divide-y divide-slate-100 rounded-lg border border-slate-200">
          {items.map((item) => {
            const checked = picked.includes(item.id);
            return (
              <li key={item.id} className="flex items-center gap-2 px-2.5 py-1.5">
                <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-2">
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => toggle(item.id)}
                    className="size-4 accent-slate-900"
                  />
                  <span className="min-w-0 truncate text-slate-900">
                    {item.name}
                    {item.option ? (
                      <span className="text-xs text-slate-500"> · {item.option}</span>
                    ) : null}
                  </span>
                </label>
                {checked && mode === "exchange" && item.options ? (
                  <select
                    aria-label={labels.newOption(item.name)}
                    value={options[item.id] ?? ""}
                    onChange={(event) => setOptions({ ...options, [item.id]: event.target.value })}
                    className="rounded-md border border-slate-300 px-1 py-0.5 text-xs focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
                  >
                    <option value="">{labels.choose}</option>
                    {item.options
                      .filter((option) => option !== item.option)
                      .map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                  </select>
                ) : (
                  <span className="shrink-0 text-xs text-slate-500 tabular-nums">
                    {format(item.price)}
                  </span>
                )}
              </li>
            );
          })}
        </ul>
      </fieldset>

      <div className="flex gap-2">
        <div
          role="radiogroup"
          aria-label={labels.mode}
          className="flex shrink-0 rounded-lg bg-slate-100 p-0.5 text-xs"
        >
          {(["exchange", "return"] as const).map((option) => (
            <label
              key={option}
              className="cursor-pointer rounded-md px-2.5 py-1 text-slate-600 has-checked:bg-white has-checked:font-semibold has-checked:text-slate-900 has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600"
            >
              <input
                type="radio"
                name={\`\${id}-mode\`}
                checked={mode === option}
                onChange={() => setMode(option)}
                className="sr-only"
              />
              {labels[option]}
            </label>
          ))}
        </div>
        <select
          aria-label={labels.reason}
          value={reasonId}
          onChange={(event) => setReasonId(event.target.value)}
          className="min-w-0 flex-1 rounded-lg border border-slate-300 px-2 text-xs focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
        >
          <option value="">{labels.reason}</option>
          {reasons.map((option) => (
            <option key={option.id} value={option.id}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <p
        role="status"
        className="min-h-8 rounded-lg bg-slate-50 px-2.5 py-1.5 text-xs text-slate-700"
      >
        {labels.summary(summary)}
      </p>

      <button
        type="button"
        disabled={!ready}
        onClick={() =>
          reason &&
          onSubmit?.({
            mode,
            reason: reason.id,
            items: chosen.map((item) => ({ id: item.id, option: options[item.id] })),
          })
        }
        className="w-full rounded-lg bg-slate-900 py-2 font-semibold text-white hover:bg-slate-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none disabled:bg-slate-200 disabled:text-slate-500"
      >
        {labels.submit(summary)}
      </button>
    </div>
  );
}
`;export{e as default};