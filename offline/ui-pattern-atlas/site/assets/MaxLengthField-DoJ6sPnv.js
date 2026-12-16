var e=`import { useId } from "react";

export interface MaxLengthFieldProps {
  readonly label: string;
  readonly maxLength: number;
  readonly value: string;
  readonly onChange: (value: string) => void;
  readonly placeholder?: string;
  /** States the limit before typing. */
  readonly hint?: string;
  /** Replaces the hint once nothing more can be typed. */
  readonly reachedHint?: string;
}

/** Field that takes no more than \`maxLength\` characters and says so before and at the limit. */
export function MaxLengthField({
  label,
  maxLength,
  value,
  onChange,
  placeholder,
  hint = \`\${maxLength}자까지 쓸 수 있어요\`,
  reachedHint = \`\${maxLength}자를 모두 썼어요\`,
}: MaxLengthFieldProps) {
  const id = useId();
  const hintId = \`\${id}-hint\`;
  const reached = value.length >= maxLength;
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-slate-800">
        {label}
      </label>
      <input
        id={id}
        value={value}
        maxLength={maxLength}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        aria-describedby={hintId}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-500 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
      />
      <p
        id={hintId}
        role="status"
        className={\`text-xs \${reached ? "font-semibold text-slate-900" : "text-slate-600"}\`}
      >
        {reached ? reachedHint : hint}
      </p>
    </div>
  );
}
`;export{e as default};