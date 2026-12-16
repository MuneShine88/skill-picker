var e=`import { useState, type PointerEvent, type ReactNode } from "react";

export interface HoverRevealItem {
  readonly id: string;
  readonly label: string;
  readonly image: ReactNode;
}

export interface HoverRevealProps {
  readonly items: readonly HoverRevealItem[];
  readonly onSelect?: (id: string) => void;
}

interface Shown {
  readonly id: string;
  readonly x: number;
  readonly y: number;
}

/**
 * List of names where pointing at one shows its picture beside the pointer. Focusing a name
 * shows the picture at the end of its row, so keyboard users see the same picture. The list
 * makes sense without the pictures, since touch screens do not hover.
 */
export function HoverReveal({ items, onSelect }: HoverRevealProps) {
  const [shown, setShown] = useState<Shown | null>(null);
  const item = items.find(({ id }) => id === shown?.id);

  function follow(event: PointerEvent<HTMLButtonElement>, id: string) {
    if (event.pointerType === "touch") return;
    const box = event.currentTarget.closest("ul")?.getBoundingClientRect();
    if (box) setShown({ id, x: event.clientX - box.left, y: event.clientY - box.top });
  }

  return (
    <ul className="relative" onPointerLeave={() => setShown(null)}>
      {items.map(({ id, label }) => (
        <li key={id} className="border-b border-slate-200">
          <button
            type="button"
            onPointerMove={(event) => follow(event, id)}
            onFocus={(event) => {
              const row = event.currentTarget;
              setShown({ id, x: row.offsetWidth * 0.6, y: row.offsetTop + row.offsetHeight / 2 });
            }}
            onBlur={() => setShown(null)}
            onClick={() => onSelect?.(id)}
            className={\`block w-full py-3 text-left text-2xl font-bold transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 motion-reduce:transition-none \${shown && shown.id !== id ? "text-slate-500" : "text-slate-900"}\`}
          >
            {label}
          </button>
        </li>
      ))}
      {item && shown ? (
        <li
          aria-hidden="true"
          data-testid="hover-reveal-image"
          style={{ left: shown.x + 16, top: shown.y }}
          className="pointer-events-none absolute z-10 block -translate-y-1/2 overflow-hidden rounded-xl shadow-lg"
        >
          {item.image}
        </li>
      ) : null}
    </ul>
  );
}
`;export{e as default};