var e=`import { useId } from "react";

export interface RadioCardOption {
  readonly value: string;
  readonly title: string;
  /** The deciding detail, e.g. the price. */
  readonly description: string;
  /** Short note in the corner, e.g. "2개월 무료". */
  readonly badge?: string;
}

export interface RadioCardsProps {
  readonly legend: string;
  readonly options: readonly RadioCardOption[];
  readonly value: string;
  readonly onChange: (value: string) => void;
}

/**
 * A few choices laid out side by side as cards, one of which is picked. Each card is the label
 * of a native radio input, so arrow keys and forms work as in plain HTML; the input itself is
 * visually hidden and the whole card shows the checked and focus states.
 */
export function RadioCards({ legend, options, value, onChange }: RadioCardsProps) {
  const name = useId();
  return (
    <fieldset>
      <legend className="text-sm font-medium text-slate-800">{legend}</legend>
      <div
        className="mt-2 grid gap-2"
        style={{ gridTemplateColumns: \`repeat(\${options.length}, minmax(0, 1fr))\` }}
      >
        {options.map((option) => (
          <label
            key={option.value}
            className="relative flex cursor-pointer flex-col gap-1 rounded-xl border-2 border-slate-200 bg-white p-3 has-checked:border-blue-600 has-checked:bg-blue-50 has-focus-visible:ring-2 has-focus-visible:ring-blue-600/40"
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={value === option.value}
              onChange={() => onChange(option.value)}
              className="peer sr-only"
            />
            <span
              aria-hidden="true"
              className="absolute top-2.5 right-2.5 grid size-4 place-items-center rounded-full border border-slate-300 bg-white peer-checked:border-blue-600 peer-checked:bg-blue-600"
            >
              <span className="size-1.5 rounded-full bg-white" />
            </span>
            <span className="text-sm font-semibold text-slate-900">{option.title}</span>
            <span className="text-sm text-slate-700">{option.description}</span>
            {option.badge ? (
              <span className="mt-1 w-fit rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800">
                {option.badge}
              </span>
            ) : null}
          </label>
        ))}
      </div>
    </fieldset>
  );
}
`;export{e as default};