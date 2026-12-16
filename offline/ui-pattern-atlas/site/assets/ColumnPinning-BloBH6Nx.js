var e=`import { useState } from "react";

interface Props {
  readonly caption: string;
  readonly identityLabel: string;
  readonly periods: readonly string[];
  readonly rows: readonly { name: string; values: readonly string[] }[];
  readonly pinLabel: string;
  readonly initiallyPinned?: boolean;
}

export function ColumnPinning({
  caption,
  identityLabel,
  periods,
  rows,
  pinLabel,
  initiallyPinned = false,
}: Props) {
  const [pinned, setPinned] = useState(initiallyPinned);
  const sticky = pinned ? "sticky left-0 border-r-2 border-indigo-400" : "";
  return (
    <div className="w-full max-w-sm space-y-2 text-sm text-slate-800">
      <label className="flex items-center gap-2 font-medium">
        <input type="checkbox" checked={pinned} onChange={(e) => setPinned(e.target.checked)} />
        {pinLabel}
      </label>
      <div
        role="region"
        aria-label={caption}
        tabIndex={0}
        className="overflow-x-auto rounded-lg border border-slate-200 focus-visible:outline-indigo-600"
      >
        <table className="w-full border-separate border-spacing-0 whitespace-nowrap text-right tabular-nums">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              <th scope="col" className={\`min-w-24 bg-slate-100 px-3 py-2 text-left \${sticky}\`}>
                {identityLabel}
              </th>
              {periods.map((period) => (
                <th scope="col" key={period} className="min-w-24 bg-slate-50 px-3 py-2">
                  {period}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.name}>
                <th
                  scope="row"
                  className={\`border-t border-slate-200 bg-white px-3 py-2 text-left \${sticky}\`}
                >
                  {row.name}
                </th>
                {row.values.map((value, index) => (
                  <td key={periods[index]} className="border-t border-slate-200 px-3 py-2">
                    {value}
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