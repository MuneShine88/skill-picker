var e=`import { useEffect, useRef, useState } from "react";

export interface RepeatableField {
  readonly key: string;
  readonly label: string;
  readonly type?: "text" | "number";
  readonly placeholder?: string;
  /** Tailwind width of the input, e.g. "w-16". Text fields fill the rest of the row by default. */
  readonly widthClass?: string;
}

export type RowValues = Readonly<Record<string, string>>;

export interface RepeatableFieldsProps {
  readonly fields: readonly RepeatableField[];
  readonly initialRows: readonly RowValues[];
  /** Values of a freshly added row. */
  readonly emptyRow: RowValues;
  readonly minRows?: number;
  readonly maxRows?: number;
  readonly onChange?: (rows: readonly RowValues[]) => void;
  /** Text of the add button, e.g. "품목 추가". */
  readonly addLabel: string;
  /** Visible text of each row's remove button, e.g. "삭제". */
  readonly removeText: string;
  /** Name of a row for screen readers, e.g. (position) => \`품목 \${position}\`. */
  readonly rowLabel: (position: number) => string;
}

interface Row {
  readonly id: number;
  readonly values: RowValues;
}

/**
 * A set of fields entered together (one row), repeated as many times as needed. Adding a
 * row focuses its first field; removing one moves focus to the row that takes its place, or
 * to the add button when none is left, so keyboard users never lose their position. Each
 * row is a fieldset named by its position, and every input keeps its own label.
 */
export function RepeatableFields({
  fields,
  initialRows,
  emptyRow,
  minRows = 1,
  maxRows = Number.POSITIVE_INFINITY,
  onChange,
  addLabel,
  removeText,
  rowLabel,
}: RepeatableFieldsProps) {
  const nextId = useRef(initialRows.length);
  const addRef = useRef<HTMLButtonElement>(null);
  const firstInputs = useRef(new Map<number, HTMLInputElement>());
  const [rows, setRows] = useState<readonly Row[]>(() =>
    initialRows.map((values, index) => ({ id: index, values })),
  );
  // Row whose first field takes focus once the rows render (null: the add button).
  const focusTarget = useRef<number | null | undefined>(undefined);

  useEffect(() => {
    const target = focusTarget.current;
    if (target === undefined) return;
    focusTarget.current = undefined;
    if (target === null) addRef.current?.focus();
    else firstInputs.current.get(target)?.focus();
  }, [rows]);

  function commit(next: readonly Row[]) {
    setRows(next);
    onChange?.(next.map((row) => row.values));
  }

  function add() {
    const id = nextId.current++;
    focusTarget.current = id;
    commit([...rows, { id, values: emptyRow }]);
  }

  function remove(index: number) {
    const next = rows.filter((_, position) => position !== index);
    focusTarget.current = (next[index] ?? next[index - 1])?.id ?? null;
    commit(next);
  }

  function update(index: number, key: string, value: string) {
    commit(
      rows.map((row, position) =>
        position === index ? { ...row, values: { ...row.values, [key]: value } } : row,
      ),
    );
  }

  return (
    <div className="space-y-2 text-sm">
      {/* Column headings for sighted users; each input also carries its own label. */}
      <div aria-hidden="true" className="flex gap-2 px-1 text-xs font-medium text-slate-500">
        {fields.map((field) => (
          <span key={field.key} className={field.widthClass ?? "min-w-0 flex-1"}>
            {field.label}
          </span>
        ))}
        <span className="w-10" />
      </div>

      {rows.map((row, index) => (
        <fieldset key={row.id} className="flex items-center gap-2">
          <legend className="sr-only">{rowLabel(index + 1)}</legend>
          {fields.map((field, fieldIndex) => (
            <input
              key={field.key}
              ref={(element) => {
                if (fieldIndex !== 0) return;
                if (element) firstInputs.current.set(row.id, element);
                else firstInputs.current.delete(row.id);
              }}
              aria-label={field.label}
              type={field.type ?? "text"}
              min={field.type === "number" ? 1 : undefined}
              inputMode={field.type === "number" ? "numeric" : undefined}
              placeholder={field.placeholder}
              value={row.values[field.key] ?? ""}
              onChange={(event) => update(index, field.key, event.target.value)}
              className={\`\${field.widthClass ?? "min-w-0 flex-1"} rounded-md border border-slate-300 bg-white px-2 py-1.5 text-slate-900 tabular-nums placeholder:text-slate-400 focus-visible:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-600/30 focus-visible:outline-none\`}
            />
          ))}
          <button
            type="button"
            aria-label={\`\${rowLabel(index + 1)} \${removeText}\`}
            disabled={rows.length <= minRows}
            onClick={() => remove(index)}
            className="w-10 shrink-0 rounded-md py-1.5 text-xs text-slate-500 hover:bg-rose-50 hover:text-rose-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:text-slate-300 disabled:hover:bg-transparent"
          >
            {removeText}
          </button>
        </fieldset>
      ))}

      <button
        ref={addRef}
        type="button"
        disabled={rows.length >= maxRows}
        onClick={add}
        className="w-full rounded-lg border border-dashed border-slate-300 py-1.5 text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:cursor-not-allowed disabled:text-slate-400"
      >
        <span aria-hidden="true">+ </span>
        {addLabel}
      </button>
    </div>
  );
}
`;export{e as default};