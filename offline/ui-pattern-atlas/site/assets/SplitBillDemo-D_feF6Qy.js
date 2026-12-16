var e=`import { useState } from "react";

import { SplitBill } from "@/shared/ui/patterns/split-bill/SplitBill";

export function SplitBillDemo() {
  const [sent, setSent] = useState(false);

  return (
    <section className="w-full max-w-xs space-y-3 rounded-xl border border-slate-200 bg-white p-4">
      <div className="flex items-baseline justify-between">
        <h3 className="font-semibold text-slate-900">저녁 식사</h3>
        <p className="text-sm text-slate-700 tabular-nums">50,000원 · 3명</p>
      </div>
      <SplitBill
        total={50000}
        people={["나", "민지", "도윤"]}
        onRequest={() => setSent(true)}
        labels={{
          people: "나눌 사람",
          balanced: "합계가 맞아요",
          remaining: (amount) => \`남은 금액 \${amount}\`,
          over: (amount) => \`\${amount} 초과\`,
          resplit: "나머지 다시 나누기",
          request: "정산 요청 보내기",
          edited: "수정함",
        }}
      />
      {sent && <p className="text-xs text-slate-600">민지, 도윤에게 정산 요청을 보냈어요</p>}
    </section>
  );
}
`;export{e as default};