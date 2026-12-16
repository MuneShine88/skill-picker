var e=`export interface ContextItem {
  readonly id: string;
  readonly label: string;
  readonly kind: "file" | "memory";
}

export interface ContextPillBarProps {
  readonly items: readonly ContextItem[];
  readonly onRemove: (id: string) => void;
  readonly onRestore?: () => void;
  readonly hasRemoved?: boolean;
}

/**
 * Displays the files and memories currently included in an AI prompt as removable chips so
 * users can inspect and prune context before sending a message.
 */
export function ContextPillBar({
  items,
  onRemove,
  onRestore,
  hasRemoved = false,
}: ContextPillBarProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>참조 중 {items.length}개</span>
        {hasRemoved && onRestore ? (
          <button
            type="button"
            onClick={onRestore}
            className="text-blue-700 underline-offset-2 hover:underline focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
          >
            되살리기
          </button>
        ) : null}
      </div>

      <ul aria-label="참조 컨텍스트" className="flex flex-wrap gap-1.5">
        {items.map((item) => (
          <li
            key={item.id}
            className={\`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium \${
              item.kind === "memory"
                ? "border-violet-200 bg-violet-50 text-violet-900"
                : "border-slate-200 bg-slate-50 text-slate-800"
            }\`}
          >
            <span>{item.label}</span>
            <button
              type="button"
              aria-label={\`\${item.label} 제외\`}
              onClick={() => onRemove(item.id)}
              className="ml-0.5 rounded-full px-1 text-slate-500 hover:bg-black/5 hover:text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"
            >
              ×
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
`;export{e as default};