var e=`export interface GuestType {
  readonly id: string;
  readonly label: string;
  readonly hint: string;
  readonly min: number;
}

export interface GuestSelectorLabels {
  readonly decrease: (label: string) => string;
  readonly increase: (label: string) => string;
  /** Shown once the total reaches \`maxTotal\`. */
  readonly limit: string;
}

export interface GuestSelectorProps {
  readonly types: readonly GuestType[];
  readonly value: Readonly<Record<string, number>>;
  readonly onChange: (value: Record<string, number>) => void;
  readonly maxTotal: number;
  readonly labels: GuestSelectorLabels;
}

/** "성인 2, 어린이 1": the non-zero counts in order, for the trigger button. */
export function summarizeGuests(
  types: readonly GuestType[],
  value: Readonly<Record<string, number>>,
): string {
  return types
    .filter((type) => (value[type.id] ?? 0) > 0)
    .map((type) => \`\${type.label} \${value[type.id]}\`)
    .join(", ");
}

/**
 * Counts of guests by age group, each with minus and plus buttons. Adults never drop below one,
 * and every plus stops once the party reaches the room's limit, with the reason shown.
 */
export function GuestSelector({ types, value, onChange, maxTotal, labels }: GuestSelectorProps) {
  const total = types.reduce((sum, type) => sum + (value[type.id] ?? 0), 0);
  const full = total >= maxTotal;
  const button =
    "grid size-8 place-items-center rounded-full border border-slate-300 text-slate-700 hover:border-slate-900 disabled:cursor-not-allowed disabled:opacity-30";

  return (
    <div className="space-y-1">
      <ul className="divide-y divide-slate-100">
        {types.map((type) => {
          const count = value[type.id] ?? 0;
          return (
            <li key={type.id} className="flex items-center justify-between gap-4 py-3">
              <div>
                <p className="text-sm font-medium text-slate-900">{type.label}</p>
                <p className="text-xs text-slate-500">{type.hint}</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label={labels.decrease(type.label)}
                  disabled={count <= type.min}
                  onClick={() => onChange({ ...value, [type.id]: count - 1 })}
                  className={button}
                >
                  −
                </button>
                <span className="w-4 text-center text-sm tabular-nums" aria-live="polite">
                  {count}
                </span>
                <button
                  type="button"
                  aria-label={labels.increase(type.label)}
                  disabled={full}
                  onClick={() => onChange({ ...value, [type.id]: count + 1 })}
                  className={button}
                >
                  +
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      <p role="status" className="min-h-4 text-xs text-slate-500">
        {full ? labels.limit : ""}
      </p>
    </div>
  );
}
`;export{e as default};