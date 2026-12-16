var e=`import { useRef, useState } from "react";

import { FixedHeader, useFixedHeaderScroll } from "@/shared/ui/patterns/fixed-header/FixedHeader";

const ORDERS = Array.from({ length: 14 }, (_, index) => ({
  number: 2026 - index,
  status: index % 3 === 0 ? "배송 중" : "배송 완료",
}));

export function FixedHeaderDemo() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState("");
  const scrolled = useFixedHeaderScroll(scrollRef);

  return (
    <div className="grid w-full max-w-xs gap-2">
      <div
        ref={scrollRef}
        tabIndex={0}
        role="region"
        aria-label="고정 헤더 주문 목록"
        className="h-52 overflow-y-auto overscroll-contain rounded-xl border border-slate-200 bg-white"
      >
        <FixedHeader
          contained
          title="주문 내역"
          scrolled={scrolled}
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
        <div className="border-b border-slate-100 bg-slate-50 px-4 py-2.5 text-xs text-slate-600">
          이번 달 주문 14건
        </div>
        <ul className="divide-y divide-slate-100 text-sm">
          {ORDERS.filter((order) => !filter || order.status === filter).map((order) => (
            <li key={order.number} className="px-4 py-3 text-slate-700">
              주문 {order.number}번 · {order.status}
            </li>
          ))}
        </ul>
      </div>
      <p role="status" className="text-xs text-slate-600">
        {scrolled
          ? "스크롤해도 처음부터 맨 위에 계속 고정돼요"
          : "처음부터 맨 위에 고정돼 본문 위를 따라와요"}
      </p>
    </div>
  );
}
`;export{e as default};