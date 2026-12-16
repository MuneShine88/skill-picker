var e=`const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "", "0", "delete"] as const;

export interface PinPadProps {
  readonly label: string;
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly length?: number;
  readonly deleteLabel?: string;
  /** Spoken progress, e.g. (3, 6) → "6자리 중 3자리 입력". */
  readonly progressLabel?: (count: number, length: number) => string;
  readonly disabled?: boolean;
}

/**
 * A short numeric password entered on an on-screen keypad, shown as filled dots. The keypad has
 * a fixed layout so it can be learned by touch; the dots are decorative and the count is
 * announced in words through a live region.
 */
export function PinPad({
  label,
  value,
  onChange,
  length = 6,
  deleteLabel = "지우기",
  progressLabel = (count, total) => \`\${total}자리 중 \${count}자리 입력\`,
  disabled = false,
}: PinPadProps) {
  function press(key: (typeof KEYS)[number]) {
    if (key === "delete") onChange(value.slice(0, -1));
    else if (value.length < length) onChange(value + key);
  }

  return (
    <div className="space-y-5">
      <p className="text-center text-sm font-medium text-slate-800">{label}</p>
      <div className="flex justify-center gap-3" aria-hidden="true">
        {Array.from({ length }, (_, index) => (
          <span
            key={index}
            className={\`size-3 rounded-full \${index < value.length ? "bg-slate-900" : "bg-slate-200"}\`}
          />
        ))}
      </div>
      <p aria-live="polite" className="sr-only">
        {progressLabel(value.length, length)}
      </p>
      <div className="grid grid-cols-3 gap-1">
        {KEYS.map((key, index) =>
          key === "" ? (
            <span key={index} />
          ) : (
            <button
              key={key}
              type="button"
              disabled={disabled}
              aria-label={key === "delete" ? deleteLabel : undefined}
              onClick={() => press(key)}
              className="h-11 rounded-lg text-lg font-medium text-slate-900 hover:bg-slate-100 active:bg-slate-200 disabled:opacity-40"
            >
              {key === "delete" ? "⌫" : key}
            </button>
          ),
        )}
      </div>
    </div>
  );
}
`;export{e as default};