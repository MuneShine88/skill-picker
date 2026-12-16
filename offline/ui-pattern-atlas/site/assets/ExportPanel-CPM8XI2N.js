var e=`import { useId, useState } from "react";

export interface ExportPanelProps {
  /** What will be exported, e.g. "11월 주문 내역". */
  readonly title: string;
  readonly formats: readonly string[];
  readonly formatLabel: string;
  readonly exportLabel: string;
  readonly onExport: (format: string) => void;
}

/** Says what is exported, asks for the format and hands the choice to \`onExport\`. */
export function ExportPanel({
  title,
  formats,
  formatLabel,
  exportLabel,
  onExport,
}: ExportPanelProps) {
  const name = useId();
  const [format, setFormat] = useState(formats[0] ?? "");
  return (
    <div className="grid gap-3">
      <p className="text-sm font-semibold text-slate-900">{title}</p>
      <fieldset className="flex gap-4 text-sm text-slate-800">
        <legend className="mb-1 text-xs text-slate-600">{formatLabel}</legend>
        {formats.map((option) => (
          <label key={option} className="flex items-center gap-1.5 py-1">
            <input
              type="radio"
              name={name}
              checked={format === option}
              onChange={() => setFormat(option)}
              className="size-4 accent-blue-600"
            />
            {option}
          </label>
        ))}
      </fieldset>
      <button
        type="button"
        onClick={() => onExport(format)}
        className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
      >
        {exportLabel}
      </button>
    </div>
  );
}
`;export{e as default};