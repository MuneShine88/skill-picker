var e=`/**
 * Digits 0–9 plus two blank keys in an order set by \`seed\`. The same seed always gives the
 * same layout, so a new seed is what reshuffles the keypad.
 */
export function shuffleKeys(seed: number): readonly string[] {
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "", ""];
  let state = (seed % 2147483646) + 1;
  for (let index = keys.length - 1; index > 0; index--) {
    state = (state * 16807) % 2147483647;
    const swap = state % (index + 1);
    const held = keys[index] ?? "";
    keys[index] = keys[swap] ?? "";
    keys[swap] = held;
  }
  return keys;
}

export interface SecureKeypadProps {
  readonly label: string;
  readonly value: string;
  readonly onChange: (value: string) => void;
  /** Twelve keys from \`shuffleKeys\`; "" is a blank key. */
  readonly keys: readonly string[];
  readonly onShuffle: () => void;
  readonly length?: number;
  readonly shuffleLabel?: string;
  readonly deleteLabel?: string;
  /** Spoken progress, e.g. (2, 4) → "4자리 중 2자리 입력". */
  readonly progressLabel?: (count: number, length: number) => string;
  readonly disabled?: boolean;
}

/**
 * A keypad whose digits sit in a shuffled order, so the spots someone taps say nothing about the
 * password. The blank keys keep the grid full, and the shuffle button lays the digits out again.
 */
export function SecureKeypad({
  label,
  value,
  onChange,
  keys,
  onShuffle,
  length = 4,
  shuffleLabel = "재배열",
  deleteLabel = "지우기",
  progressLabel = (count, total) => \`\${total}자리 중 \${count}자리 입력\`,
  disabled = false,
}: SecureKeypadProps) {
  const key = "h-10 rounded-md text-base font-medium";

  return (
    <div className="space-y-4">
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
      <div className="grid grid-cols-3 gap-1.5">
        {keys.map((digit, index) =>
          digit === "" ? (
            <span key={\`blank-\${index}\`} aria-hidden="true" className={\`\${key} bg-slate-100\`} />
          ) : (
            <button
              key={digit}
              type="button"
              disabled={disabled || value.length >= length}
              onClick={() => onChange(value + digit)}
              className={\`\${key} bg-slate-100 text-slate-900 hover:bg-slate-200 disabled:opacity-40\`}
            >
              {digit}
            </button>
          ),
        )}
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        <button
          type="button"
          disabled={disabled}
          onClick={onShuffle}
          className={\`\${key} border border-slate-300 text-sm text-slate-700 hover:bg-slate-50 disabled:opacity-40\`}
        >
          {shuffleLabel}
        </button>
        <button
          type="button"
          disabled={disabled}
          aria-label={deleteLabel}
          onClick={() => onChange(value.slice(0, -1))}
          className={\`\${key} border border-slate-300 text-slate-700 hover:bg-slate-50 disabled:opacity-40\`}
        >
          ⌫
        </button>
      </div>
    </div>
  );
}
`;export{e as default};