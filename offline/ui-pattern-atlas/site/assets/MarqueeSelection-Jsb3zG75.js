var e=`import { useRef, useState, type PointerEvent, type ReactNode } from "react";

export interface MarqueeItem {
  readonly id: string;
  readonly label: string;
  /** Picture drawn above the label, e.g. a thumbnail. */
  readonly preview: ReactNode;
}

export interface MarqueeSelectionProps {
  readonly label: string;
  readonly items: readonly MarqueeItem[];
  readonly onChange?: (selectedIds: readonly string[]) => void;
}

interface Box {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

/**
 * Item grid where dragging from empty space draws a selection box. Every item the box
 * touches is selected while the box moves, so growing or shrinking it updates the selection
 * at each boundary. Items are also toggle buttons (click or Space), Ctrl/⌘+A selects all and
 * Escape clears, so the selection never depends on dragging.
 */
export function MarqueeSelection({ label, items, onChange }: MarqueeSelectionProps) {
  const areaRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef(new Map<string, HTMLElement>());
  const startRef = useRef<{ x: number; y: number } | null>(null);
  const [box, setBox] = useState<Box | null>(null);
  const [selected, setSelected] = useState<readonly string[]>([]);

  function commit(next: readonly string[]) {
    setSelected(next);
    onChange?.(next);
  }

  function pointAt(event: PointerEvent) {
    const area = areaRef.current!.getBoundingClientRect();
    return { x: event.clientX - area.left, y: event.clientY - area.top };
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    // Only empty space starts a box; pressing an item toggles it instead.
    if ((event.target as HTMLElement).closest("[data-marquee-item]")) return;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    startRef.current = pointAt(event);
    setBox({ ...startRef.current, width: 0, height: 0 });
    commit([]);
  }

  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {
    const start = startRef.current;
    if (!start) return;
    const point = pointAt(event);
    const next = {
      x: Math.min(start.x, point.x),
      y: Math.min(start.y, point.y),
      width: Math.abs(point.x - start.x),
      height: Math.abs(point.y - start.y),
    };
    setBox(next);
    const area = areaRef.current!.getBoundingClientRect();
    const touched = items
      .filter((item) => {
        const rect = itemRefs.current.get(item.id)?.getBoundingClientRect();
        if (!rect) return false;
        const left = rect.left - area.left;
        const top = rect.top - area.top;
        return (
          left < next.x + next.width &&
          left + rect.width > next.x &&
          top < next.y + next.height &&
          top + rect.height > next.y
        );
      })
      .map((item) => item.id);
    if (touched.join() !== selected.join()) commit(touched);
  }

  function endBox() {
    startRef.current = null;
    setBox(null);
  }

  function toggle(id: string) {
    commit(
      selected.includes(id)
        ? selected.filter((selectedId) => selectedId !== id)
        : items
            .map((item) => item.id)
            .filter((itemId) => itemId === id || selected.includes(itemId)),
    );
  }

  return (
    <div
      ref={areaRef}
      role="group"
      aria-label={label}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={endBox}
      onPointerCancel={endBox}
      onKeyDown={(event) => {
        if (event.key === "Escape") commit([]);
        if (event.key === "a" && (event.ctrlKey || event.metaKey)) {
          event.preventDefault();
          commit(items.map((item) => item.id));
        }
      }}
      className="relative grid touch-none grid-cols-3 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 select-none"
    >
      {items.map((item) => {
        const isSelected = selected.includes(item.id);
        return (
          <button
            key={item.id}
            ref={(element) => {
              if (element) itemRefs.current.set(item.id, element);
              else itemRefs.current.delete(item.id);
            }}
            type="button"
            data-marquee-item=""
            aria-pressed={isSelected}
            onClick={() => toggle(item.id)}
            className={\`relative rounded-lg p-1 text-left text-xs text-slate-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none \${isSelected ? "bg-blue-100 ring-2 ring-blue-500" : "hover:bg-white"}\`}
          >
            <span className="block overflow-hidden rounded-md">{item.preview}</span>
            <span className="mt-1 block truncate">{item.label}</span>
            {isSelected && (
              <span
                aria-hidden="true"
                className="absolute top-2 right-2 grid size-4 place-items-center rounded-full bg-blue-600 text-[10px] text-white"
              >
                ✓
              </span>
            )}
          </button>
        );
      })}
      {box && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute border border-blue-500 bg-blue-500/10"
          style={{ left: box.x, top: box.y, width: box.width, height: box.height }}
        />
      )}
    </div>
  );
}
`;export{e as default};