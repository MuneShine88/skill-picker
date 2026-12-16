var e=`import { useEffect, useRef, type ReactNode, type KeyboardEvent } from "react";

export interface ShortcutEntry {
  readonly keys: readonly string[];
  readonly description: string;
}

export interface KeyboardShortcutsModalProps {
  readonly open: boolean;
  readonly shortcuts: readonly ShortcutEntry[];
  readonly closeLabel?: string;
  readonly children?: ReactNode;
  readonly onClose: () => void;
}

const FOCUSABLE =
  'button:not(:disabled), [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

/**
 * Keyboard shortcut reference sheet opened with \`?\` or a help button, grouping key chords
 * in semantic \`<kbd>\` tags so power users can learn shortcuts without leaving their task.
 * Opening moves focus into the sheet, Tab stays inside it, Escape closes it, and focus
 * returns to whatever opened it.
 */
export function KeyboardShortcutsModal({
  open,
  shortcuts,
  onClose,
  children,
  closeLabel = "닫기",
}: KeyboardShortcutsModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    dialogRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus();
    return () => {
      if (opener?.isConnected) opener.focus();
    };
  }, [open]);

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
      return;
    }
    if (event.key !== "Tab") return;
    const items = [...(dialogRef.current?.querySelectorAll<HTMLElement>(FOCUSABLE) ?? [])];
    const first = items[0];
    const last = items.at(-1);
    if (!first || !last) return;
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  if (!open) return null;

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="단축키 안내"
      onKeyDown={handleKeyDown}
      className="w-full max-w-xs rounded-2xl border border-slate-200 bg-white p-4 shadow-lg"
    >
      <header className="mb-3 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-900">단축키 안내</h3>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md px-2 py-0.5 text-xs text-slate-600 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
        >
          {closeLabel}
        </button>
      </header>
      <dl className="divide-y divide-slate-100 text-xs">
        {shortcuts.map((item) => (
          <div key={item.description} className="flex items-center justify-between py-2">
            <dt className="text-slate-700">{item.description}</dt>
            <dd className="flex items-center gap-1">
              {item.keys.map((key) => (
                <kbd
                  key={key}
                  className="rounded border border-slate-300 bg-slate-50 px-1.5 py-0.5 font-mono text-[11px] text-slate-800"
                >
                  {key}
                </kbd>
              ))}
            </dd>
          </div>
        ))}
      </dl>
      {children}
    </div>
  );
}
`;export{e as default};