var e=`import { useRef, useState } from "react";

import { StickyHeader, useScrolled } from "@/shared/ui/patterns/sticky-header/StickyHeader";

const ORDERS = Array.from({ length: 14 }, (_, index) => ({
  number: 2026 - index,
  status: index % 3 === 0 ? "배송 중" : "배송 완료",
}));

export function StickyHeaderDemo() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState("");
  const docked = useScrolled(scrollRef, 36);

  return (
    <div className="grid w-full max-w-xs gap-2">
      <div
        ref={scrollRef}
        tabIndex={0}
        role="region"
        aria-label="스티키 헤더 주문 목록"
        className="h-52 overflow-y-auto overscroll-contain rounded-xl border border-slate-200 bg-white"
      >
        <div className="border-b border-slate-100 bg-slate-50 px-4 py-2.5 text-xs text-slate-600">
          이번 달 주문 14건
        </div>
        <StickyHeader
          title="주문 내역"
          scrolled={docked}
          action={
            <select
              aria-label="배송 상태 필터"
              value={filter}
              onChange={(event) => setFilter(event.target.value)}
              className="rounded border border-slate-200 px-1 py-1 text-xs text-slate-700"
            >
              <option value="">필터</option>
              <option>배송 중</option>
              <option>배송 완료</option>
            </select>
          }
        />
        <ul className="divide-y divide-slate-100 text-sm">
          {ORDERS.filter((order) => !filter || order.status === filter).map((order) => (
            <li key={order.number} className="px-4 py-3 text-slate-700">
              주문 {order.number}번 · {order.status}
            </li>
          ))}
        </ul>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {docked
          ? "상단에 닿아 지금부터 맨 위에 붙어 있어요"
          : "배너 아래 원래 자리에 있다가 상단에 닿으면 붙어요"}
      </p>
    </div>
  );
}
`;export{e as default};