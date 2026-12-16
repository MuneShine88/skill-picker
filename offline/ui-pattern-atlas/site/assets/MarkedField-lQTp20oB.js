var e=`import { useId, type InputHTMLAttributes, type Ref } from "react";

export interface MarkedFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "id" | "className"
> {
  readonly label: string;
  readonly error?: string;
  readonly requiredLabel?: string;
  readonly optionalLabel?: string;
  /** Lets the form move focus here when the value is missing. */
  readonly ref?: Ref<HTMLInputElement>;
}

/**
 * Field that says in its label whether it must be filled. The mark is text, so it does not rely
 * on colour or an asterisk, and a required field also gets \`required\`.
 */
export function MarkedField({
  label,
  error,
  required,
  requiredLabel = "필수",
  optionalLabel = "선택",
  ...inputProps
}: MarkedFieldProps) {
  const id = useId();
  const errorId = \`\${id}-error\`;
  return (
    <div className="grid gap-1">
      <label htmlFor={id} className="text-sm font-medium text-slate-800">
        {label}{" "}
        <span className={\`text-xs font-normal \${required ? "text-rose-700" : "text-slate-500"}\`}>
          ({required ? requiredLabel : optionalLabel})
        </span>
      </label>
      <input
        {...inputProps}
        id={id}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-900 placeholder:text-slate-500 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none aria-invalid:border-rose-500"
      />
      {error ? (
        <p id={errorId} className="text-xs text-rose-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}
`;export{e as default};