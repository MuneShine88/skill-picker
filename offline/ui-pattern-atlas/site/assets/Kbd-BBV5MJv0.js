var e=`const KEY_NAMES: Readonly<Record<string, string>> = {
  "⌘": "Command",
  "⇧": "Shift",
  "⌥": "Option",
  "⌃": "Control",
  "↵": "Enter",
};

export interface KbdProps {
  /** Keys pressed together, in order, e.g. ["⌘", "B"] or ["Ctrl", "B"]. */
  readonly keys: readonly string[];
  /** Draw the keys pushed down, e.g. while the shortcut is being pressed. */
  readonly pressed?: boolean;
  readonly className?: string;
}

/**
 * Keys drawn as key caps. A combination is one \`<kbd>\` holding a \`<kbd>\` per key, as the HTML
 * spec suggests. Symbol keys such as ⌘ get their spoken name, because screen readers read the
 * symbol oddly or not at all.
 */
export function Kbd({ keys, pressed = false, className = "" }: KbdProps) {
  return (
    <kbd className={\`inline-flex items-center gap-1 font-sans \${className}\`}>
      {keys.map((key) => {
        const spoken = KEY_NAMES[key];
        return (
          <kbd
            key={key}
            className={\`min-w-6 rounded-md border border-slate-300 bg-white px-1.5 py-0.5 text-center text-xs font-medium text-slate-700 transition \${
              pressed ? "translate-y-px border-b bg-slate-100" : "border-b-2"
            }\`}
          >
            {spoken ? (
              <>
                <span aria-hidden="true">{key}</span>
                <span className="sr-only">{spoken}</span>
              </>
            ) : (
              key
            )}
          </kbd>
        );
      })}
    </kbd>
  );
}
`;export{e as default};