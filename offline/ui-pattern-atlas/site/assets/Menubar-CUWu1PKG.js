var e=`import { useEffect, useRef, useState, type KeyboardEvent } from "react";

export interface MenubarItem {
  readonly label: string;
  readonly shortcut?: string;
  readonly onSelect: () => void;
}

export interface MenubarMenu {
  readonly label: string;
  readonly items: readonly MenubarItem[];
}

export interface MenubarProps {
  readonly label: string;
  readonly menus: readonly MenubarMenu[];
}

/**
 * A row of menus across the top of a desktop app, as in 파일 · 편집 · 보기. It follows the
 * WAI-ARIA menubar pattern: one Tab stop, ← → between menus, ↓ to open, Escape to close, and
 * once a menu is open, pointing at another menu opens that one instead.
 */
export function Menubar({ label, menus }: MenubarProps) {
  const [open, setOpen] = useState<number | null>(null);
  const [active, setActive] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const topRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const focusFirstItem = useRef(false);

  useEffect(() => {
    if (open === null || !focusFirstItem.current) return;
    focusFirstItem.current = false;
    focusFirstMenuItem();
  }, [open]);

  useEffect(() => {
    if (open === null) return;
    const closeOutside = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(null);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  function focusTop(index: number) {
    const next = (index + menus.length) % menus.length;
    setActive(next);
    topRefs.current[next]?.focus();
    return next;
  }

  function focusFirstMenuItem() {
    rootRef.current?.querySelector<HTMLElement>('[role="menu"] [role="menuitem"]')?.focus();
  }

  function openMenu(index: number, withKeyboard: boolean) {
    // Already open (say, after a click): the effect below will not run again, so move focus now.
    if (withKeyboard && open === index) {
      focusFirstMenuItem();
      return;
    }
    focusFirstItem.current = withKeyboard;
    setActive(index);
    setOpen(index);
  }

  function close() {
    setOpen(null);
    topRefs.current[active]?.focus();
  }

  function handleTopKey(event: KeyboardEvent, index: number) {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      const next = focusTop(index + (event.key === "ArrowRight" ? 1 : -1));
      if (open !== null) openMenu(next, false);
    } else if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openMenu(index, true);
    }
  }

  function handleMenuKey(event: KeyboardEvent<HTMLUListElement>, index: number) {
    const items = [...event.currentTarget.querySelectorAll<HTMLElement>('[role="menuitem"]')];
    const current = items.indexOf(document.activeElement as HTMLElement);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      items[(current + step + items.length) % items.length]?.focus();
    } else if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      const next = (index + (event.key === "ArrowRight" ? 1 : -1) + menus.length) % menus.length;
      openMenu(next, true);
    } else if (event.key === "Escape") {
      event.preventDefault();
      close();
    }
  }

  return (
    <div
      ref={rootRef}
      role="menubar"
      aria-label={label}
      className="flex gap-0.5 border-b border-slate-200 bg-white px-1 py-1"
    >
      {menus.map((menu, index) => (
        <div key={menu.label} className="relative">
          <button
            ref={(element) => {
              topRefs.current[index] = element;
            }}
            type="button"
            role="menuitem"
            aria-haspopup="menu"
            aria-expanded={open === index}
            tabIndex={active === index ? 0 : -1}
            onClick={() => (open === index ? setOpen(null) : openMenu(index, false))}
            onPointerEnter={() => {
              if (open !== null && open !== index) openMenu(index, false);
            }}
            onKeyDown={(event) => handleTopKey(event, index)}
            className="rounded-md px-2.5 py-1 text-sm text-slate-800 hover:bg-slate-100 aria-expanded:bg-slate-100"
          >
            {menu.label}
          </button>
          {open === index ? (
            <ul
              role="menu"
              aria-label={menu.label}
              onKeyDown={(event) => handleMenuKey(event, index)}
              className="absolute top-full left-0 z-10 mt-1 min-w-36 rounded-lg border border-slate-200 bg-white py-1 shadow-lg"
            >
              {menu.items.map((item) => (
                <li key={item.label} role="none">
                  <button
                    type="button"
                    role="menuitem"
                    tabIndex={-1}
                    onClick={() => {
                      item.onSelect();
                      close();
                    }}
                    className="flex w-full items-center justify-between gap-4 px-3 py-1.5 text-left text-sm text-slate-800 hover:bg-slate-100 focus:bg-slate-100 focus:outline-none"
                  >
                    {item.label}
                    {item.shortcut ? (
                      <span className="text-xs text-slate-400">{item.shortcut}</span>
                    ) : null}
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ))}
    </div>
  );
}
`;export{e as default};