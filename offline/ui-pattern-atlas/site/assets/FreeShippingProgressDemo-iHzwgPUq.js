var e=`import { useState } from "react";
import { FreeShippingProgress } from "@/shared/ui/patterns/free-shipping-progress/FreeShippingProgress";

const ITEMS = [
  { name: "수세미", price: 5000 },
  { name: "행주", price: 12000 },
];
const LABELS = {
  left: (amount: string) => \`무료배송까지 \${amount} 남았어요\`,
  done: "무료배송이 적용됐어요",
  bar: "무료배송까지",
};

export function FreeShippingProgressDemo() {
  const [total, setTotal] = useState(22000);
  return (
    <section className="grid w-full max-w-xs gap-3 rounded-2xl border border-slate-200 bg-white p-4">
      <div className="rounded-xl bg-emerald-50 p-3">
        <FreeShippingProgress total={total} threshold={30000} labels={LABELS} />
      </div>
      <p className="flex justify-between text-sm">
        <span className="text-slate-600">장바구니</span>
        <b className="text-slate-900 tabular-nums">{total.toLocaleString("ko-KR")}원</b>
      </p>
      <ul className="grid gap-1 text-sm">
        {ITEMS.map((item) => (
          <li key={item.name} className="flex items-center justify-between">
            {item.name} {item.price.toLocaleString("ko-KR")}원
            <button
              type="button"
              onClick={() => setTotal((value) => value + item.price)}
              className="rounded-md border border-slate-200 px-2 py-1 text-xs"
            >
              담기
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => setTotal(22000)}
        className="justify-self-start text-xs text-slate-500 underline"
      >
        처음부터
      </button>
    </section>
  );
}
`;export{e as default};