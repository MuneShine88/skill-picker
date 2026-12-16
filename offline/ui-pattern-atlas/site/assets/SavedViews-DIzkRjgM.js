var e=`import { useState } from "react";

interface View {
  readonly name: string;
  readonly filters: string[];
}
interface Props {
  readonly storageKey: string;
  readonly filters: readonly string[];
  readonly onApply: (filters: readonly string[]) => void;
  readonly nameLabel: string;
  readonly saveLabel: string;
  readonly listLabel: string;
  readonly storageWarning: string;
}

function readViews(storageKey: string): View[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(storageKey) ?? "[]");
    if (!Array.isArray(data)) return [];
    return data.filter(
      (item): item is View =>
        item &&
        typeof item.name === "string" &&
        Array.isArray(item.filters) &&
        item.filters.every((key: unknown) => typeof key === "string"),
    );
  } catch {
    return [];
  }
}

function ViewList({
  storageKey,
  filters,
  onApply,
  nameLabel,
  saveLabel,
  listLabel,
  storageWarning,
}: Props) {
  const [views, setViews] = useState(() => readViews(storageKey));
  const [name, setName] = useState("");
  const [warning, setWarning] = useState(false);
  const title = name.trim();
  const canSave = Boolean(title) && !views.some((view) => view.name === title);
  function save() {
    if (!canSave) return;
    const next = [...views, { name: title, filters: [...filters] }];
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setWarning(false);
    } catch {
      setWarning(true);
    }
    setViews(next);
    setName("");
  }
  return (
    <div className="space-y-2 text-sm text-slate-800">
      <form
        className="flex items-end gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          save();
        }}
      >
        <label className="flex min-w-0 flex-1 flex-col gap-1 text-xs">
          {nameLabel}
          <input
            className="min-w-0 rounded-md border border-slate-300 p-1.5 text-sm"
            value={name}
            maxLength={40}
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <button
          type="submit"
          disabled={!canSave}
          className="rounded-md bg-indigo-700 px-3 py-1.5 text-white disabled:bg-slate-500"
        >
          {saveLabel}
        </button>
      </form>
      {views.length > 0 && (
        <div
          role="group"
          aria-label={listLabel}
          className="flex max-h-16 flex-wrap gap-1 overflow-auto"
        >
          {views.map((view) => (
            <button
              type="button"
              key={view.name}
              onClick={() => onApply(view.filters)}
              className="max-w-full truncate rounded-full border border-indigo-200 bg-indigo-50 px-2 py-1 text-xs text-indigo-800"
            >
              {view.name}
            </button>
          ))}
        </div>
      )}
      {warning && (
        <p role="status" className="text-xs text-amber-800">
          {storageWarning}
        </p>
      )}
    </div>
  );
}

export function SavedViews(props: Props) {
  return <ViewList key={props.storageKey} {...props} />;
}
`;export{e as default};