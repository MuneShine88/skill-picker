var e=`import { useId, type InputHTMLAttributes } from "react";

export interface LabeledFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "id" | "className"
> {
  readonly label: string;
}

/**
 * Field with a visible label tied to it, so pressing the label focuses or toggles the field.
 * The label goes above a text field and beside a checkbox or radio.
 */
export function LabeledField({ label, type = "text", ...inputProps }: LabeledFieldProps) {
  const id = useId();
  if (type === "checkbox" || type === "radio") {
    return (
      <div className="flex items-center gap-2">
        <input {...inputProps} id={id} type={type} className="size-4 accent-blue-600" />
        <label htmlFor={id} className="py-1 text-sm text-slate-800">
          {label}
        </label>
      </div>
    );
  }
  return (
    <div className="grid gap-1.5">
      <label htmlFor={id} className="text-sm font-medium text-slate-800">
        {label}
      </label>
      <input
        {...inputProps}
        id={id}
        type={type}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-500 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"
      />
    </div>
  );
}
`;export{e as default};