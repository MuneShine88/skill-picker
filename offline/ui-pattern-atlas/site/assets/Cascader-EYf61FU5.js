var e=`import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

export interface CascaderOption {
  readonly value: string;
  readonly label: string;
  readonly children?: readonly CascaderOption[];
}

export interface CascaderProps {
  readonly label: string;
  readonly placeholder: string;
  /** Name of each column, e.g. ["시·도", "구·군"]. */
  readonly levelLabels: readonly string[];
  readonly options: readonly CascaderOption[];
  /** Picked values from the top level down, e.g. ["seoul", "mapo"]. */
  readonly value: readonly string[];
  readonly onChange: (path: readonly string[]) => void;
}

function columnsFor(options: readonly CascaderOption[], path: readonly string[]) {
  const columns: (readonly CascaderOption[])[] = [options];
  for (const value of path) {
    const children = columns.at(-1)?.find((option) => option.value === value)?.children;
    if (!children) break;
    columns.push(children);
  }
  return columns;
}

function labelsFor(options: readonly CascaderOption[], path: readonly string[]) {
  return columnsFor(options, path).flatMap(
    (column, level) => column.find((option) => option.value === path[level])?.label ?? [],
  );
}

/**
 * Nested choice where each pick opens the next column, such as region → district. Only the
 * last level is a value; the panel closes once it is picked. Arrow keys move within a column,
 * → and ← move between columns, and Escape closes the panel and returns focus to the button.
 */
export function Cascader({
  label,
  placeholder,
  levelLabels,
  options,
  value,
  onChange,
}: CascaderProps) {
  const [open, setOpen] = useState(false);
  const [activePath, setActivePath] = useState<readonly string[]>(value);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const focusLevel = useRef<number | null>(null);
  const labelId = useId();
  const valueId = useId();
  const panelId = useId();
  const columns = columnsFor(options, activePath);
  const picked = labelsFor(options, value);

  useEffect(() => {
    if (focusLevel.current === null) return;
    const column =
      rootRef.current?.querySelectorAll<HTMLElement>("[data-level]")[focusLevel.current];
    const target =
      column?.querySelector<HTMLElement>('[aria-pressed="true"]') ??
      column?.querySelector<HTMLElement>("button");
    target?.focus();
    focusLevel.current = null;
  });

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    return () => document.removeEventListener("pointerdown", closeOutside);
  }, [open]);

  function close() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  function pick(level: number, option: CascaderOption) {
    const path = [...activePath.slice(0, level), option.value];
    if (option.children?.length) {
      setActivePath(path);
      focusLevel.current = level + 1;
      return;
    }
    onChange(path);
    close();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>, level: number) {
    const buttons = [...event.currentTarget.querySelectorAll("button")];
    const index = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      buttons[(index + step + buttons.length) % buttons.length]?.focus();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      const option = columns[level]?.[index];
      if (option?.children?.length) pick(level, option);
    } else if (event.key === "ArrowLeft" && level > 0) {
      event.preventDefault();
      focusLevel.current = level - 1;
      setActivePath((current) => current.slice(0, level));
    }
  }

  return (
    <div
      ref={rootRef}
      className="relative w-full"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.stopPropagation();
          close();
        }
      }}
    >
      <span id={labelId} className="text-sm font-medium text-slate-800">
        {label}
      </span>
      <button
        ref={triggerRef}
        type="button"
        aria-labelledby={\`\${labelId} \${valueId}\`}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => {
          if (open) return close();
          setActivePath(value);
          setOpen(true);
          focusLevel.current = 0;
        }}
        className="mt-1.5 flex w-full items-center justify-between rounded-lg border border-slate-300 bg-white px-3 py-2 text-left text-sm"
      >
        <span id={valueId} className={picked.length ? "text-slate-900" : "text-slate-400"}>
          {picked.length ? picked.join(" ") : placeholder}
        </span>
        <span aria-hidden="true" className="text-slate-400">
          ▾
        </span>
      </button>
      {open ? (
        <div
          id={panelId}
          role="group"
          aria-label={label}
          className="absolute top-full left-0 z-10 mt-1 flex w-full divide-x divide-slate-100 rounded-lg border border-slate-200 bg-white shadow-lg"
        >
          {columns.map((column, level) => (
            <div
              key={levelLabels[level] ?? level}
              role="group"
              aria-label={levelLabels[level]}
              data-level={level}
              onKeyDown={(event) => handleKeyDown(event, level)}
              className="flex flex-1 flex-col py-1"
            >
              {column.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={activePath[level] === option.value}
                  onClick={() => pick(level, option)}
                  className="flex items-center justify-between px-3 py-2 text-left text-sm text-slate-800 hover:bg-slate-50 aria-pressed:bg-blue-50 aria-pressed:font-medium aria-pressed:text-blue-700"
                >
                  {option.label}
                  {option.children?.length ? (
                    <span aria-hidden="true" className="text-slate-400">
                      ›
                    </span>
                  ) : null}
                </button>
              ))}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
`;export{e as default};