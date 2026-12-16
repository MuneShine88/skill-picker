var e=`import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";

export interface PlaybackSpeedMenuProps {
  readonly label: string;
  readonly value: number;
  readonly onChange: (speed: number) => void;
  readonly speeds?: readonly number[];
  /** 1 → "보통", 1.5 → "1.5배". */
  readonly formatSpeed: (speed: number) => string;
}

/**
 * A menu button for playback speed. The options are menu radio items, so the current speed is
 * read as checked; arrow keys move between them and Escape closes the menu.
 */
export function PlaybackSpeedMenu({
  label,
  value,
  onChange,
  speeds = [0.5, 0.75, 1, 1.25, 1.5, 2],
  formatSpeed,
}: PlaybackSpeedMenuProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const items = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (open) items.current[Math.max(speeds.indexOf(value), 0)]?.focus();
  }, [open, speeds, value]);

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const index = items.current.findIndex((item) => item === document.activeElement);
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      const step = event.key === "ArrowDown" ? 1 : -1;
      items.current[(index + step + speeds.length) % speeds.length]?.focus();
    } else if (event.key === "Escape") {
      close();
    }
  }

  return (
    <div className="relative inline-block">
      <button
        ref={trigger}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => setOpen(!open)}
        className="flex h-9 items-center gap-1.5 rounded-md border border-slate-300 px-3 text-sm text-slate-800 hover:bg-slate-50"
      >
        <span className="text-slate-500">{label}</span>
        <span className="font-medium">{formatSpeed(value)}</span>
      </button>
      {open ? (
        <div
          id={id}
          role="menu"
          aria-label={label}
          onKeyDown={handleKeyDown}
          className="absolute right-0 bottom-full z-10 mb-1 w-32 rounded-lg border border-slate-200 bg-white p-1 shadow-lg"
        >
          {speeds.map((speed, index) => (
            <button
              key={speed}
              ref={(element) => {
                items.current[index] = element;
              }}
              type="button"
              role="menuitemradio"
              aria-checked={speed === value}
              tabIndex={-1}
              onClick={() => {
                onChange(speed);
                close();
              }}
              className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-sm text-slate-800 hover:bg-slate-100 focus:bg-slate-100 focus:outline-none"
            >
              {formatSpeed(speed)}
              {speed === value ? <span aria-hidden="true">✓</span> : null}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
`;export{e as default};