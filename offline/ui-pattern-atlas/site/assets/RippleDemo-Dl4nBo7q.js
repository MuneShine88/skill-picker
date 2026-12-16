var e=`import { useState } from "react";

import { RippleButton } from "@/shared/ui/patterns/ripple/RippleButton";

export function RippleDemo() {
  const [count, setCount] = useState(0);
  return (
    <section className="grid w-72 gap-3 rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-baseline justify-between">
        <h3 className="font-semibold text-slate-900">머그컵</h3>
        <p className="text-sm text-slate-600">12,000원</p>
      </div>
      <RippleButton onClick={() => setCount((value) => value + 1)}>담기</RippleButton>
      <p role="status" className="min-h-5 text-sm text-slate-600">
        {count > 0 ? \`장바구니에 \${count}개\` : ""}
      </p>
    </section>
  );
}
`;export{e as default};