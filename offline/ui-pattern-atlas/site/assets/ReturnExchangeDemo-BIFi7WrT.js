var e=`import { useState } from "react";

import {
  ReturnExchange,
  type ReturnSummary,
} from "@/shared/ui/patterns/return-exchange/ReturnExchange";

const won = (value: number) => \`\${value.toLocaleString("ko-KR")}원\`;

function summaryText({ mode, count, reason, fee, refund }: ReturnSummary) {
  if (count === 0) return "교환하거나 반품할 상품을 고르세요";
  if (!reason) return "사유를 고르면 배송비를 알려 드려요";
  if (mode === "exchange") {
    return reason.payer === "customer"
      ? \`왕복 배송비 \${won(fee)} · 고객 부담\`
      : "배송비 무료 · 판매자 부담";
  }
  return reason.payer === "customer"
    ? \`반품 배송비 \${won(fee)} 고객 부담 · 환불 \${won(refund)}\`
    : \`배송비 판매자 부담 · 환불 \${won(refund)}\`;
}

export function ReturnExchangeDemo() {
  const [done, setDone] = useState("");
  return (
    <section className="w-80 space-y-2 rounded-xl border border-slate-200 bg-white p-4">
      <h3 className="text-sm font-semibold text-slate-900">12월 1일 주문 · 교환·반품 신청</h3>
      <ReturnExchange
        items={[
          {
            id: "shoes",
            name: "러닝화",
            option: "270",
            price: 129000,
            options: ["260", "265", "270", "275", "280"],
          },
          { id: "socks", name: "러닝 양말 3팩", price: 15000 },
          { id: "cap", name: "러닝 캡", price: 29000 },
        ]}
        reasons={[
          { id: "size", label: "사이즈가 맞지 않아요", payer: "customer" },
          { id: "mind", label: "마음이 바뀌었어요", payer: "customer" },
          { id: "defect", label: "상품에 문제가 있어요", payer: "seller" },
          { id: "wrong", label: "주문과 다른 상품이 왔어요", payer: "seller" },
        ]}
        fees={{ exchange: 6000, return: 3000 }}
        onSubmit={({ mode, items }) =>
          setDone(\`\${mode === "exchange" ? "교환" : "반품"} 신청을 접수했어요 · \${items.length}개\`)
        }
        labels={{
          items: "주문 상품",
          mode: "처리 방법",
          exchange: "교환",
          return: "반품",
          reason: "사유 선택",
          choose: "사이즈",
          newOption: (item) => \`\${item} 교환할 사이즈\`,
          summary: summaryText,
          submit: ({ mode, count }) =>
            count === 0
              ? "상품을 고르세요"
              : \`\${mode === "exchange" ? "교환" : "반품"} 신청 · \${count}개\`,
        }}
      />
      {done ? <p className="text-xs text-emerald-700">{done}</p> : null}
    </section>
  );
}
`;export{e as default};