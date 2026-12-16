var e=`import type { ButtonHTMLAttributes } from "react";

export interface CloseButtonProps extends Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  "aria-label" | "children" | "className" | "type"
> {
  /** What it closes, e.g. "쿠폰 안내 닫기". */
  readonly label: string;
}

/** X button with a spoken name and a 40×40 press area around a small icon. */
export function CloseButton({ label, ...props }: CloseButtonProps) {
  return (
    <button
      {...props}
      type="button"
      aria-label={label}
      className="grid size-10 shrink-0 place-items-center rounded-full text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none active:bg-slate-200"
    >
      <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4">
        <path
          d="m3 3 10 10m0-10L3 13"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );
}
`;export{e as default};