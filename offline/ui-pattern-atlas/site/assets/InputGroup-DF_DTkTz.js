var e=`import { useId, type InputHTMLAttributes, type ReactNode } from "react";

export interface InputGroupProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "prefix" | "className"
> {
  readonly label: string;
  /** Fixed text or a button before the input, e.g. "https://". */
  readonly prefix?: ReactNode;
  /** Fixed text or a button after the input, e.g. "원" or "kg". */
  readonly suffix?: ReactNode;
}

/**
 * A text field with fixed parts attached, such as a unit after the number. The parts are not
 * typed, so people enter only the number, and they are linked to the input with
 * aria-describedby so a screen reader says "12,000, 원".
 */
export function InputGroup({ label, prefix, suffix, ...inputProps }: InputGroupProps) {
  const inputId = useId();
  const prefixId = useId();
  const suffixId = useId();
  const describedBy = [prefix ? prefixId : null, suffix ? suffixId : null]
    .filter(Boolean)
    .join(" ");

  return (
    <div className="space-y-1.5">
      <label htmlFor={inputId} className="block text-sm font-medium text-slate-800">
        {label}
      </label>
      <div className="flex overflow-hidden rounded-lg border border-slate-300 bg-white focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/20">
        {prefix ? (
          <span
            id={prefixId}
            className="flex items-center border-r border-slate-200 bg-slate-50 px-3 text-sm text-slate-500"
          >
            {prefix}
          </span>
        ) : null}
        <input
          id={inputId}
          aria-describedby={describedBy || undefined}
          className="min-w-0 flex-1 px-3 py-2 text-sm text-slate-900 outline-none placeholder:text-slate-400"
          {...inputProps}
        />
        {suffix ? (
          <span
            id={suffixId}
            className="flex items-center border-l border-slate-200 bg-slate-50 px-3 text-sm text-slate-500"
          >
            {suffix}
          </span>
        ) : null}
      </div>
    </div>
  );
}
`;export{e as default};