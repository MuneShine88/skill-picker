var e=`import { useEffect, useRef, useState } from "react";

export interface InlineEditProps {
  readonly label: string;
  readonly value: string;
  readonly onSave: (nextValue: string) => void;
}

/**
 * Click-to-edit text control that switches seamlessly from static text to an input in place.
 * Saves on Enter or blur, cancels on Escape, and restores focus to the trigger button. Keys
 * pressed while an IME is still composing a character are left to the IME.
 */
export function InlineEdit({ label, value, onSave }: InlineEditProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (editing) inputRef.current?.select();
  }, [editing]);

  const commit = () => {
    const trimmed = draft.trim();
    if (trimmed) onSave(trimmed);
    else setDraft(value);
    setEditing(false);
    queueMicrotask(() => buttonRef.current?.focus());
  };

  const cancel = () => {
    setDraft(value);
    setEditing(false);
    queueMicrotask(() => buttonRef.current?.focus());
  };

  if (editing) {
    return (
      <input
        ref={inputRef}
        type="text"
        aria-label={label}
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={commit}
        onKeyDown={(event) => {
          // Enter and Escape during IME composition (e.g. Korean) only finish the syllable.
          if (event.nativeEvent.isComposing) return;
          if (event.key === "Enter") {
            event.preventDefault();
            commit();
          } else if (event.key === "Escape") {
            event.preventDefault();
            cancel();
          }
        }}
        className="w-full rounded-md border border-blue-500 bg-white px-2 py-1 text-sm font-semibold text-slate-900 focus:ring-2 focus:ring-blue-200 focus:outline-none"
      />
    );
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      aria-label={\`\${label}: \${value} (클릭해 수정)\`}
      onClick={() => {
        setDraft(value);
        setEditing(true);
      }}
      className="group flex w-full items-center justify-between rounded-md px-2 py-1 text-left text-sm font-semibold text-slate-900 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
    >
      <span className="truncate">{value}</span>
      <span className="ml-2 text-xs font-normal text-slate-400 group-hover:text-slate-600">
        수정
      </span>
    </button>
  );
}
`;export{e as default};