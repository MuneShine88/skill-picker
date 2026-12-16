var e=`import { useState } from "react";

import {
  RecentlyViewed,
  type RecentItem,
} from "@/shared/ui/patterns/recently-viewed/RecentlyViewed";

const SHOP: readonly RecentItem[] = [
  { id: "mug", name: "머그컵", color: "bg-amber-200" },
  { id: "shirt", name: "린넨 셔츠", color: "bg-sky-200" },
  { id: "bag", name: "캔버스 백", color: "bg-emerald-200" },
];

export function RecentlyViewedDemo() {
  const [items, setItems] = useState<readonly RecentItem[]>([]);

  function view(item: RecentItem) {
    setItems((current) => [item, ...current.filter(({ id }) => id !== item.id)]);
  }

  return (
    <div className="grid w-80 gap-4 rounded-2xl border border-slate-200 bg-white p-4">
      <ul aria-label="상품" className="grid grid-cols-3 gap-2">
        {SHOP.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => view(item)}
              className="w-full rounded-lg border border-slate-200 p-1.5 text-xs font-medium text-slate-900"
            >
              <span aria-hidden="true" className={\`mb-1 block h-10 rounded-md \${item.color}\`} />
              {item.name}
            </button>
          </li>
        ))}
      </ul>
      <RecentlyViewed
        items={items}
        onSelect={view}
        onClear={() => setItems([])}
        title="최근 본 상품"
        clearLabel="지우기"
        emptyLabel="아직 본 상품이 없어요"
      />
    </div>
  );
}
`;export{e as default};