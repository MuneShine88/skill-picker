var e=`import { useState } from "react";

import { ChartBrushing, type BrushRange } from "@/shared/ui/patterns/chart-brushing/ChartBrushing";

interface Order {
  readonly id: number;
  readonly day: number;
  readonly amount: number;
}

// One to three orders a day through November; the chart plots each day's total.
const ORDERS: readonly Order[] = Array.from({ length: 30 }, (_, index) => index + 1)
  .flatMap((day) =>
    Array.from({ length: 1 + ((day * 7) % 3) }, (_, nth) => ({
      day,
      amount: 30000 + ((day * 13 + nth * 29) % 8) * 12000,
    })),
  )
  .map((order, index) => ({ ...order, id: 1001 + index }));

const DAYS = Array.from({ length: 30 }, (_, index) => \`\${index + 1}일\`);
const DAILY_SALES = DAYS.map((_, index) =>
  ORDERS.filter((order) => order.day === index + 1).reduce((sum, order) => sum + order.amount, 0),
);

const won = (amount: number) => \`\${amount.toLocaleString("ko-KR")}원\`;

export function ChartBrushingDemo() {
  const [range, setRange] = useState<BrushRange | null>(null);
  const orders = range
    ? ORDERS.filter((order) => order.day >= range[0] + 1 && order.day <= range[1] + 1)
    : ORDERS;
  const total = orders.reduce((sum, order) => sum + order.amount, 0);
  const period = range ? \`11월 \${range[0] + 1}일 – \${range[1] + 1}일\` : "11월 전체";

  return (
    <section className="w-full max-w-sm space-y-2 rounded-xl border border-slate-200 bg-white p-3">
      <ChartBrushing
        title="11월 매출"
        labels={DAYS}
        values={DAILY_SALES}
        range={range}
        onRangeChange={setRange}
        startLabel="시작일"
        endLabel="종료일"
        clearLabel="전체 보기"
      />
      <div className="space-y-1 border-t border-slate-100 pt-2">
        <p role="status" className="flex justify-between text-sm">
          <span className="font-medium text-slate-900">{period}</span>
          <span className="text-slate-600">
            거래 {orders.length}건 · {won(total)}
          </span>
        </p>
        <ul aria-label="거래 목록" className="max-h-16 divide-y divide-slate-100 overflow-y-auto">
          {orders.map((order) => (
            <li key={order.id} className="flex justify-between py-1.5 text-sm text-slate-700">
              <span>
                11월 {order.day}일 <span className="text-slate-400">· 주문 {order.id}</span>
              </span>
              <span className="tabular-nums">{won(order.amount)}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
`;export{e as default};