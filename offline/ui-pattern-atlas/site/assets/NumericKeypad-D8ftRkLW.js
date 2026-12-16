var e=`export interface NumericKeypadProps {
  readonly label: string;
  /** Digits typed so far, e.g. "3000". */
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly maxLength?: number;
  readonly deleteLabel?: string;
}

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9"];
const keyClass =
  "grid h-10 place-items-center rounded-lg bg-slate-100 text-base font-semibold text-slate-900 hover:bg-slate-200 active:bg-slate-300 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none";

/**
 * On-screen number pad. The device keyboard stays closed, and a physical keyboard still works:
 * digits and Backspace do the same while focus is on the pad.
 */
export function NumericKeypad({
  label,
  value,
  onChange,
  maxLength = 7,
  deleteLabel = "지우기",
}: NumericKeypadProps) {
  const add = (digit: string) => {
    if (value.length < maxLength) onChange(value + digit);
  };
  const remove = () => onChange(value.slice(0, -1));
  return (
    <div
      role="group"
      aria-label={label}
      className="grid grid-cols-3 gap-1"
      onKeyDown={(event) => {
        if (event.ctrlKey || event.metaKey || event.altKey) return;
        if (/^[0-9]$/.test(event.key)) add(event.key);
        else if (event.key === "Backspace") {
          event.preventDefault();
          remove();
        }
      }}
    >
      {KEYS.map((digit) => (
        <button key={digit} type="button" onClick={() => add(digit)} className={keyClass}>
          {digit}
        </button>
      ))}
      <button type="button" onClick={() => add("0")} className={\`col-start-2 \${keyClass}\`}>
        0
      </button>
      <button type="button" aria-label={deleteLabel} onClick={remove} className={keyClass}>
        <span aria-hidden="true">←</span>
      </button>
    </div>
  );
}
`;export{e as default};