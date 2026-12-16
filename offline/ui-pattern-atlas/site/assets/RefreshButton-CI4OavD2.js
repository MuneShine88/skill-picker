var e=`export interface RefreshButtonProps {
  readonly label: string;
  readonly refreshing: boolean;
  readonly onRefresh: () => void;
}

/**
 * Icon button that fetches again. While refreshing it stays focusable but ignores presses, so
 * keyboard users keep their place.
 */
export function RefreshButton({ label, refreshing, onRefresh }: RefreshButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-busy={refreshing}
      aria-disabled={refreshing}
      onClick={() => {
        if (!refreshing) onRefresh();
      }}
      className="grid size-10 place-items-center rounded-full text-slate-700 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none aria-disabled:text-slate-400"
    >
      <svg
        viewBox="0 0 20 20"
        aria-hidden="true"
        className={\`size-5 \${refreshing ? "animate-spin motion-reduce:animate-none" : ""}\`}
      >
        <path
          d="M16 10a6 6 0 1 1-1.8-4.3M16 3v3.5h-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
`;export{e as default};