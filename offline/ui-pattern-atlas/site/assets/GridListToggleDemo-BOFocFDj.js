var e=`import { useState } from "react";

import { ViewToggle, type ViewMode } from "@/shared/ui/patterns/grid-list-toggle/ViewToggle";

const PRODUCTS = [
  { id: "mouse", name: "무선 마우스", price: "38,000원", color: "bg-sky-200" },
  { id: "keyboard", name: "기계식 키보드", price: "89,000원", color: "bg-amber-200" },
  { id: "stand", name: "모니터 받침대", price: "45,000원", color: "bg-emerald-200" },
  { id: "hub", name: "USB 허브", price: "29,000원", color: "bg-rose-200" },
];

export function GridListToggleDemo() {
  const [view, setView] = useState<ViewMode>("grid");

  return (
    <div className="w-full max-w-xs space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-800">상품 {PRODUCTS.length}개</p>
        <ViewToggle
          label="보기 방식"
          gridLabel="격자로 보기"
          listLabel="목록으로 보기"
          value={view}
          onChange={setView}
        />
      </div>
      <ul className={view === "grid" ? "grid grid-cols-2 gap-2" : "divide-y divide-slate-100"}>
        {PRODUCTS.map((product) => (
          <li
            key={product.id}
            className={
              view === "grid"
                ? "rounded-lg border border-slate-200 p-2"
                : "flex items-center gap-3 py-2"
            }
          >
            <span
              className={\`block rounded-md \${product.color} \${view === "grid" ? "h-14 w-full" : "size-10 shrink-0"}\`}
            />
            <span className={view === "grid" ? "mt-1.5 block" : "flex-1"}>
              <span className="block text-sm text-slate-800">{product.name}</span>
              <span className="block text-xs font-semibold text-slate-900">{product.price}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
`;export{e as default};