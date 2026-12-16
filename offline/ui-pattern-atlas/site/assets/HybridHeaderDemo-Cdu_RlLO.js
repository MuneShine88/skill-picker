var e=`import { useRef, useState } from "react";

import {
  HybridHeader,
  useHybridHeaderScroll,
} from "@/shared/ui/patterns/hybrid-header/HybridHeader";

const ORDERS = Array.from({ length: 14 }, (_, index) => ({
  number: 2026 - index,
  status: index % 3 === 0 ? "배송 중" : "배송 완료",
}));

export function HybridHeaderDemo() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState("");
  const { scrolled, hidden } = useHybridHeaderScroll(scrollRef);

  return (
    <div className="grid w-full max-w-xs gap-2">
      <div
        ref={scrollRef}
        tabIndex={0}
        role="region"
        aria-label="하이브리드 헤더 주문 목록"
        className="h-52 overflow-y-auto overscroll-contain rounded-xl border border-slate-200 bg-white"
      >
        <HybridHeader
          title="주문 내역"
          scrolled={scrolled}
          hidden={hidden}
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
        {hidden
          ? "아래로 스크롤해 헤더를 숨겼어요"
          : scrolled
            ? "위로 스크롤해 헤더가 다시 나타났어요"
            : "아래로 내릴 땐 숨기고 위로 올리면 다시 보여요"}
      </p>
    </div>
  );
}
`;export{e as default};