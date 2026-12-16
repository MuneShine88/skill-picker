var e=`import { useId, type InputHTMLAttributes } from "react";

export interface PlaceholderFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "id" | "className" | "placeholder"
> {
  readonly label: string;
  /** Example of what to type. It disappears as soon as the field has a value. */
  readonly example: string;
}

/** Field with an example inside. The label stays above, because the example does not. */
export function PlaceholderField({ label, example, ...inputProps }: PlaceholderFieldProps) {
  const id = useId();
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-slate-800">
        {label}
      </label>
      <input
        {...inputProps}
        id={id}
        placeholder={example}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-500 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
      />
    </div>
  );
}
`;export{e as default};