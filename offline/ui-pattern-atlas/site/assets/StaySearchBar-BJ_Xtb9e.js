var e=`import type { ReactNode } from "react";

export interface SearchSegment {
  readonly id: string;
  readonly label: string;
  /** The chosen value, or empty to show the placeholder. */
  readonly value: string;
  readonly placeholder: string;
}

export interface StaySearchBarProps {
  readonly segments: readonly SearchSegment[];
  /** The segment whose panel is open, or null when every panel is closed. */
  readonly active: string | null;
  readonly onActivate: (id: string | null) => void;
  readonly onSearch: () => void;
  readonly searchLabel: string;
  /** The open segment's panel: place suggestions, a date picker, guest counts. */
  readonly children?: ReactNode;
}

/**
 * One bar for where, when and who. Each segment opens its own panel under the bar, and the
 * search button stays on the right so a filled-in bar can be sent without opening anything.
 */
export function StaySearchBar({
  segments,
  active,
  onActivate,
  onSearch,
  searchLabel,
  children,
}: StaySearchBarProps) {
  return (
    <div className="space-y-2">
      <div className="flex items-stretch rounded-full border border-slate-300 bg-slate-100 p-1">
        {segments.map((segment) => {
          const open = segment.id === active;
          return (
            <button
              key={segment.id}
              type="button"
              aria-expanded={open}
              onClick={() => onActivate(open ? null : segment.id)}
              className={\`min-w-0 flex-1 rounded-full px-3 py-1.5 text-left \${
                open ? "bg-white shadow-sm" : "hover:bg-slate-200"
              }\`}
            >
              <span className="block text-[11px] font-semibold text-slate-900">
                {segment.label}
              </span>
              <span
                className={\`block truncate text-xs \${segment.value ? "text-slate-900" : "text-slate-500"}\`}
              >
                {segment.value || segment.placeholder}
              </span>
            </button>
          );
        })}
        <button
          type="button"
          onClick={onSearch}
          className="ml-1 shrink-0 rounded-full bg-rose-600 px-4 text-sm font-medium text-white hover:bg-rose-700"
        >
          {searchLabel}
        </button>
      </div>
      {active && children ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">{children}</div>
      ) : null}
    </div>
  );
}
`;export{e as default};