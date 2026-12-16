var e=`import { useId } from "react";

export interface RecentItem {
  readonly id: string;
  readonly name: string;
  /** Tailwind background class standing in for the photo. */
  readonly color: string;
}

export interface RecentlyViewedProps {
  /** Last viewed first; the parent moves a repeated item to the front. */
  readonly items: readonly RecentItem[];
  readonly onSelect: (item: RecentItem) => void;
  readonly onClear: () => void;
  readonly title?: string;
  readonly clearLabel?: string;
  readonly emptyLabel?: string;
}

/** Strip of items the person opened, last one first, that can be cleared. */
export function RecentlyViewed({
  items,
  onSelect,
  onClear,
  title = "최근 본 상품",
  clearLabel = "지우기",
  emptyLabel = "아직 본 상품이 없어요",
}: RecentlyViewedProps) {
  const titleId = useId();
  return (
    <section aria-labelledby={titleId} className="grid gap-2">
      <div className="flex h-6 items-center justify-between">
        <h3 id={titleId} className="text-sm font-semibold text-slate-900">
          {title}
        </h3>
        {items.length > 0 ? (
          <button
            type="button"
            aria-label={\`\${title} \${clearLabel}\`}
            onClick={onClear}
            className="text-xs text-slate-600 underline"
          >
            {clearLabel}
          </button>
        ) : null}
      </div>
      {items.length > 0 ? (
        <ul className="flex h-20 gap-2 overflow-x-auto">
          {items.map((item) => (
            <li key={item.id} className="w-20 shrink-0">
              <button
                type="button"
                onClick={() => onSelect(item)}
                className="w-full text-left text-xs text-slate-700"
              >
                <span aria-hidden="true" className={\`block h-12 rounded-lg \${item.color}\`} />
                <span className="mt-1 block truncate">{item.name}</span>
              </button>
            </li>
          ))}
        </ul>
      ) : (
        <p className="h-20 text-xs text-slate-500">{emptyLabel}</p>
      )}
    </section>
  );
}
`;export{e as default};