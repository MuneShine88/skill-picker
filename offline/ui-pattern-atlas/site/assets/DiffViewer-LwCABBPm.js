var e=`export interface DiffLine {
  readonly id: string;
  readonly kind: "context" | "removed" | "added";
  readonly text: string;
}

export interface DiffViewerProps {
  readonly fileName: string;
  readonly lines: readonly DiffLine[];
  readonly changedOnly?: boolean;
}

const PREFIX: Readonly<Record<DiffLine["kind"], string>> = {
  context: " ",
  removed: "-",
  added: "+",
};

const SR_LABEL: Readonly<Record<DiffLine["kind"], string>> = {
  context: "유지",
  removed: "삭제",
  added: "추가",
};

/**
 * Line-by-line diff viewer highlighting removed and added lines with clear +/- markers
 * and screen-reader labels so changes are never conveyed by color alone.
 */
export function DiffViewer({ fileName, lines, changedOnly = false }: DiffViewerProps) {
  const visible = changedOnly ? lines.filter((line) => line.kind !== "context") : lines;

  return (
    <section
      aria-label={\`변경 비교: \${fileName}\`}
      className="w-full max-w-sm overflow-hidden rounded-xl border border-slate-200 bg-white"
    >
      <header className="border-b border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700">
        {fileName}
      </header>
      <ol className="divide-y divide-slate-100 font-mono text-xs">
        {visible.map((line) => (
          <li
            key={line.id}
            className={\`flex gap-2 px-3 py-1.5 \${
              line.kind === "added"
                ? "bg-emerald-50 text-emerald-900"
                : line.kind === "removed"
                  ? "bg-rose-50 text-rose-900"
                  : "text-slate-600"
            }\`}
          >
            <span aria-hidden="true" className="w-3 shrink-0 font-bold select-none">
              {PREFIX[line.kind]}
            </span>
            <span className="sr-only">{SR_LABEL[line.kind]}: </span>
            <span className="min-w-0 truncate">{line.text}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
`;export{e as default};