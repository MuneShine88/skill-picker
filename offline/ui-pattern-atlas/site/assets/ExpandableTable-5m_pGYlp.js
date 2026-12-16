var e=`import { Fragment, useId, useState, type ReactNode } from "react";

export interface ExpandableColumn<Row> {
  readonly header: string;
  readonly cell: (row: Row) => ReactNode;
  readonly align?: "left" | "right";
}

export interface ExpandableTableProps<Row> {
  readonly caption: string;
  readonly columns: readonly ExpandableColumn<Row>[];
  readonly rows: readonly Row[];
  readonly rowId: (row: Row) => string;
  /** Name of the toggle for a row, e.g. "주문 2412-0381 상세". */
  readonly toggleLabel: (row: Row) => string;
  readonly renderDetail: (row: Row) => ReactNode;
}

/**
 * A table whose rows open a detail row right below them. Each toggle is a button in the first
 * cell with aria-expanded and aria-controls pointing at its detail row, so the table keeps its
 * columns and several rows can be open at once.
 */
export function ExpandableTable<Row>({
  caption,
  columns,
  rows,
  rowId,
  toggleLabel,
  renderDetail,
}: ExpandableTableProps<Row>) {
  const [open, setOpen] = useState<ReadonlySet<string>>(new Set());
  const baseId = useId();

  function toggle(id: string) {
    setOpen((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <table className="w-full border-collapse text-sm">
      <caption className="pb-2 text-left font-medium text-slate-800">{caption}</caption>
      <thead>
        <tr className="border-b border-slate-200 text-xs text-slate-500">
          <th scope="col" className="w-8">
            <span className="sr-only">펼치기</span>
          </th>
          {columns.map((column) => (
            <th
              key={column.header}
              scope="col"
              className={\`py-2 pr-3 font-medium \${column.align === "right" ? "text-right" : "text-left"}\`}
            >
              {column.header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => {
          const id = rowId(row);
          const detailId = \`\${baseId}-\${id}\`;
          const isOpen = open.has(id);
          return (
            <Fragment key={id}>
              <tr className="border-b border-slate-100">
                <td className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={detailId}
                    aria-label={toggleLabel(row)}
                    onClick={() => toggle(id)}
                    className="grid size-7 place-items-center rounded-md text-slate-500 hover:bg-slate-100"
                  >
                    <span aria-hidden="true" className={\`transition \${isOpen ? "rotate-90" : ""}\`}>
                      ›
                    </span>
                  </button>
                </td>
                {columns.map((column) => (
                  <td
                    key={column.header}
                    className={\`py-2 pr-3 text-slate-800 \${column.align === "right" ? "text-right" : ""}\`}
                  >
                    {column.cell(row)}
                  </td>
                ))}
              </tr>
              <tr id={detailId} hidden={!isOpen} className="border-b border-slate-100 bg-slate-50">
                <td />
                <td colSpan={columns.length} className="py-2 pr-3 text-slate-700">
                  {renderDetail(row)}
                </td>
              </tr>
            </Fragment>
          );
        })}
      </tbody>
    </table>
  );
}
`;export{e as default};