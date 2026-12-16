var e=`export interface DividerProps {
  readonly orientation?: "horizontal" | "vertical";
  /** Short word in the middle of a horizontal line, e.g. "또는" between two ways to sign in. */
  readonly label?: string;
  readonly className?: string;
}

/**
 * Thin line between groups of content. A plain horizontal divider is an \`<hr>\`, which screen
 * readers announce as a separator; a labelled one carries its word as the separator's name.
 * Use it between groups, not between every row: spacing alone often separates well enough.
 */
export function Divider({ orientation = "horizontal", label, className = "" }: DividerProps) {
  if (orientation === "vertical") {
    return (
      <span
        role="separator"
        aria-orientation="vertical"
        className={\`inline-block h-4 w-px shrink-0 self-center bg-slate-200 \${className}\`}
      />
    );
  }
  if (label) {
    return (
      <div
        role="separator"
        aria-label={label}
        className={\`flex items-center gap-3 text-xs text-slate-500 \${className}\`}
      >
        <span className="h-px flex-1 bg-slate-200" />
        <span>{label}</span>
        <span className="h-px flex-1 bg-slate-200" />
      </div>
    );
  }
  return <hr className={\`border-0 border-t border-slate-200 \${className}\`} />;
}
`;export{e as default};