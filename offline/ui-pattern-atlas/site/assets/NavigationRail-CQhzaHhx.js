var e=`export interface RailItem {
  readonly id: string;
  readonly label: string;
  readonly badge?: number;
}

export interface NavigationRailProps {
  readonly items: readonly RailItem[];
  readonly activeId: string;
  readonly onSelect: (id: string) => void;
  readonly label?: string;
}

/**
 * Slim vertical icon-and-label navigation rail designed for tablet and medium viewports,
 * bridging mobile bottom tab bars and full desktop sidebars.
 */
export function NavigationRail({
  items,
  activeId,
  onSelect,
  label = "주요 메뉴",
}: NavigationRailProps) {
  return (
    <nav
      aria-label={label}
      className="flex w-16 flex-col items-center gap-1 border-r border-slate-200 bg-slate-50 px-1.5 py-2"
    >
      {items.map((item) => {
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            type="button"
            aria-current={active ? "page" : undefined}
            onClick={() => onSelect(item.id)}
            className={\`relative flex w-full flex-col items-center gap-0.5 rounded-xl px-1 py-2 text-[11px] font-medium transition-colors focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none \${
              active
                ? "bg-blue-100 text-blue-900"
                : "text-slate-600 hover:bg-slate-200/70 hover:text-slate-900"
            }\`}
          >
            <span
              aria-hidden="true"
              className={\`grid size-5 place-items-center rounded-md text-[10px] font-bold \${
                active ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-700"
              }\`}
            >
              {item.label.slice(0, 1)}
            </span>
            <span>{item.label}</span>
            {item.badge ? (
              <span className="absolute top-1 right-1 rounded-full bg-rose-600 px-1 text-[9px] font-semibold text-white">
                {item.badge}
              </span>
            ) : null}
          </button>
        );
      })}
    </nav>
  );
}
`;export{e as default};