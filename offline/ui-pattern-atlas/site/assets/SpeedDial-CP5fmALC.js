var e=`import { useEffect, useId, useRef, useState, type ReactNode } from "react";

export interface SpeedDialAction {
  readonly label: string;
  readonly icon: ReactNode;
  readonly onSelect: () => void;
}

export interface SpeedDialProps {
  /** Name of the main button, e.g. "만들기". */
  readonly label: string;
  readonly actions: readonly SpeedDialAction[];
}

/**
 * A floating button that fans out a few related actions above it. Each action shows its label,
 * the main button turns into a close button, and Escape or picking an action folds it back and
 * returns focus to the main button.
 */
export function SpeedDial({ label, actions }: SpeedDialProps) {
  const [open, setOpen] = useState(false);
  const listId = useId();
  const mainRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (open) listRef.current?.querySelector("button")?.focus();
  }, [open]);

  function close() {
    setOpen(false);
    mainRef.current?.focus();
  }

  return (
    <div
      className="flex flex-col items-end gap-3"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) close();
      }}
    >
      {open ? (
        <ul ref={listRef} id={listId} className="flex flex-col items-end gap-2">
          {actions.map((action) => (
            <li key={action.label}>
              <button
                type="button"
                onClick={() => {
                  action.onSelect();
                  close();
                }}
                className="flex items-center gap-2"
              >
                <span className="rounded-md bg-slate-900 px-2 py-1 text-xs text-white">
                  {action.label}
                </span>
                <span
                  aria-hidden="true"
                  className="grid size-10 place-items-center rounded-full border border-slate-200 bg-white text-slate-700 shadow"
                >
                  {action.icon}
                </span>
              </button>
            </li>
          ))}
        </ul>
      ) : null}
      <button
        ref={mainRef}
        type="button"
        aria-label={label}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => (open ? close() : setOpen(true))}
        className="grid size-14 place-items-center rounded-full bg-blue-600 text-white shadow-lg"
      >
        <span
          aria-hidden="true"
          className={\`text-3xl leading-none transition-transform \${open ? "rotate-45" : ""}\`}
        >
          +
        </span>
      </button>
    </div>
  );
}
`;export{e as default};