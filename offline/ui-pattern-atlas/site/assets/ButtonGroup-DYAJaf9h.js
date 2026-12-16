var e=`import type { ReactNode } from "react";

export interface ButtonGroupProps {
  /** What the buttons are for together, e.g. "달 이동". */
  readonly label: string;
  readonly children: ReactNode;
}

/**
 * Related buttons joined into one block, so they read as a set. Each button keeps its own
 * action; the group only lays them out and names the set with role="group". For a choice
 * where one stays pressed, use a segmented control instead.
 */
export function ButtonGroup({ label, children }: ButtonGroupProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex divide-x divide-slate-300 overflow-hidden rounded-lg border border-slate-300 bg-white [&>button]:px-3 [&>button]:py-1.5 [&>button]:text-sm [&>button]:text-slate-800 [&>button]:hover:bg-slate-50 [&>button]:focus-visible:relative [&>button]:focus-visible:outline-2 [&>button]:focus-visible:outline-blue-600"
    >
      {children}
    </div>
  );
}
`;export{e as default};