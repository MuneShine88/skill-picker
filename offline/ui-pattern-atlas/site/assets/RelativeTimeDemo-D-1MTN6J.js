var e=`import { useState } from "react";

import { RelativeTime } from "@/shared/ui/patterns/relative-time/RelativeTime";

/** A fixed clock keeps the demo stable: 2026년 12월 3일 오후 3:00. */
const NOW = new Date(2026, 11, 3, 15, 0);
const ago = (seconds: number) => new Date(NOW.getTime() - seconds * 1000);

// Rendered as 방금 전, 5분 전 and 어제; tapping a time shows it exactly, e.g. 12월 3일 오후 2:55.
const NOTIFICATIONS = [
  { id: "shipping", title: "주문하신 상품이 출발했어요", date: ago(20) },
  { id: "coupon", title: "쿠폰이 도착했어요", date: ago(5 * 60) },
  { id: "reply", title: "리뷰에 답글이 달렸어요", date: ago(26 * 60 * 60) },
] as const;

export function RelativeTimeDemo() {
  const [exactId, setExactId] = useState<string | null>(null);

  return (
    <ul
      aria-label="알림"
      className="w-full max-w-xs divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white"
    >
      {NOTIFICATIONS.map((item) => (
        <li key={item.id} className="flex items-center justify-between gap-3 px-4 py-3">
          <span className="text-sm text-slate-800">{item.title}</span>
          <button
            type="button"
            aria-pressed={exactId === item.id}
            onClick={() => setExactId((current) => (current === item.id ? null : item.id))}
            className="shrink-0 text-xs whitespace-nowrap text-slate-500 underline-offset-2 hover:underline"
          >
            <RelativeTime date={item.date} now={NOW} exact={exactId === item.id} />
          </button>
        </li>
      ))}
    </ul>
  );
}
`;export{e as default};