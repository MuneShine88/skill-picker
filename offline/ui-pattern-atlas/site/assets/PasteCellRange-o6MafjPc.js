var e=`import { useState, type ClipboardEvent } from "react";

export interface QuantityRow {
  readonly name: string;
  readonly values: readonly number[];
}
interface Props {
  readonly title: string;
  readonly headers: readonly string[];
  readonly initialRows: readonly QuantityRow[];
  readonly sample: string;
  readonly labels: {
    readonly row: string;
    readonly example: string;
    readonly input: string;
    readonly instruction: string;
    readonly apply: string;
    readonly cancel: string;
    readonly undo: string;
    readonly invalid: string;
    readonly outside: string;
    readonly preview: (count: number) => string;
    readonly applied: (count: number) => string;
    readonly restored: string;
  };
}
interface Range {
  readonly row: number;
  readonly col: number;
  readonly values: readonly (readonly number[])[];
}
function parseQuantities(text: string) {
  const cells = text
    .replace(/\\r\\n?/g, "\\n")
    .replace(/\\n$/, "")
    .split("\\n")
    .map((line) => line.split("\\t"));
  const width = cells[0]?.length;
  if (
    cells.some(
      (row) =>
        row.length !== width ||
        row.some((cell) => !/^\\d+$/.test(cell.trim()) || !Number.isSafeInteger(Number(cell))),
    )
  )
    return null;
  return cells.map((row) => row.map(Number));
}
function writeRange(rows: readonly QuantityRow[], range: Range) {
  return rows.map((row, index) => {
    const replacement = range.values[index - range.row];
    if (!replacement) return row;
    return {
      ...row,
      values: row.values.map((value, col) => replacement[col - range.col] ?? value),
    };
  });
}
export function PasteCellRange({ title, headers, initialRows, sample, labels }: Props) {
  const [rows, setRows] = useState(initialRows);
  const [anchor, setAnchor] = useState({ row: 0, col: 0 });
  const [pending, setPending] = useState<Range | null>(null);
  const [undo, setUndo] = useState<Range | null>(null);
  const [input, setInput] = useState("");
  const [message, setMessage] = useState("");
  function preview(text: string, at = anchor) {
    setPending(null);
    const values = parseQuantities(text);
    if (!values) {
      setMessage(labels.invalid);
      return;
    }
    if (
      at.row + values.length > rows.length ||
      values.some((line, i) => at.col + line.length > rows[at.row + i]!.values.length)
    ) {
      setMessage(labels.outside);
      return;
    }
    setPending({ ...at, values });
    setMessage(labels.preview(values.length * values[0]!.length));
  }
  function pick(row: number, col: number) {
    if (anchor.row === row && anchor.col === col) return;
    setAnchor({ row, col });
    setPending(null);
    setInput("");
    setMessage("");
  }
  function paste(event: ClipboardEvent, row: number, col: number) {
    event.preventDefault();
    setAnchor({ row, col });
    const text = event.clipboardData.getData("text/plain");
    setInput(event.currentTarget instanceof HTMLTextAreaElement ? text : "");
    preview(text, { row, col });
  }
  function apply() {
    if (!pending) return;
    const old = pending.values.map((line, i) =>
      rows[pending.row + i]!.values.slice(pending.col, pending.col + line.length),
    );
    setInput("");
    setUndo({ ...pending, values: old });
    setRows(writeRange(rows, pending));
    setMessage(labels.applied(old.length * old[0]!.length));
    setPending(null);
  }
  return (
    <section className="w-full max-w-sm space-y-2 rounded-xl border border-slate-200 bg-white p-3 text-xs text-slate-800">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold">{title}</h3>
        <button
          type="button"
          onClick={() => {
            setInput("");
            preview(sample);
          }}
          className="rounded border border-slate-300 px-2 py-1"
        >
          {labels.example}
        </button>
      </div>
      <table
        aria-label={title}
        className="w-full table-fixed border-collapse text-center tabular-nums"
      >
        <thead className="bg-slate-100">
          <tr>
            {[labels.row, ...headers].map((label) => (
              <th key={label} scope="col" className="py-1">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={row.name}>
              <th scope="row" className="font-medium">
                {row.name}
              </th>
              {row.values.map((value, c) => {
                const incoming = pending?.values[r - pending.row]?.[c - pending.col];
                const selected = anchor.row === r && anchor.col === c;
                return (
                  <td key={c} className="border border-slate-200">
                    <button
                      aria-label={row.name + " " + headers[c] + " " + (incoming ?? value)}
                      aria-pressed={selected}
                      type="button"
                      onFocus={() => {
                        if (!pending) pick(r, c);
                      }}
                      onClick={() => pick(r, c)}
                      onPaste={(e) => paste(e, r, c)}
                      className={\`w-full py-1 aria-pressed:ring-2 aria-pressed:ring-inset aria-pressed:ring-blue-600 \${incoming !== undefined ? "bg-blue-100 font-semibold text-blue-900" : ""}\`}
                    >
                      {incoming ?? value}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <textarea
        aria-label={labels.input}
        placeholder={labels.input}
        rows={1}
        value={input}
        onChange={(e) => {
          setInput(e.target.value);
          if (e.target.value) preview(e.target.value);
          else {
            setPending(null);
            setMessage("");
          }
        }}
        className="block w-full resize-none rounded border border-slate-300 px-2 py-1"
        onPaste={(e) => paste(e, anchor.row, anchor.col)}
      />
      <p role="status" className="text-slate-600">
        {message || labels.instruction}
      </p>
      {pending ? (
        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => {
              setPending(null);
              setInput("");
              setMessage("");
            }}
          >
            {labels.cancel}
          </button>
          <button
            type="button"
            onClick={apply}
            className="rounded bg-blue-700 px-3 py-1 text-white"
          >
            {labels.apply}
          </button>
        </div>
      ) : (
        undo && (
          <button
            type="button"
            onClick={() => {
              setRows(writeRange(rows, undo));
              setUndo(null);
              setInput("");
              setMessage(labels.restored);
            }}
            className="rounded border border-slate-300 px-2 py-1"
          >
            {labels.undo}
          </button>
        )
      )}
    </section>
  );
}
`;export{e as default};