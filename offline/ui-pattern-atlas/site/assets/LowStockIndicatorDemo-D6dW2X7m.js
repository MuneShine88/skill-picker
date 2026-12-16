var e=`import { useId, useState } from "react";
import { LowStockIndicator } from "@/shared/ui/patterns/low-stock-indicator/LowStockIndicator";

const SIZES = [
  { size: "S", stock: 12 },
  { size: "M", stock: 3 },
  { size: "L", stock: 0 },
  { size: "XL", stock: 0 },
];
const LABELS = {
  soldOut: "품절",
  inStock: "재고 있음",
  left: (count: number) => \`남은 수량 \${count}개\`,
};

export function LowStockIndicatorDemo() {
  const [size, setSize] = useState("S");
  const name = useId();
  const [subscriptions, setSubscriptions] = useState<ReadonlySet<string>>(new Set());
  const [cartMessage, setCartMessage] = useState("");
  const subscribed = subscriptions.has(size);
  const stock = SIZES.find((item) => item.size === size)?.stock ?? 0;
  return (
    <section className="grid w-72 gap-3 rounded-3xl border border-slate-200 bg-white p-5">
      <h3 className="text-base font-bold text-slate-900">린넨 셔츠</h3>
      <fieldset className="flex gap-1">
        <legend className="mb-1 text-xs text-slate-600">사이즈</legend>
        {SIZES.map((item) => (
          <label
            key={item.size}
            className="relative grid size-10 cursor-pointer place-items-center rounded-lg border border-slate-300 text-sm has-checked:border-slate-900 has-checked:font-semibold has-focus-visible:outline-2"
          >
            <input
              type="radio"
              name={name}
              className="absolute inset-0 size-full cursor-pointer opacity-0"
              checked={size === item.size}
              onChange={() => {
                setSize(item.size);
                setCartMessage("");
              }}
            />
            {item.size}
          </label>
        ))}
      </fieldset>
      <LowStockIndicator stock={stock} lowAt={5} labels={LABELS} />
      <p role="status" className="text-xs text-slate-600">
        {stock > 0 ? cartMessage : subscribed ? size + " 알림 신청 중" : size + " 알림 미신청"}
      </p>
      <button
        type="button"
        onClick={() => {
          if (stock > 0) {
            setCartMessage(size + " 장바구니에 담았습니다");
            return;
          }
          setSubscriptions((current) => {
            const next = new Set(current);
            if (next.has(size)) next.delete(size);
            else next.add(size);
            return next;
          });
        }}
        className="rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white"
      >
        {stock > 0 ? "장바구니 담기" : subscribed ? "재입고 알림 취소" : "재입고 알림 받기"}
      </button>
    </section>
  );
}
`;export{e as default};