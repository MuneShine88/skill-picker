var e=`import { useState } from "react";

interface Props {
  readonly caption: string;
  readonly identityLabel: string;
  readonly columns: readonly { key: string; label: string }[];
  readonly rows: readonly { name: string; values: Readonly<Record<string, string>> }[];
  readonly legend: string;
  readonly resetLabel: string;
  readonly initiallyHidden?: readonly string[];
}

export function ColumnChooser({
  caption,
  identityLabel,
  columns,
  rows,
  legend,
  resetLabel,
  initiallyHidden = [],
}: Props) {
  const [hidden, setHidden] = useState<readonly string[]>(initiallyHidden);
  const visible = columns.filter((column) => !hidden.includes(column.key));
  return (
    <div className="w-full max-w-md space-y-3 text-sm text-slate-800">
      <fieldset className="rounded-lg border border-slate-200 px-3 pb-2">
        <legend className="px-1 font-semibold">{legend}</legend>
        <div className="flex flex-wrap items-center gap-3">
          {columns.map(({ key, label }) => (
            <label key={key} className="flex items-center gap-1">
              <input
                type="checkbox"
                checked={!hidden.includes(key)}
                onChange={(e) =>
                  setHidden(e.target.checked ? hidden.filter((id) => id !== key) : [...hidden, key])
                }
              />
              {label}
            </label>
          ))}
          <button
            type="button"
            disabled={!hidden.length}
            onClick={() => setHidden([])}
            className="rounded px-2 py-1 text-indigo-700 disabled:text-slate-400"
          >
            {resetLabel}
          </button>
        </div>
      </fieldset>
      <div className="overflow-x-auto">
        <table className="w-full whitespace-nowrap text-left">
          <caption className="sr-only">{caption}</caption>
          <thead className="bg-slate-100">
            <tr>
              <th scope="col" className="p-2">
                {identityLabel}
              </th>
              {visible.map((col) => (
                <th className="p-2" scope="col" key={col.key}>
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.name} className="border-b border-slate-100">
                <th scope="row" className="p-2 font-medium">
                  {row.name}
                </th>
                {visible.map((col) => (
                  <td className="p-2" key={col.key}>
                    {row.values[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
`;export{e as default};