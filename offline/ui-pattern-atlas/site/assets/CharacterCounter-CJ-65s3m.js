var e=`import { useId } from "react";

export interface CharacterCounterProps {
  readonly label: string;
  readonly limit: number;
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly placeholder?: string;
  /** Said when the text is too long. Receives how many characters to cut. */
  readonly overMessage?: (extra: number) => string;
}

/**
 * Field that shows its length against a limit without blocking input. The count is part of the
 * description; only going over the limit is announced.
 */
export function CharacterCounter({
  label,
  limit,
  value,
  onChange,
  placeholder,
  overMessage = (extra) => \`\${extra}자 줄여 주세요\`,
}: CharacterCounterProps) {
  const id = useId();
  const countId = \`\${id}-count\`;
  // Spread counts an emoji as one or a few code points instead of UTF-16 halves.
  const count = [...value].length;
  const extra = count - limit;
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-slate-800">
        {label}
      </label>
      <input
        id={id}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={extra > 0 ? true : undefined}
        aria-describedby={countId}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-500 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none aria-invalid:border-rose-500"
      />
      <div className="flex justify-between gap-2 text-xs">
        <p role="status" className="min-h-4 text-rose-700">
          {extra > 0 ? overMessage(extra) : ""}
        </p>
        <p
          id={countId}
          className={\`tabular-nums \${extra > 0 ? "font-semibold text-rose-700" : "text-slate-600"}\`}
        >
          {count}/{limit}
        </p>
      </div>
    </div>
  );
}
`;export{e as default};