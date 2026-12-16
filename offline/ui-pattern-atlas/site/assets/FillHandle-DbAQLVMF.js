var e=`import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

export interface FillHandleProps {
  readonly caption: string;
  readonly columns: readonly string[];
  readonly rowLabel: string;
  readonly initialValues: readonly (number | null)[];
  /** Index of the last cell of the starting selection; the selection begins at the first cell. */
  readonly selectionEnd: number;
  /** Accessible name of the handle, including how to use it from the keyboard. */
  readonly handleLabel: string;
  /** Status before anything is filled, e.g. a hint. */
  readonly idleMessage: string;
  /** Status after filling, e.g. (values) => \`\${values.length}칸에 \${values.join(", ")} 채움\`. */
  readonly filledMessage: (filled: readonly number[]) => string;
  readonly onChange?: (values: readonly (number | null)[]) => void;
}

/** Continues the series in the selection: the step between its last two numbers, or a copy. */
function seriesValue(values: readonly (number | null)[], end: number, index: number) {
  const last = values[end] ?? 0;
  const previous = end > 0 ? values[end - 1] : null;
  const step = previous === null || previous === undefined ? 0 : last - previous;
  return last + step * (index - end);
}

/**
 * Spreadsheet row with a fill handle on the selection's corner. Dragging the handle across
 * later cells previews the continued series in a dashed range; releasing writes the values
 * and extends the selection. The handle is a button too: ←/→ resize the preview, Enter fills
 * and Escape cancels.
 */
export function FillHandle({
  caption,
  columns,
  rowLabel,
  initialValues,
  selectionEnd,
  handleLabel,
  idleMessage,
  filledMessage,
  onChange,
}: FillHandleProps) {
  const cellRefs = useRef<(HTMLTableCellElement | null)[]>([]);
  const [values, setValues] = useState(initialValues);
  const [end, setEnd] = useState(selectionEnd);
  const [preview, setPreview] = useState<number | null>(null);
  const [message, setMessage] = useState(idleMessage);
  const dragging = useRef(false);
  // The handle moves to the new last cell after filling; keyboard focus follows it there.
  const handleRef = useRef<HTMLButtonElement | null>(null);
  const refocusHandle = useRef(false);

  function commit() {
    if (preview === null || preview <= end) {
      setPreview(null);
      return;
    }
    const filled: number[] = [];
    const next = values.map((value, index) => {
      if (index <= end || index > preview) return value;
      const fill = seriesValue(values, end, index);
      filled.push(fill);
      return fill;
    });
    refocusHandle.current = document.activeElement === handleRef.current;
    setValues(next);
    setEnd(preview);
    setPreview(null);
    setMessage(filledMessage(filled));
    onChange?.(next);
  }

  function cellAt(clientX: number) {
    const index = cellRefs.current.findIndex((cell) => {
      const rect = cell?.getBoundingClientRect();
      return rect ? clientX >= rect.left && clientX < rect.right : false;
    });
    if (index >= 0) return index;
    const first = cellRefs.current[0]?.getBoundingClientRect();
    return first && clientX < first.left ? 0 : values.length - 1;
  }

  function handlePointerDown(event: PointerEvent<HTMLButtonElement>) {
    event.currentTarget.setPointerCapture?.(event.pointerId);
    dragging.current = true;
    setPreview(end);
  }

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (!dragging.current) return;
    setPreview(Math.max(end, cellAt(event.clientX)));
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const current = preview ?? end;
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      const delta = event.key === "ArrowRight" ? 1 : -1;
      setPreview(Math.min(values.length - 1, Math.max(end, current + delta)));
    } else if (event.key === "Enter") {
      event.preventDefault();
      commit();
    } else if (event.key === "Escape") {
      setPreview(null);
    }
  }

  return (
    <div className="space-y-2 text-sm">
      <table className="w-full table-fixed border-collapse text-center tabular-nums">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="text-xs text-slate-500">
            <td className="w-20" />
            {columns.map((column) => (
              <th key={column} scope="col" className="pb-1 font-medium">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row" className="pr-2 text-left text-xs font-medium text-slate-600">
              {rowLabel}
            </th>
            {values.map((value, index) => {
              const inSelection = index <= end;
              const inPreview = preview !== null && index > end && index <= preview;
              const edge = inSelection
                ? \`border-y-2 border-blue-600 bg-blue-50 \${index === 0 ? "border-l-2" : ""} \${index === end ? "border-r-2" : ""}\`
                : inPreview
                  ? \`border-y border-dashed border-blue-500 \${index === preview ? "border-r" : ""}\`
                  : "border border-slate-200";
              return (
                <td
                  key={columns[index]}
                  ref={(cell) => {
                    cellRefs.current[index] = cell;
                  }}
                  className={\`relative h-9 \${edge}\`}
                >
                  {inPreview ? (
                    <span className="text-slate-400">{seriesValue(values, end, index)}</span>
                  ) : (
                    <span className="text-slate-900">{value ?? ""}</span>
                  )}
                  {index === end && (
                    <button
                      ref={(handle) => {
                        handleRef.current = handle;
                        if (handle && refocusHandle.current) {
                          refocusHandle.current = false;
                          handle.focus();
                        }
                      }}
                      type="button"
                      aria-label={handleLabel}
                      onPointerDown={handlePointerDown}
                      onPointerMove={handlePointerMove}
                      onPointerUp={() => {
                        dragging.current = false;
                        commit();
                      }}
                      onKeyDown={handleKeyDown}
                      onBlur={() => setPreview(null)}
                      className="absolute -right-[5px] -bottom-[5px] z-10 size-2.5 cursor-crosshair touch-none border border-white bg-blue-600 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 focus-visible:outline-none"
                    />
                  )}
                </td>
              );
            })}
          </tr>
        </tbody>
      </table>
      <p role="status" className="text-xs text-slate-500">
        {message}
      </p>
    </div>
  );
}
`;export{e as default};