var e=`import { useState, type ReactNode } from "react";

export interface ImageAccordionItem {
  readonly id: string;
  readonly label: string;
  /** The picture: fills the panel and is cropped when the panel is narrow. */
  readonly image: ReactNode;
}

export interface ImageAccordionProps {
  /** Name of the whole group, e.g. "서울 산책 코스". */
  readonly label: string;
  readonly items: readonly ImageAccordionItem[];
  readonly initialId?: string;
}

/**
 * Row of tall pictures where one is wide and the rest are strips. Pointing at, focusing or
 * pressing a strip widens it. Each picture is a button, so it works by touch and keyboard, and
 * its name is there even while the strip is too narrow to show it.
 */
export function ImageAccordion({ label, items, initialId }: ImageAccordionProps) {
  const [openId, setOpenId] = useState(initialId ?? items[0]?.id);
  return (
    <div role="group" aria-label={label} className="flex h-48 gap-2">
      {items.map((item) => {
        const open = item.id === openId;
        return (
          <button
            key={item.id}
            type="button"
            aria-label={item.label}
            aria-expanded={open}
            onPointerEnter={(event) => {
              if (event.pointerType !== "touch") setOpenId(item.id);
            }}
            onFocus={() => setOpenId(item.id)}
            onClick={() => setOpenId(item.id)}
            style={{ flexGrow: open ? 5 : 1 }}
            className="relative min-w-0 basis-0 overflow-hidden rounded-xl transition-[flex-grow] duration-300 ease-out focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none motion-reduce:transition-none"
          >
            <span aria-hidden="true" className="absolute inset-0">
              {item.image}
            </span>
            <span
              aria-hidden="true"
              className={\`absolute bottom-2 left-2 rounded-md bg-black/60 px-2 py-1 text-sm whitespace-nowrap text-white transition-opacity duration-200 motion-reduce:transition-none \${open ? "opacity-100" : "opacity-0"}\`}
            >
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
`;export{e as default};