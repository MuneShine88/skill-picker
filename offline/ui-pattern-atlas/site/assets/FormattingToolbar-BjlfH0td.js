var e=`export type FormatKey = "bold" | "italic" | "code";

export interface FormattingToolbarProps {
  readonly active: Readonly<Record<FormatKey, boolean>>;
  readonly onToggle: (format: FormatKey) => void;
}

const FORMATS: readonly {
  readonly key: FormatKey;
  readonly short: string;
  readonly label: string;
}[] = [
  { key: "bold", short: "B", label: "굵게" },
  { key: "italic", short: "I", label: "기울임" },
  { key: "code", short: "</>", label: "코드" },
];

/**
 * Compact floating formatting toolbar (bubble menu) that surfaces text styling toggles
 * right beside selected text without cluttering the editor header.
 */
export function FormattingToolbar({ active, onToggle }: FormattingToolbarProps) {
  return (
    <div
      role="toolbar"
      aria-label="텍스트 서식"
      className="inline-flex items-center gap-0.5 rounded-lg border border-slate-200 bg-slate-900 p-1 text-white shadow-sm"
    >
      {FORMATS.map((item) => (
        <button
          key={item.key}
          type="button"
          aria-label={item.label}
          aria-pressed={active[item.key]}
          onClick={() => onToggle(item.key)}
          className={\`rounded px-2 py-1 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:outline-none \${
            active[item.key] ? "bg-blue-600 text-white" : "text-slate-200 hover:bg-slate-800"
          }\`}
        >
          {item.short}
        </button>
      ))}
    </div>
  );
}
`;export{e as default};