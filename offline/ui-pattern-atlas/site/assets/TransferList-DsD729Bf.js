var e=`import { useState } from "react";

export interface TransferItem {
  readonly id: string;
  readonly label: string;
}

export interface TransferListProps {
  readonly items: readonly TransferItem[];
  /** Ids currently in the right-hand list. */
  readonly chosen: readonly string[];
  readonly onChange: (chosen: readonly string[]) => void;
  readonly availableLabel: string;
  readonly chosenLabel: string;
  readonly addLabel: string;
  readonly removeLabel: string;
}

function Side({
  legend,
  items,
  checked,
  onToggle,
}: {
  readonly legend: string;
  readonly items: readonly TransferItem[];
  readonly checked: ReadonlySet<string>;
  readonly onToggle: (id: string) => void;
}) {
  return (
    <fieldset className="min-w-0 flex-1 rounded-xl border border-slate-200 bg-white p-2">
      <legend className="px-1 text-xs font-medium text-slate-600">
        {legend} {items.length}
      </legend>
      <ul className="h-36 space-y-0.5 overflow-y-auto">
        {items.map((item) => (
          <li key={item.id}>
            <label className="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-sm text-slate-800 hover:bg-slate-50">
              <input
                type="checkbox"
                checked={checked.has(item.id)}
                onChange={() => onToggle(item.id)}
                className="size-4 accent-blue-600"
              />
              {item.label}
            </label>
          </li>
        ))}
      </ul>
    </fieldset>
  );
}

/**
 * Two lists side by side: everything on the left, what is chosen on the right. People tick
 * items and move them across with the buttons in between, so a long pick stays visible as a
 * list rather than a row of chips.
 */
export function TransferList({
  items,
  chosen,
  onChange,
  availableLabel,
  chosenLabel,
  addLabel,
  removeLabel,
}: TransferListProps) {
  const [checked, setChecked] = useState<ReadonlySet<string>>(new Set());
  const available = items.filter((item) => !chosen.includes(item.id));
  const picked = items.filter((item) => chosen.includes(item.id));
  const toAdd = available.filter((item) => checked.has(item.id));
  const toRemove = picked.filter((item) => checked.has(item.id));

  function toggle(id: string) {
    setChecked((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function move(moving: readonly TransferItem[], into: "chosen" | "available") {
    const ids = moving.map((item) => item.id);
    onChange(into === "chosen" ? [...chosen, ...ids] : chosen.filter((id) => !ids.includes(id)));
    setChecked((current) => new Set([...current].filter((id) => !ids.includes(id))));
  }

  return (
    <div className="flex items-center gap-2">
      <Side legend={availableLabel} items={available} checked={checked} onToggle={toggle} />
      <div className="flex flex-col gap-2">
        <button
          type="button"
          aria-label={addLabel}
          disabled={toAdd.length === 0}
          onClick={() => move(toAdd, "chosen")}
          className="grid size-8 place-items-center rounded-md border border-slate-300 bg-white text-slate-700 disabled:opacity-40"
        >
          ›
        </button>
        <button
          type="button"
          aria-label={removeLabel}
          disabled={toRemove.length === 0}
          onClick={() => move(toRemove, "available")}
          className="grid size-8 place-items-center rounded-md border border-slate-300 bg-white text-slate-700 disabled:opacity-40"
        >
          ‹
        </button>
      </div>
      <Side legend={chosenLabel} items={picked} checked={checked} onToggle={toggle} />
    </div>
  );
}
`;export{e as default};