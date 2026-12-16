var e=`import { useId, useState } from "react";

export interface BankAccount {
  readonly bank: string;
  readonly number: string;
  readonly holder: string;
}

export interface RecipientAccountLabels {
  readonly number: string;
  readonly bank: string;
  readonly holder: (name: string) => string;
  readonly notFound: string;
  readonly recent: string;
  readonly next: string;
}

export interface RecipientAccountProps {
  readonly banks: readonly string[];
  readonly recent: readonly BankAccount[];
  /** Looks up the account holder; null when no such account exists. */
  readonly lookup: (bank: string, number: string) => string | null;
  readonly onSelect: (account: BankAccount) => void;
  readonly labels: RecipientAccountLabels;
  readonly minDigits?: number;
}

/**
 * Pick where money goes: type the account number and bank, or tap a recent account. The holder's
 * name is shown before continuing, so a wrong digit is caught by a name that looks wrong.
 */
export function RecipientAccount({
  banks,
  recent,
  lookup,
  onSelect,
  labels,
  minDigits = 10,
}: RecipientAccountProps) {
  const id = useId();
  const [number, setNumber] = useState("");
  const [bank, setBank] = useState("");
  const ready = bank !== "" && number.length >= minDigits;
  const holder = ready ? lookup(bank, number) : null;

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor={\`\${id}-number\`} className="text-sm font-medium text-slate-800">
          {labels.number}
        </label>
        <input
          id={\`\${id}-number\`}
          inputMode="numeric"
          value={number}
          onChange={(event) => setNumber(event.target.value.replace(/\\D/g, "").slice(0, 14))}
          className="mt-2 h-10 w-full rounded-md border border-slate-300 px-3 text-sm tabular-nums outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20"
        />
      </div>
      <fieldset>
        <legend className="text-sm font-medium text-slate-800">{labels.bank}</legend>
        <div className="mt-2 grid grid-cols-3 gap-1.5">
          {banks.map((name) => (
            <label
              key={name}
              className="cursor-pointer rounded-md border border-slate-300 py-2 text-center text-sm whitespace-nowrap text-slate-700 has-checked:border-blue-600 has-checked:bg-blue-50 has-checked:font-medium has-checked:text-blue-700 has-focus-visible:outline-2 has-focus-visible:outline-blue-600"
            >
              <input
                type="radio"
                name={\`\${id}-bank\`}
                value={name}
                checked={bank === name}
                onChange={() => setBank(name)}
                className="sr-only"
              />
              {name}
            </label>
          ))}
        </div>
      </fieldset>
      <p
        role="status"
        className={\`min-h-10 rounded-md px-3 py-2.5 text-sm \${
          !ready
            ? ""
            : holder
              ? "bg-slate-100 font-medium text-slate-900"
              : "bg-rose-50 text-rose-700"
        }\`}
      >
        {!ready ? "" : holder ? labels.holder(holder) : labels.notFound}
      </p>
      <button
        type="button"
        disabled={!holder}
        onClick={() => holder && onSelect({ bank, number, holder })}
        className="h-10 w-full rounded-md bg-blue-600 text-sm font-medium text-white hover:bg-blue-700 disabled:bg-slate-200 disabled:text-slate-400"
      >
        {labels.next}
      </button>
      {recent.length > 0 ? (
        <section aria-labelledby={\`\${id}-recent\`}>
          <h3 id={\`\${id}-recent\`} className="text-xs font-medium text-slate-500">
            {labels.recent}
          </h3>
          <ul className="mt-1 divide-y divide-slate-100">
            {recent.map((account) => (
              <li key={\`\${account.bank}-\${account.number}\`}>
                <button
                  type="button"
                  onClick={() => {
                    setBank(account.bank);
                    setNumber(account.number);
                  }}
                  className="flex w-full items-baseline justify-between gap-3 py-2 text-left text-sm hover:bg-slate-50"
                >
                  <span className="font-medium text-slate-900">{account.holder}</span>
                  <span className="text-xs text-slate-500 tabular-nums">
                    {account.bank} {account.number}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
`;export{e as default};