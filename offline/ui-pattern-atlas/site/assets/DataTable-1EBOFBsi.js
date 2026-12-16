var e=`import { useEffect, useLayoutEffect, useRef, useState, type PointerEvent } from "react";

export interface Column<Row> {
  readonly key: keyof Row & string;
  readonly label: string;
  readonly numeric?: boolean;
  readonly format?: (value: Row[keyof Row]) => string;
}

export interface DataTableProps<Row> {
  readonly caption: string;
  readonly columns: readonly Column<Row>[];
  readonly rows: readonly Row[];
  readonly rowKey: (row: Row) => string;
  readonly reorderable?: boolean;
  readonly resizable?: boolean;
  readonly sortLabel?: (label: string) => string;
}

type Sort<Row> = {
  readonly key: keyof Row & string;
  readonly direction: "ascending" | "descending";
} | null;

function Grip() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 8 14"
      className="h-3.5 w-2 shrink-0 cursor-grab fill-current text-slate-400"
    >
      <circle cx="2" cy="2" r="1.35" />
      <circle cx="6" cy="2" r="1.35" />
      <circle cx="2" cy="7" r="1.35" />
      <circle cx="6" cy="7" r="1.35" />
      <circle cx="2" cy="12" r="1.35" />
      <circle cx="6" cy="12" r="1.35" />
    </svg>
  );
}

function SortIndicator({ direction }: { readonly direction?: "ascending" | "descending" }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-3 shrink-0"
    >
      <path
        d="m3 6 3-3 3 3"
        className={direction === "ascending" ? "text-indigo-700" : "text-slate-400"}
        opacity={direction === "descending" ? 0.35 : 1}
      />
      <path
        d="m3 10 3 3 3-3"
        className={direction === "descending" ? "text-indigo-700" : "text-slate-400"}
        opacity={direction === "ascending" ? 0.35 : 1}
      />
    </svg>
  );
}

/**
 * Real <table> for comparing rows by column. Column headers are buttons that sort; the
 * active column has aria-sort, and numbers are right-aligned with tabular figures so they
 * line up. The header stays visible while the body scrolls.
 */
export function DataTable<Row>({
  caption,
  columns,
  rows,
  rowKey,
  reorderable = false,
  resizable = false,
  sortLabel = (label) => \`\${label} 기준 정렬\`,
}: DataTableProps<Row>) {
  const [sort, setSort] = useState<Sort<Row>>(null);

  const [order, setOrder] = useState<readonly string[]>([]);
  const floatingHeader = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLTableElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [viewportWidth, setViewportWidth] = useState(0);
  const [widths, setWidths] = useState<Readonly<Record<string, number>>>({});
  const resize = useRef<{ id: number; x: number; width: number; previous?: number } | null>(null);
  const [resizing, setResizing] = useState<string | null>(null);
  useLayoutEffect(() => {
    const viewport = viewportRef.current;
    if (!resizable || !viewport) return;
    const measure = () => setViewportWidth(viewport.clientWidth);
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    return () => observer.disconnect();
  }, [resizable]);
  const defaultWidth = Math.max(80, viewportWidth / Math.max(1, columns.length));
  function columnWidth(key: string) {
    return widths[key] ?? defaultWidth;
  }
  function setColumnWidth(key: string, width: number) {
    setWidths((current) => ({
      ...current,
      [key]: Math.min(4096, Math.max(80, Math.round(width))),
    }));
  }
  function fitColumn(key: string, index: number) {
    const table = tableRef.current;
    if (!table) return;
    // Measure natural text widths even when a cell is clipped or scrolled out of view.
    let width = 80;
    for (const row of table.rows) {
      const cell = row.cells[index];
      const content = cell?.querySelector<HTMLElement>("[data-measure]");
      if (!content || !cell) continue;
      const container = cell.querySelector("button") ?? cell;
      const style = getComputedStyle(container);
      width = Math.max(
        width,
        content.getBoundingClientRect().width +
          parseFloat(style.paddingLeft) +
          parseFloat(style.paddingRight),
      );
    }
    setColumnWidth(key, Math.ceil(width));
  }
  const pointer = useRef<{ id: number; key: string; x: number; moved: boolean } | null>(null);
  const suppressClick = useRef(false);
  const [drag, setDrag] = useState<{ key: string; slot: number | null } | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const dragging = drag !== null;
  useEffect(() => {
    if (!dragging) return;
    function cancel(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        pointer.current = null;
        setDrag(null);
      }
    }
    window.addEventListener("keydown", cancel);
    return () => window.removeEventListener("keydown", cancel);
  }, [dragging]);
  const byKey = new Map(columns.map((column) => [column.key as string, column]));
  const ordered = order
    .flatMap((key) => {
      const column = byKey.get(key);
      byKey.delete(key);
      return column ? [column] : [];
    })
    .concat([...byKey.values()]);
  function move(key: string, target: number) {
    const keys = ordered.map((column) => column.key);
    const from = keys.findIndex((id) => id === key);
    if (from < 0 || target < 0 || target >= keys.length || from === target) return;
    keys.splice(target, 0, ...keys.splice(from, 1));
    setOrder(keys);
    setAnnouncement(\`\${ordered[from]?.label}, \${keys.length}개 열 중 \${target + 1}번째\`);
  }

  function insertionSlot(event: PointerEvent<HTMLTableCellElement>, key: string) {
    const hit = document.elementFromPoint(event.clientX, event.clientY)?.closest("th, td");
    if (!(hit instanceof HTMLTableCellElement) || hit.closest("table") !== tableRef.current)
      return null;
    const bounds = hit.getBoundingClientRect();
    const slot = hit.cellIndex + Number(event.clientX >= bounds.left + bounds.width / 2);
    const from = ordered.findIndex((column) => column.key === key);
    return slot === from || slot === from + 1 ? null : slot;
  }

  function startPointer(event: PointerEvent<HTMLTableCellElement>, key: string) {
    if (!reorderable || !event.isPrimary || event.button !== 0) return;
    suppressClick.current = false;
    pointer.current = { id: event.pointerId, key, x: event.clientX, moved: false };
    // Capture on the original target so a stationary click still sorts via the button.
    if (event.target instanceof Element) event.target.setPointerCapture?.(event.pointerId);
  }

  function trackPointer(event: PointerEvent<HTMLTableCellElement>) {
    const current = pointer.current;
    if (!current || current.id !== event.pointerId) return;
    if (!current.moved && Math.abs(event.clientX - current.x) < 5) return;
    current.moved = true;
    suppressClick.current = true;
    const header = event.currentTarget.getBoundingClientRect();
    const surface = floatingHeader.current;
    if (surface && surface.offsetParent instanceof HTMLElement) {
      const origin = surface.offsetParent.getBoundingClientRect();
      surface.style.width = \`\${header.width}px\`;
      surface.style.transform = \`translate3d(\${header.left - origin.left + event.clientX - current.x}px,\${event.clientY - origin.top - header.height - 8}px,0)\`;
    }
    const slot = insertionSlot(event, current.key);
    setDrag((previous) =>
      previous?.key === current.key && previous.slot === slot
        ? previous
        : { key: current.key, slot },
    );
  }

  function endPointer(event: PointerEvent<HTMLTableCellElement>) {
    const current = pointer.current;
    if (!current || current.id !== event.pointerId) return;
    if (current.moved && event.type === "pointerup") {
      const slot = insertionSlot(event, current.key);
      const from = ordered.findIndex((column) => column.key === current.key);
      if (slot !== null) move(current.key, slot - Number(slot > from));
    }
    pointer.current = null;
    setDrag(null);
  }

  function insertionEdge(index: number) {
    if (drag?.slot === index) return "left";
    if (drag?.slot === ordered.length && index === ordered.length - 1) return "right";
    return undefined;
  }
  const marker =
    "data-[edge=left]:shadow-[inset_3px_0_0_var(--color-indigo-600)] data-[edge=right]:shadow-[inset_-3px_0_0_var(--color-indigo-600)]";

  const sorted = sort
    ? [...rows].sort((a, b) => {
        const left = a[sort.key];
        const right = b[sort.key];
        const order = left < right ? -1 : left > right ? 1 : 0;
        return sort.direction === "ascending" ? order : -order;
      })
    : rows;

  function toggle(key: keyof Row & string) {
    setSort((current) =>
      current?.key === key && current.direction === "descending"
        ? { key, direction: "ascending" }
        : { key, direction: "descending" },
    );
  }

  const lifted = drag && ordered.find((column) => column.key === drag.key);
  return (
    <div className="relative min-w-0">
      <div
        ref={viewportRef}
        role="region"
        aria-label={caption}
        tabIndex={0}
        className="max-h-56 overflow-auto overscroll-contain rounded-xl border border-slate-200 bg-white focus-visible:outline-indigo-600"
      >
        <table
          ref={tableRef}
          className={\`border-collapse text-sm \${resizable ? "table-fixed" : "w-full"}\`}
          style={
            resizable
              ? { width: ordered.reduce((sum, column) => sum + columnWidth(column.key), 0) }
              : undefined
          }
        >
          <caption className="sr-only">{caption}</caption>
          {resizable && (
            <colgroup>
              {ordered.map((column) => (
                <col key={column.key} style={{ width: columnWidth(column.key) }} />
              ))}
            </colgroup>
          )}
          <thead className="sticky top-0 z-10 bg-slate-50">
            <tr>
              {ordered.map((column, index) => {
                const active = sort?.key === column.key;
                return (
                  <th
                    key={column.key}
                    scope="col"
                    data-edge={insertionEdge(index)}
                    onPointerDown={(event) => startPointer(event, column.key)}
                    onPointerMove={trackPointer}
                    onPointerUp={endPointer}
                    onPointerCancel={endPointer}
                    onLostPointerCapture={endPointer}
                    onClickCapture={(event) => {
                      if (suppressClick.current && event.detail > 0) {
                        event.stopPropagation();
                        suppressClick.current = false;
                      }
                    }}
                    aria-sort={active ? sort.direction : undefined}
                    className={\`relative border-b border-slate-200 p-0 font-medium text-slate-600 \${column.numeric ? "text-right" : "text-left"} \${marker} \${reorderable ? "cursor-grab touch-pan-y select-none" : ""} \${drag?.key === column.key ? "cursor-grabbing bg-indigo-100" : ""}\`}
                  >
                    <button
                      type="button"
                      aria-label={sortLabel(column.label)}
                      aria-keyshortcuts={reorderable ? "ArrowLeft ArrowRight" : undefined}
                      title={
                        reorderable
                          ? "클릭해서 정렬 · 드래그하거나 좌우 방향키로 열 이동"
                          : undefined
                      }
                      onKeyDown={(event) => {
                        if (
                          !reorderable ||
                          (event.key !== "ArrowLeft" && event.key !== "ArrowRight")
                        )
                          return;
                        event.preventDefault();
                        const button = event.currentTarget;
                        move(column.key, index + (event.key === "ArrowLeft" ? -1 : 1));
                        requestAnimationFrame(() => button.focus({ preventScroll: true }));
                      }}
                      onClick={() => toggle(column.key)}
                      className={\`flex w-full items-center overflow-hidden whitespace-nowrap px-3 py-2.5 text-left hover:bg-indigo-50/60 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-600 \${drag ? "cursor-grabbing" : "cursor-pointer"}\`}
                    >
                      <span
                        data-measure
                        className={\`flex w-max shrink-0 items-center gap-1.5 \${column.numeric ? "ml-auto" : ""}\`}
                      >
                        {reorderable && <Grip />}
                        <span
                          className={\`flex flex-1 items-center gap-1 \${column.numeric ? "justify-end" : ""} \${active ? "font-semibold text-indigo-800" : ""}\`}
                        >
                          {column.label}
                          <SortIndicator direction={active ? sort.direction : undefined} />
                        </span>
                      </span>
                    </button>
                    {resizable && (
                      <span
                        role="separator"
                        tabIndex={0}
                        aria-label={\`\${column.label} 열 너비 조절\`}
                        aria-orientation="vertical"
                        aria-valuemin={80}
                        aria-valuemax={4096}
                        aria-valuenow={Math.round(columnWidth(column.key))}
                        aria-valuetext={\`\${Math.round(columnWidth(column.key))}픽셀\`}
                        title="끌어서 너비 조절 · 두 번 눌러 내용에 맞춤"
                        className={\`absolute inset-y-0 right-0 flex w-3 cursor-col-resize touch-none items-center justify-end pr-0.5 outline-indigo-600 after:h-5 after:w-0.5 after:rounded after:bg-slate-300 hover:after:bg-indigo-600 focus-visible:-outline-offset-2 focus-visible:after:bg-indigo-600 \${resizing === column.key ? "after:bg-indigo-600" : ""}\`}
                        onPointerDown={(event) => {
                          event.stopPropagation();
                          if (!event.isPrimary || event.button !== 0) return;
                          resize.current = {
                            id: event.pointerId,
                            x: event.clientX,
                            width: columnWidth(column.key),
                            previous: widths[column.key],
                          };
                          event.currentTarget.setPointerCapture(event.pointerId);
                          setResizing(column.key);
                        }}
                        onPointerMove={(event) => {
                          const start = resize.current;
                          if (start?.id === event.pointerId)
                            setColumnWidth(column.key, start.width + event.clientX - start.x);
                        }}
                        onLostPointerCapture={() => {
                          resize.current = null;
                          setResizing(null);
                        }}
                        onPointerCancel={() => {
                          const start = resize.current;
                          if (!start) return;
                          setWidths((current) => {
                            const next = { ...current };
                            if (start.previous === undefined) delete next[column.key];
                            else next[column.key] = start.previous;
                            return next;
                          });
                        }}
                        onDoubleClick={() => fitColumn(column.key, index)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter") fitColumn(column.key, index);
                          else if (event.key === "ArrowLeft" || event.key === "ArrowRight")
                            setColumnWidth(
                              column.key,
                              columnWidth(column.key) + (event.key === "ArrowRight" ? 8 : -8),
                            );
                          else return;
                          event.preventDefault();
                        }}
                      />
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {sorted.map((row) => (
              <tr
                key={rowKey(row)}
                className="border-b border-slate-100 last:border-b-0 hover:bg-slate-50"
              >
                {ordered.map((column, index) => {
                  const value = row[column.key];
                  const text = column.format ? column.format(value) : String(value);
                  const isRowHeader = column.key === columns[0]?.key;
                  const Cell = isRowHeader ? "th" : "td";
                  return (
                    <Cell
                      key={column.key}
                      scope={isRowHeader ? "row" : undefined}
                      data-edge={insertionEdge(index)}
                      title={resizable ? text : undefined}
                      className={\`\${resizable ? "truncate" : ""} \${marker} \${drag?.key === column.key ? "bg-indigo-50" : ""} px-3 py-2 text-slate-800 \${isRowHeader ? "font-medium" : ""} \${column.numeric ? "text-right tabular-nums" : "text-left"}\`}
                    >
                      {resizable ? <span data-measure>{text}</span> : text}
                    </Cell>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div
        aria-hidden="true"
        ref={floatingHeader}
        className="pointer-events-none absolute top-0 left-0 z-20"
      >
        {lifted && (
          <div className="flex -rotate-2 items-center gap-2 rounded-md border border-indigo-400 bg-white px-3 py-2.5 text-sm font-semibold whitespace-nowrap text-indigo-800 shadow-lg">
            <Grip />
            <span className="flex-1">{lifted.label}</span>
            <SortIndicator direction={sort?.key === lifted.key ? sort.direction : undefined} />
          </div>
        )}
      </div>
      {reorderable && (
        <span role="status" className="sr-only">
          {announcement}
        </span>
      )}
    </div>
  );
}
`;export{e as default};