var e=`import { useState } from "react";

export interface ComparisonRow {
  readonly label: string;
  /** One value per product, in the same order as \`products\`. */
  readonly values: readonly string[];
}

export interface ComparisonTableProps {
  readonly caption: string;
  readonly products: readonly string[];
  readonly rows: readonly ComparisonRow[];
  /** Label of the switch that hides rows where every product is the same. */
  readonly differencesLabel: string;
}

/**
 * Products as columns and their specs as rows, so the same spec lines up across products. The
 * "differences only" switch hides rows where every value matches, leaving the rows that decide.
 * Header cells use scope so each value is read with its product and its spec.
 */
export function ComparisonTable({
  caption,
  products,
  rows,
  differencesLabel,
}: ComparisonTableProps) {
  const [differencesOnly, setDifferencesOnly] = useState(false);
  const shown = differencesOnly ? rows.filter((row) => new Set(row.values).size > 1) : rows;

  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm text-slate-700">
        <input
          type="checkbox"
          checked={differencesOnly}
          onChange={(event) => setDifferencesOnly(event.target.checked)}
          className="size-4 accent-blue-600"
        />
        {differencesLabel}
      </label>
      <table className="w-full border-collapse text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-slate-200">
            <td />
            {products.map((product) => (
              <th
                key={product}
                scope="col"
                className="py-2 text-center font-semibold text-slate-900"
              >
                {product}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {shown.map((row) => (
            <tr key={row.label} className="border-b border-slate-100">
              <th scope="row" className="py-2 pr-2 text-left text-xs font-medium text-slate-500">
                {row.label}
              </th>
              {row.values.map((value, index) => (
                <td key={products[index]} className="py-2 text-center text-slate-800">
                  {value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
`;export{e as default};