var e=`import { useId, useState } from "react";

export interface SourceColumn {
  /** Header as it appears in the uploaded file. */
  readonly name: string;
  /** Value from the first data row, shown in the preview. */
  readonly sample: string;
}

export interface TargetField {
  readonly id: string;
  readonly label: string;
}

/** Target field id → source column name. Unmapped fields are left out. */
export type ColumnMappingValue = Readonly<Record<string, string>>;

export interface ColumnMappingProps {
  readonly columns: readonly SourceColumn[];
  readonly fields: readonly TargetField[];
  readonly initialMapping?: ColumnMappingValue;
  readonly onChange?: (mapping: ColumnMappingValue) => void;
  /** First option of every column picker, e.g. "열 선택". */
  readonly placeholder: string;
  /** Heading of the first-row preview, e.g. "첫 행 미리보기". */
  readonly previewLabel: string;
  /** Preview text for a field that has no column yet, e.g. "연결 안 됨". */
  readonly unmappedLabel: string;
  /** Progress line announced after every change, e.g. "2개 중 1개 연결". */
  readonly progressLabel: (mapped: number, total: number) => string;
}

/**
 * Connects the columns of an uploaded file to the fields a service expects. Each field gets
 * a native column picker; a column already used by another field is disabled, and the
 * preview shows what the first row will become so people can check the match with real data.
 */
export function ColumnMapping({
  columns,
  fields,
  initialMapping = {},
  onChange,
  placeholder,
  previewLabel,
  unmappedLabel,
  progressLabel,
}: ColumnMappingProps) {
  const id = useId();
  const [mapping, setMapping] = useState<ColumnMappingValue>(initialMapping);
  const mappedCount = fields.filter((field) => mapping[field.id]).length;

  function connect(fieldId: string, column: string) {
    const next: Record<string, string> = { ...mapping };
    if (column) next[fieldId] = column;
    else delete next[fieldId];
    setMapping(next);
    onChange?.(next);
  }

  function sampleFor(fieldId: string) {
    return columns.find((column) => column.name === mapping[fieldId])?.sample;
  }

  return (
    <div className="space-y-2.5 text-sm">
      <ul className="divide-y divide-slate-100 rounded-lg border border-slate-200">
        {fields.map((field) => {
          const usedElsewhere = new Set(
            Object.entries(mapping)
              .filter(([fieldId]) => fieldId !== field.id)
              .map(([, column]) => column),
          );
          return (
            <li key={field.id} className="flex items-center gap-2 px-3 py-2">
              <label htmlFor={\`\${id}-\${field.id}\`} className="flex-1 font-medium text-slate-800">
                {field.label}
              </label>
              <span aria-hidden="true" className="text-slate-400">
                ←
              </span>
              <select
                id={\`\${id}-\${field.id}\`}
                value={mapping[field.id] ?? ""}
                onChange={(event) => connect(field.id, event.target.value)}
                className="w-32 rounded-md border border-slate-300 bg-white px-2 py-1.5 text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
              >
                <option value="">{placeholder}</option>
                {columns.map((column) => (
                  <option
                    key={column.name}
                    value={column.name}
                    disabled={usedElsewhere.has(column.name)}
                  >
                    {column.name}
                  </option>
                ))}
              </select>
            </li>
          );
        })}
      </ul>

      <section aria-labelledby={\`\${id}-preview\`} className="rounded-lg bg-slate-50 px-3 py-2">
        <h4 id={\`\${id}-preview\`} className="text-xs font-medium text-slate-500">
          {previewLabel}
        </h4>
        <dl className="mt-1.5 space-y-1">
          {fields.map((field) => {
            const sample = sampleFor(field.id);
            return (
              <div key={field.id} className="flex items-center justify-between gap-3">
                <dt className="text-slate-500">{field.label}</dt>
                <dd
                  className={
                    sample ? "font-medium text-slate-900 tabular-nums" : "text-xs text-slate-400"
                  }
                >
                  {sample ?? unmappedLabel}
                </dd>
              </div>
            );
          })}
        </dl>
      </section>

      <p role="status" className="text-xs text-slate-500">
        {progressLabel(mappedCount, fields.length)}
      </p>
    </div>
  );
}
`;export{e as default};