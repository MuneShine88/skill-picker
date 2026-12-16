var e=`import { useId, type InputHTMLAttributes } from "react";

export interface HelperTextFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "id" | "className" | "aria-describedby"
> {
  readonly label: string;
  /** Rule or reason that stays in view while the person types. */
  readonly helper: string;
}

/**
 * Field whose helper text stays below it. It is linked with aria-describedby, so it is read
 * after the label when the field gets focus.
 */
export function HelperTextField({ label, helper, ...inputProps }: HelperTextFieldProps) {
  const id = useId();
  const helperId = \`\${id}-helper\`;
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-slate-800">
        {label}
      </label>
      <input
        {...inputProps}
        id={id}
        aria-describedby={helperId}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
      />
      <p id={helperId} className="text-xs text-slate-600">
        {helper}
      </p>
    </div>
  );
}
`;export{e as default};