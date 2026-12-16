var e=`import { useId } from "react";

export interface PauseOption {
  readonly id: string;
  readonly label: string;
  /** When billing starts again, e.g. "2월 10일에 다시 시작". */
  readonly resume: string;
}

export interface PauseSubscriptionLabels {
  readonly legend: string;
  /** What stays the same while paused, shown under the options. */
  readonly note: string;
  readonly confirm: (label: string) => string;
}

export interface PauseSubscriptionProps {
  readonly options: readonly PauseOption[];
  readonly selected: string;
  readonly onSelect: (id: string) => void;
  readonly onConfirm: (option: PauseOption) => void;
  readonly labels: PauseSubscriptionLabels;
}

/**
 * A pause offered next to cancelling: a few fixed lengths, each with the day billing comes
 * back, so the subscriber knows the exact date before choosing.
 */
export function PauseSubscription({
  options,
  selected,
  onSelect,
  onConfirm,
  labels,
}: PauseSubscriptionProps) {
  const name = useId();
  const chosen = options.find((option) => option.id === selected) ?? options[0];

  return (
    <div className="space-y-3">
      <fieldset className="space-y-2">
        <legend className="mb-2 text-sm font-semibold text-slate-900">{labels.legend}</legend>
        {options.map((option) => (
          <label
            key={option.id}
            className="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 px-3 py-2 has-checked:border-slate-900 has-checked:bg-slate-50"
          >
            <input
              type="radio"
              name={name}
              value={option.id}
              checked={option.id === selected}
              onChange={() => onSelect(option.id)}
              className="accent-slate-900"
            />
            <span className="flex-1 text-sm font-medium text-slate-900">{option.label}</span>
            <span className="text-xs text-slate-500">{option.resume}</span>
          </label>
        ))}
      </fieldset>
      <p className="text-xs text-slate-500">{labels.note}</p>
      {chosen ? (
        <button
          type="button"
          onClick={() => onConfirm(chosen)}
          className="w-full rounded-lg bg-slate-900 py-2 text-sm font-medium text-white hover:bg-slate-700"
        >
          {labels.confirm(chosen.label)}
        </button>
      ) : null}
    </div>
  );
}
`;export{e as default};